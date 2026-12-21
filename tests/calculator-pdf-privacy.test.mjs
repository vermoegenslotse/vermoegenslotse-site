import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const helper = readFileSync(new URL("../public/scripts/calculator-pdf-privacy.js", import.meta.url), "utf8");
const pages = [
  ["depot-blindflecken-check", "blindspotZohoForm"],
  ["ruhestands-navigator", "zohoFrame"],
  ["altersvorsorgedepot", "avdZohoFrame"]
];

for (const [page, id] of pages) {
  test(page + ": PDF-Formular ohne Start-URL; Skripte syntaktisch gültig", () => {
    const source = readFileSync(new URL("../src/pages/" + page + ".astro", import.meta.url), "utf8");
    const iframe = source.match(new RegExp('<iframe[^>]*id="' + id + '"[^>]*>', "s"));
    assert.ok(iframe, "iframe fehlt");
    assert.doesNotMatch(iframe[0], /\bsrc\s*=/);
    assert.match(iframe[0], /display:none/);
    const button = source.match(new RegExp('<button[^>]*id="' + id + 'Request"[^>]*>', "s"));
    assert.ok(button);
    assert.match(button[0], /\bdisabled\b/);
    assert.match(source, /CGCCalculatorPdfGate\?\.create/);
    assert.match(source, /pdfRequest\?\.prepare/);
    assert.doesNotMatch(source, /(?:frame|zohoFrame)\.src\s*=/);
    for (const match of source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) {
      if (match[1].trim()) new vm.Script(match[1]);
    }
  });

  test(page + ": erst Klick lädt; Änderungen erfordern neue Anforderung", () => {
    let events = [];
    let handlers = {};
    let frame = { style: { display: "none" },
      set src(url) { events.push(["load", url]); },
      removeAttribute(name) { assert.equal(name, "src"); events.push(["unload"]); }
    };
    let button = { disabled: true, textContent: "", setAttribute() {},
      addEventListener(name, callback) { handlers[name] = callback; }
    };
    let status = { textContent: "" };
    let doc = { getElementById(key) { return ({ [id]: frame, [id+"Request"]: button, [id+"Status"]: status })[key]; }};
    let ctx = { window: {}, document: doc };
    vm.runInNewContext(helper, ctx);
    const gate = ctx.window.CGCCalculatorPdfGate.create(id);
    const url1 = "https://example.invalid/form?score=1";
    const url2 = "https://example.invalid/form?score=2";
    const url3 = "https://example.invalid/form?score=3";
    handlers.click();
    assert.deepEqual(events, []);
    gate.prepare(url1);
    gate.prepare(url2);
    assert.deepEqual(events, []);
    assert.equal(button.disabled, false);
    handlers.click();
    assert.deepEqual(events, [["load", url2]]);
    assert.equal(button.disabled, true);
    gate.prepare(url2);
    handlers.click();
    assert.deepEqual(events, [["load", url2]]);
    gate.prepare(url3);
    assert.deepEqual(events, [["load", url2], ["unload"]]);
    assert.equal(frame.style.display, "none");
    assert.equal(button.disabled, false);
    handlers.click();
    assert.deepEqual(events, [["load", url2], ["unload"], ["load", url3]]);
    assert.equal(frame.style.display, "block");
  });
}
