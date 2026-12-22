import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { QUESTIONS, DIMENSIONS, OPTIONS, optionsForQuestion, isAllowedAnswer, evaluateProfile } from "../public/vermcheck/vermcheck.js";

const fill = v=>QUESTIONS.map(()=>v);
test("exactly 14 unique questions and seven nonempty dimensions",()=>{
  assert.equal(QUESTIONS.length,14);
  assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,14);
  assert.equal(DIMENSIONS.length,7);
  assert(DIMENSIONS.every(d=>QUESTIONS.some(q=>q.dimension===d.id)));
});
test("incomplete or invalid answers cannot produce a report",()=>{
  for(const a of [null,[],fill(null),fill("invalid"),fill("yes").slice(1),new Array(14)])assert.equal(evaluateProfile(a),null);
});
test("every possible answer combination within each dimension has the correct status without compensation",()=>{
  for(const d of DIMENSIONS){
    const indices=QUESTIONS.map((q,i)=>q.dimension===d.id?i:-1).filter(i=>i>=0);
    const combinations=indices.reduce((total,i)=>total*optionsForQuestion(QUESTIONS[i]).length,1);
    for(let n=0;n<combinations;n++){
      const answers=fill("yes");let x=n;
      const values=indices.map(i=>{const choices=optionsForQuestion(QUESTIONS[i]);const value=choices[x%choices.length].value;x=Math.floor(x/choices.length);answers[i]=value;return value;});
      const report=evaluateProfile(answers);
      const group=report.profile.find(g=>g.id===d.id);
      const expected=values.every(v=>v==="na")?"na":values.some(v=>v==="no"||v==="unknown")?"open":values.includes("partial")?"partial":"clear";
      assert.equal(group.status,expected);
      assert.equal(group.naCount,values.filter(v=>v==="na").length);
      assert.equal(group.applicableCount,values.filter(v=>v!=="na").length);
      assert.equal(group.open.length,values.filter(v=>v==="no"||v==="unknown").length);
      assert.equal(group.partial.length,values.filter(v=>v==="partial").length);
      assert.equal(report.actions.some(g=>g.id===d.id),expected==="open"||expected==="partial");
    }
  }
});
test("one critical unknown remains visible even when all other questions are yes",()=>{
  const answers=fill("yes");answers[3]="unknown";
  const report=evaluateProfile(answers);
  assert.equal(report.profile.find(d=>d.id==="risk").status,"open");
  assert.equal(report.actions.length,1);
  assert.equal(report.actions[0].actions[0].id,4);
});
test("not applicable never counts as positive and only permitted questions accept it",()=>{
  assert.equal(evaluateProfile(fill("na")),null);
  const a=fill("yes"); for(const q of QUESTIONS.filter(q=>q.notApplicable)) a[q.id-1]="na";
  const r=evaluateProfile(a);
  assert.equal(r.applicableCount,11);
  assert.equal(r.profile.find(d=>d.id==="risk").status,"na");
  assert(r.profile.filter(d=>d.id!=="risk").every(d=>d.status==="clear"));
  assert.equal(r.actions.length,0);
  a[7]="na";assert.equal(evaluateProfile(a),null);
});
test("all questions include three concrete prompts and only targeted not-applicable choices",()=>{
  assert(QUESTIONS.every(q=>q.criteria.length>=2&&q.criteria.length<=4&&q.criteria.every(p=>p.trim().length>20)));
  for(const q of QUESTIONS){
    assert.equal(optionsForQuestion(q).some(o=>o.value==="na"),Boolean(q.notApplicable));
    assert.equal(isAllowedAnswer(q,"na"),Boolean(q.notApplicable));
    assert.equal(optionsForQuestion(q).length,q.notApplicable?5:4);
  }
  assert(QUESTIONS[2].hint.includes("50.000 €")&&QUESTIONS[2].hint.includes("100.000 €"));
});
test("all yes means no identified gaps but not an overall score",()=>{
  const r=evaluateProfile(fill("yes"));
  assert(r.profile.every(d=>d.status==="clear"));assert.equal(r.actions.length,0);assert(!("score" in r));
});
test("all no gives every question a corresponding action; open topics come before partial ones",()=>{
  const r=evaluateProfile(fill("no"));
  assert.equal(r.actions.flatMap(g=>g.actions).length,14);
  const a=fill("yes");a[0]="partial";a[7]="unknown";
  const r2=evaluateProfile(a);assert.deepEqual(r2.actions.map(d=>d.status),["open","partial"]);
});
test("check uses only local assets and does not send responses or use persistent storage",()=>{
  const html=readFileSync(new URL("../public/vermcheck/index.html",import.meta.url),"utf8");
  const js=readFileSync(new URL("../public/vermcheck/vermcheck.js",import.meta.url),"utf8");
  assert(!/<iframe\b|<script[^>]+src=["']https?:|<link[^>]+href=["']https?:|<img[^>]+src=["']https?:/i.test(html));
  assert(!/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|WebSocket/.test(js));
  assert(html.includes('src="/vermcheck/vermcheck.js"'));
  assert(html.includes('id="print"'));
  assert(!html.includes("Vorschau:")&&!html.includes("Persönlichen Vermögensbericht per E-Mail anfordern"));
  assert(!/zoholandingpage|14-Tage-Aktionsplan|Score 0/.test(html+js));
});
