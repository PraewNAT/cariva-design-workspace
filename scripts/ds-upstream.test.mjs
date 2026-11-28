import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
const script = resolve('scripts/ds-upstream.mjs');
const fixture = mkdtempSync(join(tmpdir(), 'ds-sync-'));
const git = (...a) => execFileSync('git', a, { cwd: fixture, encoding: 'utf8' }).trim();
const put = (p, text) => { mkdirSync(join(fixture,p,'..'), {recursive:true}); writeFileSync(join(fixture,p),text); };
const run = (...a) => spawnSync(process.execPath, [script,...a], {cwd:fixture, encoding:'utf8'});
const commit = () => {git('add','.');git('commit','-qm','fixture'); return git('rev-parse','HEAD');};
try {
  git('init','-q');git('config','user.email','test@example.test');git('config','user.name','Test');
  put('workspace/ds-upstream.profiles.json', JSON.stringify({core:['design-system/core'],mira:[]}));
  put('design-system/core/button','old\n');put('products/demo/page','old product\n');
  const base = commit();git('branch','upstream-test');
  assert.equal(run('init','upstream-test','core').status,0);commit();
  git('rm','products/demo/page');commit();
  const fork = git('rev-parse','HEAD');
  git('checkout','-q','upstream-test');put('design-system/core/button','new\n');put('products/demo/page','new product\n');const next=commit();
  git('checkout','-q','--detach',fork);
  assert.equal(run('check').status,0);assert.equal(readFileSync(join(fixture,'design-system/core/button'),'utf8'),'old\n');
  put('dirty','uncommitted');assert.notEqual(run('apply',next).status,0);rmSync(join(fixture,'dirty'));
  assert.equal(run('apply',next).status,0);
  assert.equal(readFileSync(join(fixture,'design-system/core/button'),'utf8'),'new\n');
  assert.equal(git('ls-files','products'),'');commit();
  assert.equal(run('apply',next).status,0); // repeat is a no-op
  assert.notEqual(run('apply',base).status,0); // backwards refused
  git('reset','--hard',fork);
  put('design-system/core/button','customer version\n');commit();
  assert.notEqual(run('apply',next).status,0);
  assert.equal(readFileSync(join(fixture,'design-system/core/button'),'utf8'),'customer version\n');
  assert.equal(JSON.parse(readFileSync(join(fixture,'workspace/ds-upstream.json'))).baseline,base);
  assert.equal(git('status','--porcelain'),'');
  git('rm','design-system/core/button');commit();
  assert.notEqual(run('apply',next).status,0); // intentional deletion not resurrected
  const config=JSON.parse(readFileSync(join(fixture,'workspace/ds-upstream.json')));
  config.excludedPaths=['design-system/core/button'];put('workspace/ds-upstream.json',JSON.stringify(config));commit();
  assert.equal(run('apply',next).status,0);assert.equal(git('ls-files','design-system/core/button'),'');
  console.log('PASS: preview, scoped update, Product deletion, dirty tree, repeat, backwards, local conflict, DS deletion and exclusion.');
} finally { rmSync(fixture,{recursive:true,force:true}); }
