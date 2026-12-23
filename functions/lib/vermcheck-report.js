import { evaluateProfile, OPTIONS } from "../../public/vermcheck/vermcheck.js";

const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const colors = {clear:"#287543",partial:"#946006",open:"#AD3434",na:"#52645A"};
const line = (value,size,color,margin,bold=false) => '<p style="font-family:Arial,sans-serif;font-size:'+size+'pt;color:'+color+';margin:0 0 '+margin+'pt 0;line-height:1.2;">'+(bold?'<b>':'')+escape(value)+(bold?'</b>':'')+'</p>';
const lamp = (value,status) => line("● "+value,10,colors[status],3,true);
const answerStatus = {yes:"clear",partial:"partial",no:"open",unknown:"open",na:"na"};
const p = value => '<p style="font-family:Arial,sans-serif;font-size:10pt;">'+escape(value)+'</p>';
const h = value => '<p style="font-family:Arial,sans-serif;font-size:11pt;font-weight:bold;color:#284830;">'+escape(value)+'</p>';
const labels = Object.fromEntries(OPTIONS.map(o => [o.value,o.label]));

export function buildReport(input, requestId, now = new Date()) {
  const report = evaluateProfile(input.answers);
  if (!report) throw new Error("Invalid answers");
  const {profile,actions} = report;
  const details = dimensions => dimensions.map(d => d.items.map(q => line("Frage "+String(q.id).padStart(2,"0")+" · "+q.text,10.5,"#284830",3,true)+lamp(labels[q.answer],answerStatus[q.answer])+line(q.answer==="yes"?"Einordnung: Nach Ihrer Selbsteinschätzung geregelt; keine weitergehende Prüfung erfolgt.":q.answer==="na"?"Einordnung: Nicht bewertet.":"Prüfpunkt: "+q.action,9.5,"#52645A",8)).join("")).join("");
  return {
    vorname: input.vorname,
    nachname: input.nachname,
    email: input.email,
    datum: new Intl.DateTimeFormat("de-DE",{timeZone:"Europe/Berlin"}).format(now),
    bericht_version:"1.1",
    leadquelle:"Vermögenscheck",
    request_id:requestId,
    uebersicht_html:line(["clear","partial","open","na"].map((s,i)=>profile.filter(d=>d.status===s).length+" "+["Geregelt","Prüfbedarf","Klärungsbedarf","Nicht bewertet"][i]).join(" · "),13,"#284830",9,true)+profile.map(d=>line(d.title,11,"#284830",2,true)+lamp(d.label,d.status)+line(d.description,10,"#52645A",6)).join("")+p("Die Auswertung beruht auf Ihrer Selbsteinschätzung und ersetzt keine individuelle Beratung."),
    details1_html:details(profile.slice(0,2)),
    details2_html:details(profile.slice(2,4)),
    details3_html:details(profile.slice(4)),
    massnahmen_html:actions.length?actions.map(d=>h(d.title)+d.actions.map(q=>p(q.action)).join("")).join("")+p("Die Reihenfolge dient der Orientierung und ist keine individuelle Dringlichkeitsbewertung."):p("Keine offenen Prüfpunkte aus Ihren Antworten. Eine regelmäßige Überprüfung bleibt sinnvoll.")
  };
}
