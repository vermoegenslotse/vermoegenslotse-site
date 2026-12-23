export const DIMENSIONS = [
  {
    "id": "goals",
    "title": "Ziele und Zeithorizonte",
    "description": "Welche Aufgaben soll Ihr Vermögen erfüllen – und wann?",
    "linkText": "Orientierungsgespräch",
    "href": "https://chgradt-gradt-consulting.zohobookings.eu/#/242656000000190002"
  },
  {
    "id": "risk",
    "title": "Risiko und Rendite",
    "description": "Passen Erwartungen, Risikobereitschaft und wirtschaftliche Verlusttragfähigkeit zusammen?",
    "linkText": "Orientierungsgespräch",
    "href": "https://chgradt-gradt-consulting.zohobookings.eu/#/242656000000190002"
  },
  {
    "id": "structure",
    "title": "Vermögensstruktur",
    "description": "Wie greifen die Bestandteile Ihres gesamten Vermögens ineinander?",
    "linkText": "Depotblindfleckencheck",
    "href": "/depot-blindflecken-check/"
  },
  {
    "id": "cash",
    "title": "Liquidität und Cashflow",
    "description": "Sind laufender Bedarf, Reserven und größere Ausgaben berücksichtigt?",
    "linkText": "Ruhestands-Navigator",
    "href": "/ruhestands-navigator/"
  },
  {
    "id": "protection",
    "title": "Vermögensschutz und Absicherung",
    "description": "Welche Ereignisse könnten Ihre Lebensplanung gefährden?",
    "linkText": "Für Unternehmer: Vermögensstrategie",
    "href": "/vermoegensstrategie-unternehmer/"
  },
  {
    "id": "succession",
    "title": "Nachfolge und Verantwortung",
    "description": "Sind Ihre Wünsche dokumentiert und nahestehende Personen handlungsfähig?",
    "linkText": "Orientierungsgespräch",
    "href": "https://chgradt-gradt-consulting.zohobookings.eu/#/242656000000190002"
  },
  {
    "id": "rules",
    "title": "Regeln und Vermögenssteuerung",
    "description": "Wie werden Entscheidungen getroffen und überprüft?",
    "linkText": "So arbeite ich",
    "href": "/so-arbeite-ich/"
  }
];
export const QUESTIONS = [
  {
    "id": 1,
    "dimension": "goals",
    "text": "Haben Sie konkrete Ziele für Ihr Vermögen definiert?",
    "hint": "",
    "action": "Notieren Sie Ihre wichtigsten Ziele und unterscheiden Sie unverzichtbare von optionalen Zielen.",
    "criteria": [
      "Welche Ziele sollen Ihr Vermögen erfüllen – etwa Ruhestand, Unabhängigkeit, eine Immobilie oder Unterstützung Ihrer Familie?",
      "Können Sie den benötigten Kapitalbedarf zumindest grob einschätzen?",
      "Haben Sie festgelegt, welche Ziele Vorrang haben, wenn nicht alle gleichzeitig erreichbar sind?"
    ]
  },
  {
    "id": 2,
    "dimension": "goals",
    "text": "Haben Sie festgelegt, wann Sie welche Teile Ihres Vermögens voraussichtlich benötigen?",
    "hint": "",
    "action": "Ordnen Sie jedem Ziel einen voraussichtlichen Zeitpunkt und – soweit möglich – einen Kapitalbedarf zu.",
    "criteria": [
      "Welche Beträge benötigen Sie kurzfristig, beispielsweise für absehbare größere Ausgaben?",
      "Welche Ziele liegen in einigen Jahren oder erst im Ruhestand?",
      "Können die dafür vorgesehenen Mittel zum jeweiligen Zeitpunkt verfügbar sein, selbst wenn Märkte ungünstig stehen?"
    ]
  },
  {
    "id": 3,
    "dimension": "risk",
    "text": "Kennen Sie Ihre persönliche Risikobereitschaft?",
    "hint": "Beispiel: Bei einem angelegten Vermögen von 250.000 € entsprechen 20 % Verlust 50.000 € und 40 % Verlust 100.000 €. Es handelt sich um fiktive Szenarien, nicht um eine Prognose.",
    "action": "Halten Sie fest, welche Schwankungen Sie persönlich aushalten können und wie Sie in einer Krisenphase reagieren würden.",
    "criteria": [
      "Bei welchem vorübergehenden Wertverlust würden Sie unruhig oder Ihre Strategie ändern?",
      "Wie würden Sie reagieren, wenn die Erholung mehrere Jahre dauert oder ausbleibt?",
      "Haben Sie Ihr Verhalten bei starken Schwankungen schon einmal bewusst reflektiert?"
    ],
    "notApplicable": "Nur wenn Sie kein Vermögen mit relevanten Wertschwankungen halten oder planen."
  },
  {
    "id": 4,
    "dimension": "risk",
    "text": "Haben Sie geprüft, welche finanziellen Verluste Sie wirtschaftlich verkraften können, ohne Ihre Lebensplanung zu gefährden?",
    "hint": "Es geht um Ihre wirtschaftliche Tragfähigkeit, unabhängig davon, wie Sie sich bei Verlusten fühlen.",
    "action": "Prüfen Sie anhand Ihrer geplanten Ausgaben und Reserven, welche Folgen ein erheblicher Wertverlust für Ihre Ziele hätte.",
    "criteria": [
      "Könnten Sie Ihre laufenden Ausgaben und finanziellen Verpflichtungen auch nach einem erheblichen Wertverlust erfüllen?",
      "Müssten Sie geplante Ausgaben, den Ruhestand oder andere unverzichtbare Ziele verschieben?",
      "Wissen Sie, welcher Teil des Vermögens solche Verluste tragen könnte, ohne dass Sie ihn zu einem ungünstigen Zeitpunkt benötigen?"
    ],
    "notApplicable": "Nur wenn für Sie kein relevanter Verlust von angelegtem Vermögen zu betrachten ist."
  },
  {
    "id": 5,
    "dimension": "risk",
    "text": "Haben Sie geprüft, ob Ihre Renditeerwartungen mit Ihrer Risikobereitschaft, Verlusttragfähigkeit und Ihren Zielen vereinbar sind?",
    "hint": "Eine gewünschte Rendite ist nicht garantiert; ein Zahlenziel allein zeigt noch nicht, ob es zur Vermögensstruktur passt.",
    "action": "Stellen Sie Renditebedarf, Zeithorizont und tragbare Verluste gegenüber; klären Sie mögliche Zielkonflikte.",
    "criteria": [
      "Wissen Sie, wie viel Ertrag oder Wertentwicklung für Ihre Ziele überhaupt erforderlich ist?",
      "Berücksichtigen Sie Kosten, Steuern, Kaufkraft und den Zeithorizont bei Ihrer Erwartung?",
      "Haben Sie sich mit dem Zielkonflikt zwischen gewünschter Rendite, Sicherheit und Verfügbarkeit auseinandergesetzt?"
    ],
    "notApplicable": "Nur wenn Sie derzeit weder einen Renditebedarf noch eine renditeorientierte Vermögensanlage haben oder planen."
  },
  {
    "id": 6,
    "dimension": "structure",
    "text": "Verfügen Sie über einen Gesamtüberblick über Ihr Vermögen und Ihre Verbindlichkeiten?",
    "hint": "",
    "action": "Erstellen oder aktualisieren Sie eine Übersicht über Vermögenswerte, Verbindlichkeiten, Verfügbarkeit und Vorsorgeansprüche.",
    "criteria": [
      "Kennen Sie den ungefähren Wert Ihrer Geldanlagen, Immobilien, Vorsorgeansprüche und Unternehmensbeteiligungen, soweit vorhanden?",
      "Sind Darlehen, sonstige Verpflichtungen und mögliche gebundene Vermögenswerte erfasst?",
      "Können Sie unterscheiden, welche Werte kurzfristig verfügbar und welche langfristig gebunden sind?"
    ]
  },
  {
    "id": 7,
    "dimension": "structure",
    "text": "Haben Ihre wesentlichen Vermögensbestandteile jeweils eine klar definierte Aufgabe?",
    "hint": "",
    "action": "Beschreiben Sie für Ihre wesentlichen Vermögensbestandteile Zweck, Zeithorizont und Verfügbarkeit.",
    "criteria": [
      "Welche Mittel dienen Rücklagen, kurzfristigen Ausgaben oder laufendem Einkommen?",
      "Welche Bestandteile sind für langfristigen Aufbau, Versorgung oder Vermögensübertragung vorgesehen?",
      "Wissen Sie, ob verschiedene Bestandteile dieselbe Aufgabe erfüllen oder wichtige Aufgaben noch ungedeckt sind?"
    ]
  },
  {
    "id": 8,
    "dimension": "cash",
    "text": "Haben Sie geprüft, ob Ihre verfügbaren liquiden Mittel für geplante und ungeplante Ausgaben genügen?",
    "hint": "Es gibt keine für alle passende Reservehöhe; entscheidend sind Ihre Ausgaben, Verpflichtungen und Einnahmen.",
    "action": "Stellen Sie absehbare Ausgaben und unerwartete Belastungen den verfügbaren liquiden Mitteln gegenüber.",
    "criteria": [
      "Welche größeren Ausgaben erwarten Sie in den kommenden Monaten oder Jahren?",
      "Welche Mittel stehen Ihnen bei einem unerwarteten Einkommensausfall oder einer größeren Reparatur tatsächlich zur Verfügung?",
      "Wären diese Mittel ohne Kreditaufnahme oder Veräußerung langfristiger Anlagen erreichbar?"
    ]
  },
  {
    "id": 9,
    "dimension": "cash",
    "text": "Kennen Sie Ihren heutigen und voraussichtlichen zukünftigen Einnahmen- und Ausgabenbedarf?",
    "hint": "",
    "action": "Erstellen Sie eine einfache Übersicht über regelmäßige Einnahmen, Ausgaben und mögliche Veränderungen.",
    "criteria": [
      "Kennen Sie Ihre regelmäßigen Einnahmen und Ausgaben einschließlich Verpflichtungen?",
      "Haben Sie berücksichtigt, wie sich diese beim Ruhestand, bei einem beruflichen Wechsel oder im Unternehmen verändern könnten?",
      "Wissen Sie, ob und wann Ihr Vermögen eine mögliche Einkommenslücke ausgleichen soll?"
    ]
  },
  {
    "id": 10,
    "dimension": "structure",
    "text": "Haben Sie mögliche Abhängigkeiten und Konzentrationsrisiken in Ihrem Gesamtvermögen geprüft?",
    "hint": "",
    "action": "Identifizieren Sie wesentliche Vermögenspositionen und gemeinsame Abhängigkeiten; prüfen Sie, welche Folgen ein Ausfall hätte.",
    "criteria": [
      "Welcher wesentliche Anteil ist beispielsweise von einer Immobilie, einem Unternehmen, einer Branche oder einer Region abhängig?",
      "Sind Einkommen und Vermögen möglicherweise an dieselbe wirtschaftliche Entwicklung gekoppelt?",
      "Haben Sie betrachtet, wie sich ein Ausfall oder eine längere Schwäche dieser Position auf das Gesamtvermögen auswirken könnte?"
    ]
  },
  {
    "id": 11,
    "dimension": "protection",
    "text": "Haben Sie Ihre existenziellen Risiken und die vorhandene Absicherung überprüft?",
    "hint": "",
    "action": "Erfassen Sie wesentliche existenzielle Risiken und prüfen Sie, welche Schutzmaßnahmen bereits bestehen und wo fachliche Klärung nötig ist.",
    "criteria": [
      "Welche Folgen hätte ein längerer Ausfall wesentlicher Einkünfte oder eine erhebliche Haftungsverpflichtung?",
      "Sind Angehörige oder gegebenenfalls das Unternehmen von Ihnen wirtschaftlich abhängig?",
      "Wissen Sie, welche Maßnahmen oder Absicherungen bereits bestehen, wo Lücken vorliegen und wann diese zuletzt geprüft wurden?"
    ]
  },
  {
    "id": 12,
    "dimension": "succession",
    "text": "Sind Ihre Notfallregelungen und Wünsche zur Vermögensnachfolge geklärt?",
    "hint": "Die tatsächliche rechtliche Wirksamkeit von Vollmachten oder Nachfolgeregelungen kann dieser Check nicht beurteilen.",
    "action": "Prüfen Sie die vorhandenen Notfallunterlagen und Nachfolgewünsche; lassen Sie rechtliche Fragen fachkundig klären.",
    "criteria": [
      "Wer könnte im Notfall Entscheidungen treffen und weiß, wo wichtige Unterlagen zu finden sind?",
      "Haben Sie geklärt, ob und welche Vollmachten oder anderen Regelungen Sie benötigen?",
      "Sind Ihre Wünsche zur Weitergabe von Vermögen nachvollziehbar festgehalten und bei Bedarf fachkundig geprüft?"
    ]
  },
  {
    "id": 13,
    "dimension": "rules",
    "text": "Verfügen Sie über nachvollziehbare Regeln für Entscheidungen über Ihr Vermögen?",
    "hint": "",
    "action": "Notieren Sie, welche Kriterien Sie bei Vermögensentscheidungen anwenden und wann Sie eine Überprüfung auslösen.",
    "criteria": [
      "Wissen Sie, unter welchen Voraussetzungen Sie Ihre Vermögensstruktur verändern würden?",
      "Sind Kriterien wie Ziele, Verfügbarkeit, Risiken und Kosten festgelegt?",
      "Haben Sie einen Umgang mit größeren Wertveränderungen oder impulsiven Entscheidungen definiert?"
    ]
  },
  {
    "id": 14,
    "dimension": "rules",
    "text": "Überprüfen Sie regelmäßig, ob Ihre Vermögensstruktur noch zu Ihrem Leben passt?",
    "hint": "",
    "action": "Legen Sie einen regelmäßigen Prüftermin und wichtige Ereignisse fest, die eine erneute Bestandsaufnahme auslösen.",
    "criteria": [
      "Gibt es einen festen Termin für Ihre Bestandsaufnahme?",
      "Haben Sie Veränderungen wie Ruhestand, Familienereignisse oder berufliche Veränderungen als Prüfanlässe festgelegt?",
      "Vergleichen Sie dabei die tatsächliche Struktur mit Ihren Zielen, Verpflichtungen und bisherigen Entscheidungsregeln?"
    ]
  }
];
export const OPTIONS = [
  {value:"yes",label:"Ja, die wesentlichen Punkte sind geklärt",description:"Ich kann meine Einschätzung anhand der Prüfpunkte nachvollziehbar begründen."},
  {value:"partial",label:"Teilweise, einzelne Punkte sind offen",description:"Wesentliche Grundlagen sind vorhanden, einzelne Fragen bleiben aber offen."},
  {value:"no",label:"Nein, bisher nicht ausreichend geklärt",description:"Mit den wesentlichen Punkten habe ich mich noch nicht ausreichend beschäftigt."},
  {value:"unknown",label:"Das kann ich derzeit nicht beurteilen",description:"Mir fehlen Informationen oder eine sichere Einschätzung."},
  {value:"na",label:"Trifft auf mich nicht zu",description:"Dieses Thema ist für meine Situation nicht relevant."}
];
export const STATUS = {
  open:"Klärungsbedarf",
  partial:"Prüfbedarf",
  clear:"Geregelt",
  na:"Nicht bewertet"
};
const allowed = new Set(OPTIONS.map(o => o.value));
export function optionsForQuestion(question) {
  return OPTIONS.filter(o=>o.value!=="na"||Boolean(question.notApplicable))
    .map(o=>o.value==="na"?{...o,description:question.notApplicable}:o);
}
export function isAllowedAnswer(question, answer) {
  return allowed.has(answer)&&(answer!=="na"||Boolean(question.notApplicable));
}

