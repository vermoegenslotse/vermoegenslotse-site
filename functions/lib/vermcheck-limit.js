export async function reserveReport(env,input,ip,id,now=Math.floor(Date.now()/1000)){
 const encoder=new TextEncoder();
 const key=await crypto.subtle.importKey("raw",encoder.encode(env.TURNSTILE_SECRET_KEY),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.sign("HMAC",key,encoder.encode(value))),b=>b.toString(16).padStart(2,"0")).join("");
 const email=input.email.toLowerCase();
 const answers=Object.entries(input.answers).sort(([a],[b])=>a.localeCompare(b));
 const [emailKey,ipKey,fingerprint]=await Promise.all([hash("email:"+email),hash("ip:"+ip),hash("report:"+JSON.stringify([email,input.vorname,input.nachname,answers]))]);
 const db=env.VERMOGENSCHECK_DB;
 const result=await db.batch([
 db.prepare("DELETE FROM report_requests WHERE created_at <= ?").bind(now-86400),
 db.prepare(`INSERT INTO report_requests(id,email_key,ip_key,fingerprint,created_at)
 SELECT ?,?,?,?,?
 WHERE (SELECT COUNT(*) FROM report_requests WHERE email_key=? AND created_at>?)<3
 AND (SELECT COUNT(*) FROM report_requests WHERE ip_key=? AND created_at>?)<5
 AND (SELECT COUNT(*) FROM report_requests WHERE created_at>?)<100
 AND NOT EXISTS(SELECT 1 FROM report_requests WHERE fingerprint=? AND created_at>?)`).bind(id,emailKey,ipKey,fingerprint,now,emailKey,now-3600,ipKey,now-3600,now-86400,fingerprint,now-600)
 ]);
 return result[1].meta.changes===1;
}
