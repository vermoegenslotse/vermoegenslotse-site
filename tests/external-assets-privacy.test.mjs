import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const profile = "https://www.provenexpert.com/de-de/christian-gradt-consulting/";
const asset = "scripts/vendor/chart.umd-4.5.1.min.js";

test("AVD uses local Chart.js and the pinned UMD build exposes Chart", () => {
  const page = read("src/pages/altersvorsorgedepot.astro");
  assert.ok(page.includes('src="/' + asset + '"'));
  assert.doesNotMatch(page, /cdn\.jsdelivr\.net/);
  const scope = {};
  vm.runInNewContext(read("public/" + asset), scope);
  assert.equal(scope.Chart.version, "4.5.1");
  assert.equal(typeof scope.Chart, "function");
  assert.match(read("public/scripts/vendor/chart-licenses.txt"), /MIT License/);
});

test("customer reviews are plain links, without widget scripts or styles", () => {
  for (const path of ["src/pages/index.astro","src/pages/altersvorsorgedepot.astro"]) {
    const page = read(path);
    assert.ok(page.includes('href="' + profile + '"'));
    assert.doesNotMatch(page, /provenexpert\.com\/(?:widget|css)\//i);
    assert.doesNotMatch(page, /(?:src|srcset)="[^"]*provenexpert\.com/i);
    assert.doesNotMatch(page, /(?:preconnect|dns-prefetch)[^>]*provenexpert\.com/i);
    assert.doesNotMatch(page, /Logo \+ Sterne hier einbinden/);
  }
});
