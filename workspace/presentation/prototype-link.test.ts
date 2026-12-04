import { test } from "node:test";
import assert from "node:assert/strict";
import { prototypeLink } from "./prototype-link.ts";
const entry = { url: "http://localhost:5174/", previewStoryId: "products-mock-hosxp-prototypes-home--workspace" };
test("deployed Storybook uses the same origin and preserves a subpath", () => {
  const link = prototypeLink(entry, "https://preview.example/team/iframe.html?id=test");
  const url = new URL(link.href!);
  assert.equal(url.origin, "https://preview.example");
  assert.equal(url.pathname, "/team/");
  assert.equal(url.searchParams.get("path"), `/story/${entry.previewStoryId}`);
  assert.equal(link.target, "_top");
});
test("local Storybook links to its own actual port", () => {
  assert.equal(new URL(prototypeLink(entry, "http://localhost:6020/iframe.html").href!).port, "6020");
});
test("standalone local app retains its existing dev destination", () => {
  assert.equal(prototypeLink(entry, "http://localhost:5174/").href, entry.url);
});
test("unmapped local links are unavailable after deployment", () => {
  for (const url of ["http://localhost:5174/", "http://127.0.0.1:5175/", "http://[::1]:5176/"]) {
    assert.equal(prototypeLink({ url }, "https://preview.example/iframe.html").href, undefined);
  }
});
test("external artifact links remain external", () => {
  const url = "https://claude.ai/artifact/PvN3DtCTpJwzceH9nNbpyU";
  assert.equal(prototypeLink({ url }, "https://preview.example/iframe.html").href, url);
});
