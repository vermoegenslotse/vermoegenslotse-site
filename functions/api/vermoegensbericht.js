import { reserveReport } from "../lib/vermcheck-limit.js";
import { buildReport } from "../lib/vermcheck-report.js";
import { evaluateProfile } from "../../public/vermcheck/vermcheck.js";

const hosts = new Set(["xn--vermgenslotse-lmb.de","www.xn--vermgenslotse-lmb.de"]);
const reply = (status, data) => new Response(JSON.stringify(data), {status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
export async function onRequestPost({request,env}) {
  const hostname = new URL(request.url).hostname;
  const preview = !hosts.has(hostname);
  if (preview && (!env.VERMOGENSCHECK_PREVIEW_HOST || hostname !== env.VERMOGENSCHECK_PREVIEW_HOST || !env.VERMOGENSCHECK_TEST_EMAIL)) return reply(403,{ok:false,error:"Vorschauversand nicht freigegeben."});
  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) return reply(403,{ok:false,error:"Anfrage nicht erlaubt."});
  if (!(request.headers.get("Content-Type")||"").toLowerCase().startsWith("application/json")) return reply(415,{ok:false});
  if (!env.TURNSTILE_SECRET_KEY || !env.ZOHO_VERMOGENSCHECK_WEBHOOK_URL) return reply(503,{ok:false,error:"Dienst vorübergehend nicht verfügbar."});
  let stage="input";
  try {
    const reader=request.body?.getReader();
    if(!reader) return reply(400,{ok:false});
    const decoder=new TextDecoder();
    let raw="", size=0;
    while(true){
      const {done,value}=await reader.read();
      if(done) break;
      size+=value.byteLength;
      if(size>8192){await reader.cancel();return reply(413,{ok:false});}
      raw+=decoder.decode(value,{stream:true});
    }
    raw+=decoder.decode();
    let input;
    try{input=JSON.parse(raw);}catch{return reply(400,{ok:false});}
    if(!input || typeof input!=="object" || !evaluateProfile(input.answers)) return reply(400,{ok:false,error:"Ungültige Antworten."});
    for(const field of ["vorname","nachname","email","token"]){
      if(typeof input[field]!=="string") return reply(400,{ok:false,error:"Pflichtfelder fehlen."});
      input[field]=input[field].trim();
    }
    if(!input.vorname||!input.nachname||input.vorname.length>100||input.nachname.length>100||/[\x00-\x1f\x7f]/.test(input.vorname+input.nachname)||input.email.length>254||!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(input.email)||!input.token||input.token.length>2048) return reply(400,{ok:false,error:"Bitte prüfen Sie Ihre Angaben."});
    if(preview && input.email.toLowerCase() !== env.VERMOGENSCHECK_TEST_EMAIL.trim().toLowerCase()) return reply(403,{ok:false,error:"Nur die hinterlegte Testadresse ist zugelassen."});
    const verify=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:input.token}),signal:AbortSignal.timeout(10000)});
    const result=await verify.json();
    if(!verify.ok||!result.success||result.hostname!==hostname||result.action!=="vermoegensbericht") { const codes=(Array.isArray(result["error-codes"])?result["error-codes"]:[]).filter(c=>["missing-input-secret","invalid-input-secret","missing-input-response","invalid-input-response","bad-request","timeout-or-duplicate","internal-error"].includes(c)); const diagnostic=!verify.ok?("HTTP "+verify.status+(codes.length?" / "+codes.join(","):"")):!result.success?(codes.join(",")||"verification-failed"):result.hostname!==hostname?"hostname-mismatch":"action-mismatch"; return reply(403,{ok:false,error:"Sicherheitsprüfung fehlgeschlagen. Bitte erneut versuchen."+(preview?" (Testdiagnose: "+diagnostic+")":"")}); }
    if(!env.VERMOGENSCHECK_DB) return reply(503,{ok:false,error:"Berichtsversand noch nicht verfügbar."});
    const ip=request.headers.get("CF-Connecting-IP");
    if(!ip) return reply(503,{ok:false});
    const id=crypto.randomUUID();
    const payload={...buildReport(input,id),test:preview?"true":"false"};
    if(!await reserveReport(env,input,ip,id)) return reply(429,{ok:false,error:"Bitte versuchen Sie es später erneut."});
    stage="webhook-url";
    const url=new URL(env.ZOHO_VERMOGENSCHECK_WEBHOOK_URL);
    if(url.protocol!=="https:"||url.hostname!=="flow.zoho.eu") return reply(503,{ok:false});
    stage="webhook-request";
    const sent=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify(payload),redirect:"manual",signal:AbortSignal.timeout(30000)});
    if(!sent.ok) return reply(502,{ok:false,error:"Berichtsanforderung konnte nicht bestätigt werden."+(preview?" (HTTP "+sent.status+")":"")});
    return reply(202,{ok:true,message:"Ihre Berichtsanforderung wurde entgegengenommen."});
  }catch(e){const kind=["TimeoutError","AbortError","TypeError","Error"].includes(e?.name)?e.name:"Other";return reply(503,{ok:false,error:"Dienst vorübergehend nicht verfügbar."+(preview?" (Testdiagnose: "+stage+" / "+kind+")":"")});}
}
export function onRequestGet(){return reply(405,{ok:false});}