export function evaluateProfile(answers) {
  if (!Array.isArray(answers) || answers.length !== QUESTIONS.length || QUESTIONS.some((q,i)=>!isAllowedAnswer(q,answers[i]))) return null;
  const profile = DIMENSIONS.map(dimension => {
    const items = QUESTIONS.filter(q=>q.dimension===dimension.id).map(q=>({...q,answer:answers[q.id-1]}));
    const applicable = items.filter(q=>q.answer!=="na");
    const open = applicable.filter(q=>q.answer==="no"||q.answer==="unknown");
    const partial = applicable.filter(q=>q.answer==="partial");
    const status = !applicable.length ? "na" : open.length ? "open" : partial.length ? "partial" : "clear";
    return {...dimension,items,applicableCount:applicable.length,naCount:items.length-applicable.length,open,partial,status,label:STATUS[status]};
  });
  const actions=profile.filter(d=>d.open.length||d.partial.length)
    .map(d=>({...d,actions:[...d.open,...d.partial]}))
    .sort((a,b)=>Number(b.status==="open")-Number(a.status==="open"));
  return {profile,actions,applicableCount:answers.filter(a=>a!=="na").length};
}

if (typeof document !== "undefined" && document.getElementById("question-form")) {
  const byId = id=>document.getElementById(id);
  const el = (tag,text,className)=>{
    const node=document.createElement(tag);
    if(text!==undefined) node.textContent=text;
    if(className) node.className=className;
    return node;
  };
  const labels = Object.fromEntries(OPTIONS.map(o=>[o.value,o.label]));
  const answers=QUESTIONS.map(()=>null);
  let index=0;
  const quiz=byId("check"), result=byId("result"), form=byId("question-form"), options=byId("options");
  const err=byId("question-error"), title=byId("question-title");
  const progress=()=>{
    const count=answers.filter(a=>a!==null).length;
    byId("question-number").textContent="Frage "+(index+1)+" von "+QUESTIONS.length;
    byId("answered-count").textContent=count+" von "+QUESTIONS.length+" beantwortet";
    byId("progress").value=count;
  };
  function renderQuestion(focus=false){
    const q=QUESTIONS[index];
    title.textContent=q.text;
    byId("question-dimension").textContent=DIMENSIONS.find(d=>d.id===q.dimension).title;
    const hint=byId("question-hint");hint.textContent=q.hint;hint.hidden=!q.hint;
    const criteria=byId("question-criteria");criteria.replaceChildren();
    for(const point of q.criteria) criteria.append(el("li",point));
    err.hidden=true;options.replaceChildren();
    for(const o of optionsForQuestion(q)){
      const label=el("label",undefined,"option"),input=el("input");
      input.type="radio";input.name="answer";input.value=o.value;input.checked=answers[index]===o.value;
      input.addEventListener("change",()=>{answers[index]=o.value;err.hidden=true;progress();});
      const caption=el("span");caption.append(el("strong",o.label),el("small",o.description));label.append(input,caption);options.append(label);
    }
    byId("back").disabled=index===0;
    byId("next").textContent=index===QUESTIONS.length-1?"Meine Auswertung anzeigen":"Weiter";
    progress();
    if(focus){title.focus({preventScroll:true});quiz.scrollIntoView({block:"start"});}
  }
  function showQuiz(){
    result.hidden=true;quiz.hidden=false;renderQuestion(true);
  }
  function createLink(d){
    const a=el("a",d.linkText,"text-link");a.href=d.href;
    if(d.href.startsWith("https://")){a.target="_blank";a.rel="noopener noreferrer";}
    return a;
  }
  function renderResult(){
    const report=evaluateProfile(answers);
    if(!report){index=answers.findIndex((a,i)=>!isAllowedAnswer(QUESTIONS[i],a));if(index<0)index=0;showQuiz();return;}
    const {profile,actions,applicableCount}=report;
    const open=profile.filter(d=>d.status==="open").length,partial=profile.filter(d=>d.status==="partial").length;
    const clear=profile.filter(d=>d.status==="clear").length,na=profile.filter(d=>d.status==="na").length;
    byId("result-summary").textContent=!applicableCount
      ? "Sie haben alle Fragen als nicht zutreffend eingeordnet. Daraus lässt sich keine inhaltliche Einschätzung ableiten."
      : "Von sieben Bereichen sind "+open+" mit Klärungsbedarf, "+partial+" mit Prüfbedarf und "+clear+" nach Ihrer Einschätzung geregelt"+(na?"; "+na+" nicht bewertet": "")+".";
    byId("print-date").textContent="Erstellt am "+new Date().toLocaleDateString("de-DE");
    const summaryNode=byId("status-summary");summaryNode.replaceChildren();
    for(const [status,count] of [["clear",clear],["partial",partial],["open",open],["na",na]]){
      const metric=el("div",undefined,"status-metric");metric.dataset.status=status;
      metric.append(el("strong",String(count)),el("span",STATUS[status]));summaryNode.append(metric);
    }
    const profileNode=byId("profile");profileNode.replaceChildren();
    for(const d of profile){
      const card=el("article",undefined,"profile-card");card.dataset.status=d.status;
      const dot=el("span",undefined,"ampel-dot");dot.dataset.status=d.status;dot.setAttribute("aria-hidden","true");
      const content=el("div",undefined,"profile-content");
      content.append(el("h3",d.title),el("p",d.description));
      if(d.naCount)content.append(el("p",d.naCount+" von "+d.items.length+" Fragen nicht zutreffend.","small"));
      const label=el("span",d.label,"status");label.dataset.status=d.status;
      card.append(dot,content,label);
      profileNode.append(card);
    }
    const actionsNode=byId("action-list");actionsNode.replaceChildren();
    byId("priority-note").textContent=actions.length
      ? "Beginnen Sie mit den offenen Themen. Danach folgen die teilweise geklärten Bereiche. Die Reihenfolge ist eine Orientierung, keine individuelle Dringlichkeits- oder Risikobewertung."
      : applicableCount?"Sie haben in den beantworteten, zutreffenden Fragen keine offenen Themen angegeben. Das ist keine Garantie für eine geeignete Vermögensstruktur; eine regelmäßige Überprüfung bleibt sinnvoll.":"Eine Auswertung oder Priorisierung ist ohne zutreffende Antworten nicht möglich. Prüfen Sie gegebenenfalls Ihre Auswahl.";
    for(const d of actions){
      const group=el("div",undefined,"action-group");group.append(el("h4",d.title));
      const list=el("ul");
      for(const q of d.actions){
        const item=el("li");item.append(el("strong","Frage "+q.id+" – "+labels[q.answer]+": "),document.createTextNode(q.action));list.append(item);
      }
      group.append(list,createLink(d));actionsNode.append(group);
    }
    const review=byId("answer-list");review.replaceChildren();
    for(const q of QUESTIONS){const li=el("li",q.text);li.append(el("span",labels[answers[q.id-1]],"answer-label"));review.append(li);}
    quiz.hidden=true;result.hidden=false;byId("result-title").focus({preventScroll:true});result.scrollIntoView({block:"start"});
  }
  form.addEventListener("submit",event=>{
    event.preventDefault();
    if(!isAllowedAnswer(QUESTIONS[index],answers[index])){err.hidden=false;options.querySelector("input")?.focus();return;}
    if(index===QUESTIONS.length-1){renderResult();return;}
    index++;renderQuestion(true);
  });
  byId("back").addEventListener("click",()=>{if(index>0){index--;renderQuestion(true);}});
  byId("edit").addEventListener("click",()=>{index=0;showQuiz();});
  byId("reset").addEventListener("click",()=>{answers.fill(null);index=0;byId("profile").replaceChildren();byId("status-summary").replaceChildren();byId("action-list").replaceChildren();byId("answer-list").replaceChildren();byId("answer-details").open=false;showQuiz();});
  byId("print").addEventListener("click",()=>window.print());



  const reportForm=byId("report-form");
  if(reportForm){
    const open=byId("report-open"), submit=byId("report-submit"), status=byId("report-status"), target=byId("report-turnstile");
    let widget=null, token="", busy=false, loading=false, accepted=false;
    const sync=()=>{submit.disabled=busy||accepted||!token;byId("edit").disabled=busy;byId("reset").disabled=busy;};
    const say=message=>{status.textContent=message;};
    const clear=()=>{token="";sync();};
    function mount(){
      if(widget!==null)return;
      widget=window.turnstile.render(target,{sitekey:target.dataset.sitekey,size:"flexible",action:"vermoegensbericht",callback:value=>{token=value;sync();},"expired-callback":()=>{clear();say("Sicherheitsprüfung abgelaufen. Bitte erneut bestätigen.");},"error-callback":()=>{clear();say("Sicherheitsprüfung derzeit nicht verfügbar.");}});
    }
    open.addEventListener("click",()=>{
      reportForm.hidden=false;open.hidden=true;
      if(window.turnstile){try{mount();}catch{say("Sicherheitsprüfung konnte nicht gestartet werden.");open.hidden=false;}return;}
      if(loading)return;
      loading=true;
      const script=document.createElement("script");
      script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async=true;
      script.onload=()=>{loading=false;try{mount();}catch{say("Sicherheitsprüfung konnte nicht gestartet werden.");open.hidden=false;}};
      script.onerror=()=>{loading=false;script.remove();say("Sicherheitsprüfung konnte nicht geladen werden. Bitte erneut versuchen.");open.hidden=false;};
      document.head.append(script);
    });
    function resetReport(){
      reportForm.reset();reportForm.hidden=true;open.hidden=false;accepted=false;clear();say("");
      if(widget!==null){window.turnstile.remove(widget);widget=null;}
    }
    byId("edit").addEventListener("click",resetReport);
    byId("reset").addEventListener("click",resetReport);
    reportForm.addEventListener("submit",async event=>{
      event.preventDefault();
      if(busy||accepted||!token||!evaluateProfile(answers)||!reportForm.reportValidity())return;
      const data=new FormData(reportForm);
      const payload={answers:[...answers],vorname:String(data.get("vorname")).trim(),nachname:String(data.get("nachname")).trim(),email:String(data.get("email")).trim(),token};
      if(!payload.vorname||!payload.nachname){say("Bitte geben Sie Ihren Vor- und Nachnamen ein.");return;}
      busy=true;sync();say("Ihre Berichtsanforderung wird übermittelt …");
      try{
        const response=await fetch("/api/vermoegensbericht",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:AbortSignal.timeout(30000)});
        const body=await response.json();
        if(response.status===202&&body.ok===true){accepted=true;reportForm.reset();reportForm.hidden=true;say("Ihre Berichtsanforderung wurde entgegengenommen. Bitte prüfen Sie in Kürze Ihren Posteingang und gegebenenfalls den Spam-Ordner.");}
        else say(body.error||"Die Anforderung konnte nicht bestätigt werden. Bitte versuchen Sie es später erneut.");
      }catch{say("Die Anforderung konnte nicht bestätigt werden. Bitte prüfen Sie zunächst Ihren Posteingang, bevor Sie es erneut versuchen.");}
      finally{busy=false;clear();if(widget!==null){if(accepted){window.turnstile.remove(widget);widget=null;}else window.turnstile.reset(widget);}}
    });
  }

  renderQuestion();
}
