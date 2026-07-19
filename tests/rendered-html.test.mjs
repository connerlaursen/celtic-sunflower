import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("the finished shop page and deployable server are present", async () => {
  const [page, layout, admin, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/admin/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /The Celtic Sunflower/);
  assert.match(page, /Find the thing/);
  assert.match(page, /Ocean Shores, Washington/i);
  assert.match(page, /Shop hours/);
  assert.match(page, /href="\/admin"/);
  assert.match(admin, /Shopkeeper/);
  assert.match(layout, /og\.png/);
  assert.doesNotMatch(`${page}\n${layout}\n${packageJson}`, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
  await access(new URL("../dist/server/index.js", import.meta.url));
});
