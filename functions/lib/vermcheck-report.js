import { evaluateProfile, OPTIONS } from "../../public/vermcheck/vermcheck.js";

const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const p = value => '<p style="font-family:Arial,sans-serif;font-size:10pt;">'+escape(value)+'</p>';
const h = value => '<p style="font-family:Arial,sans-serif;font-size:11pt;font-weight:bold;color:#284830;">'+escape(value)+'</p>';
const labels = Object.fromEntries(OPTIONS.map(o => [o.value,o.label]));

export function buildReport(input, requestId, now = new Date()) {
  const report = evaluateProfile(input.answers);
  if (!report) throw new Error("Invalid answers");
  const {profile,actions} = report;
  const details = dimensions => dimensions.map(d => h(d.title+" – "+d.label)+d.items.map(q => p("Frage "+q.id+": "+q.text)+p("Ihre Antwort: "+labels[q.answer])+(q.answer==="no"||q.answer==="unknown"||q.answer==="partial"?p("Prüfpunkt: "+q.action):"")).join("")).join("");
  return {
    vorname: input.vorname,
    nachname: input.nachname,
    email: input.email,
    datum: new Intl.DateTimeFormat("de-DE",{timeZone:"Europe/Berlin"}).format(now),
    bericht_version:"1.1",
    leadquelle:"Vermögenscheck",
    request_id:requestId,
    uebersicht_html:profile.map(d=>h(d.title)+p(d.label)).join("")+p("Die Auswertung beruht auf Ihrer Selbsteinschätzung und ersetzt keine individuelle Beratung."),
    details1_html:details(profile.slice(0,2)),
    details2_html:details(profile.slice(2,4)),
    details3_html:details(profile.slice(4)),
    massnahmen_html:actions.length?actions.map(d=>h(d.title)+d.actions.map(q=>p(q.action)).join("")).join("")+p("Die Reihenfolge dient der Orientierung und ist keine individuelle Dringlichkeitsbewertung."):p("Keine offenen Prüfpunkte aus Ihren Antworten. Eine regelmäßige Überprüfung bleibt sinnvoll.")
  };
}
