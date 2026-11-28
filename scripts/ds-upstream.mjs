#!/usr/bin/env node
// Explicit path-scoped updates. Never fetch, merge, commit or install implicitly.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const save = (p, data) => writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
try {
  process.chdir(git('rev-parse', '--show-toplevel').trim());
  const [command, ...args] = process.argv.slice(2);
  const file = 'workspace/ds-upstream.json';
  const clean = () => { if (git('status', '--porcelain').trim()) throw Error('Commit or otherwise resolve working changes first (including untracked files). Nothing was applied.'); };
  const sha = ref => git('rev-parse', '--verify', '--end-of-options', `${ref}^{commit}`).trim();
  if (command === 'init') {
    if (existsSync(file)) throw Error('Already initialized; do not reset the baseline.');
    if (args.length !== 2 || !['core', 'core,mira'].includes(args[1])) throw Error('Usage: init upstream/main core|core,mira (before pruning)');
    clean();
    const base = sha('HEAD');
    git('merge-base', '--is-ancestor', base, sha(args[0]));
    const profiles = JSON.parse(readFileSync('workspace/ds-upstream.profiles.json', 'utf8'));
    const paths = args[1].split(',').flatMap(id => {
      let selected = profiles[id];
      // Older source commits still keep Mira under products/mock-mira.
      if (id === 'mira' && !git('ls-tree', '--name-only', base, '--', selected[0]).trim()) selected = profiles['mira-legacy'];
      if (!selected?.length) throw Error(`No profile available for ${id}`);
      for (const path of selected) {
        if (!git('ls-tree', '--name-only', base, '--', path).trim()) throw Error(`Missing source path at baseline: ${path}. Review the profile before initializing.`);
      }
      return selected;
    });
    save(file, { version: 1, upstreamRef: args[0], baseline: base, paths, excludedPaths: [] });
    console.log(`Initialized at ${base}. Commit ${file} before pruning. No remote was changed.`);
  } else if (['check', 'apply'].includes(command)) {
    if (args.length > 1) throw Error('Usage: check [commit] | apply <reviewed-commit>');
    const config = JSON.parse(readFileSync(file, 'utf8'));
    if (config.version !== 1 || !config.paths?.length) throw Error('Invalid configuration');
    const allowed = p => typeof p === 'string' && p.startsWith('design-system/') && !p.split('/').some(s => !s || s === '.' || s === '..') && !/[\s:*?\[\\]/.test(p);
    if (![...config.paths, ...(config.excludedPaths ?? [])].every(allowed)) throw Error('Paths must be literal paths below design-system/, without traversal or glob syntax.');
    if (command === 'apply' && !/^[a-f0-9]{40,64}$/.test(args[0] ?? '')) throw Error('Apply requires the full commit SHA printed by check.');
    const target = sha(args[0] || config.upstreamRef);
    const base = sha(config.baseline);
    git('merge-base', '--is-ancestor', base, target);
    const paths = config.paths.map(p => `:(top,literal)${p}`).concat((config.excludedPaths ?? []).map(p => `:(top,exclude,literal)${p}`));
    const patch = git('diff', '--binary', '--full-index', '--no-renames', '--no-ext-diff', '--no-textconv', base, target, '--', ...paths);
    console.log(`Baseline: ${base}\nTarget:   ${target}`);
    console.log(git('diff', '--stat', base, target, '--', ...paths) || 'No selected DS changes.');
    // Dependency/build changes are review-only: never replace the fork's manifests/locks.
    const integration = ['design-system/package.json', 'design-system/package-lock.json', 'design-system/vite.config.ts', 'design-system/tsconfig.app.json', 'design-system/.storybook'];
    const warnings = git('diff', '--name-only', base, target, '--', ...integration);
    if (warnings.trim()) console.log(`Integration changes outside the sync scope (review separately):\n${warnings}`);
    if (command === 'check') {
      console.log('Review full diff: git diff ' + base + ' ' + target + ' -- ' + config.paths.join(' '));
      console.log('Apply only after reviewing DS changes and integration requirements. Then run builds and Product regression checks.');
    } else {
      clean();
      if (patch) {
        // --index requires tracked file contents/modes to agree and rejects unsafe symlink traversal.
        execFileSync('git', ['apply', '--index', '--check', '-'], { input: patch });
        execFileSync('git', ['apply', '--index', '-'], { input: patch });
      }
      save(file, { ...config, baseline: target, previousBaseline: base });
      console.log('DS patch applied and staged; baseline updated but not staged. Review, test, then commit both together. No commit/push was made.');
    }
  } else {
    console.log('DS-only sync: init upstream/main core|core,mira; check [commit]; apply <reviewed-full-SHA>. See docs/CLONE-AND-DS-UPDATES.md');
  }
} catch (error) { console.error(error.message); process.exitCode = 1; }
