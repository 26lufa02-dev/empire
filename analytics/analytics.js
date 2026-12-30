"use strict";
const API="https://dhxkxfyglzsnytzzdmqf.supabase.co";
const KEY="sb_publishable_ksrHTZrG6JqsXy5-S1hFXg_sIs72gof";
const $=id=>document.getElementById(id);
const counts=["visit","play","company","stock","estate","companies_tab","market_tab","bank_tab","year","five_years","active_minute"];
const activity=[["company","Selskapsaktivitet"],["stock","Aksjeaktivitet"],["estate","Eiendomsaktivitet"],["companies_tab","Konsernmeny"],["market_tab","Markedsmeny"],["bank_tab","Bankmeny"]];
const fmt=new Intl.NumberFormat("nb-NO");
const fmtDate=new Intl.DateTimeFormat("nb-NO",{day:"numeric",month:"short",timeZone:"UTC"});
const dayFormatter=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Oslo",year:"numeric",month:"2-digit",day:"2-digit"});
let session=null, generation=0, busy=false, days=30, chartData=null, rememberUntil=0;
const REMEMBER_KEY="empire-analytics-remember-v1", REMEMBER_MAX=7*86400000;
function readRemember(){
 try{const x=JSON.parse(localStorage.getItem(REMEMBER_KEY)||"null");if(x&&typeof x.refresh==="string"&&Number.isFinite(x.until)&&x.until>Date.now()&&x.until<=Date.now()+REMEMBER_MAX)return x;
 if(x)localStorage.removeItem(REMEMBER_KEY);
 }catch(_){}return null;
}
function forgetRemember(){try{localStorage.removeItem(REMEMBER_KEY)}catch(_){}rememberUntil=0}
function writeRemember(){
 if(!session||!rememberUntil||rememberUntil<=Date.now())return false;
 try{localStorage.setItem(REMEMBER_KEY,JSON.stringify({refresh:session.refresh,until:rememberUntil}));return true}catch(_){return false}
}
function showDashboard(){
 $("login").hidden=true;$("dashboard").hidden=false;$("logout").hidden=false;
 $("session-note").textContent=rememberUntil?"Innlogging huskes på denne enheten til "+new Date(rememberUntil).toLocaleDateString("nb-NO")+".":"Innlogging huskes bare mens denne siden er åpen.";
}
function authLock(fn){return navigator.locks?.request?navigator.locks.request("empire-analytics-refresh",fn):fn()}

function today(){const a=Object.fromEntries(dayFormatter.formatToParts(new Date()).map(x=>[x.type,x.value]));return a.year+"-"+a.month+"-"+a.day}
function dates(n){const t=new Date(today()+"T00:00:00Z");return Array.from({length:n},(_,i)=>new Date(t.getTime()-(n-1-i)*86400000).toISOString().slice(0,10))}
function shortDate(d){return fmtDate.format(new Date(d+"T00:00:00Z"))}
async function api(path,{method="GET",body,token}={}){
 const h={apikey:KEY,Accept:"application/json"};if(token)h.Authorization="Bearer "+token;if(body!==undefined)h["Content-Type"]="application/json";
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{const r=await fetch(API+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"});
 if(!r.ok){const e=new Error("API request failed");e.status=r.status;throw e}
 return r.status===204?null:await r.json();
 }finally{clearTimeout(timer)}
}
function makeSession(x){if(!x||typeof x.access_token!=="string"||typeof x.refresh_token!=="string")throw Error("Invalid session");return {token:x.access_token,refresh:x.refresh_token,expires:Date.now()+Number(x.expires_in||3600)*1000}}
async function freshSession(epoch){
 if(!session||epoch!==generation)throw Error("Session closed");
 if(rememberUntil&&Date.now()>=rememberUntil)throw Object.assign(Error("Remembered session expired"),{status:401});
 if(Date.now()+60000<session.expires)return session.token;
 return authLock(async()=>{
  if(!session||epoch!==generation)throw Error("Session closed");
  if(Date.now()+60000<session.expires)return session.token;
  let refresh=session.refresh;
  if(rememberUntil){const stored=readRemember();if(!stored||stored.until!==rememberUntil)throw Object.assign(Error("Session closed"),{status:401});refresh=stored.refresh}
  const n=makeSession(await api("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:refresh}}));
  if(epoch!==generation)throw Error("Session closed");
  session=n;
  if(rememberUntil&&readRemember()?.until!==rememberUntil)throw Object.assign(Error("Session closed"),{status:401});
  if(rememberUntil&&!writeRemember()){forgetRemember();showDashboard()}
  return n.token;
 });
}
async function authorized(token){const r=await api("/rest/v1/empire_analytics_admins?select=user_id&limit=1",{token});return Array.isArray(r)&&r.length===1}
function hideDashboard(message="",clear=true){
 if(clear){const stored=readRemember();if(!rememberUntil||!stored||stored.until===rememberUntil)forgetRemember();else rememberUntil=0}else rememberUntil=0;
 generation++;session=null;busy=false;chartData=null;clearUnique64();
 $("dashboard").hidden=true;$("login").hidden=false;$("logout").hidden=true;$("password").value="";
 $("login-status").textContent=message;$("data-status").textContent="";$("updated").textContent="Henter tall…";
 for(const id of ["visit","play","active_minute","company","year","five_years"])$(id).textContent="–";
 for(const k of ["today-visit","today-play","avg-min","active-days","play-ratio","peak-visit"])if($(k))$(k).textContent="–";for(const k of ["ranking-summary","ranking-rows"])$(k)?.replaceChildren();if($("ranking-status"))$("ranking-status").textContent="";$("day-rows").replaceChildren();$("activity").replaceChildren();$("chart").getContext("2d").clearRect(0,0,$("chart").width,$("chart").height);
 $("refresh").disabled=false;
}
$("login-form").addEventListener("submit",async e=>{
 e.preventDefault();const epoch=++generation,$btn=$("login-button");$btn.disabled=true;$btn.textContent="Logger inn…";$("login-status").textContent="";
 try{const password=$("password").value,email=$("email").value.trim(),remember=$("remember").checked;forgetRemember();$("password").value="";
 const next=makeSession(await api("/auth/v1/token?grant_type=password",{method:"POST",body:{email,password}}));
 if(epoch!==generation)return;
 if(!await authorized(next.token)){api("/auth/v1/logout?scope=local",{method:"POST",token:next.token}).catch(()=>{});throw Object.assign(Error("Access denied"),{status:403})}
 if(epoch!==generation)return;session=next;
 if(remember){rememberUntil=Date.now()+REMEMBER_MAX;if(!writeRemember())forgetRemember()}
 showDashboard();
 await loadStats();
 }catch(err){if(epoch===generation)hideDashboard(err.status===403?"Kontoen er ikke godkjent som administrator.":err.status===400||err.status===401?"Feil e-post eller passord.":err.status===429?"For mange forsøk. Prøv igjen senere.":"Kunne ikke logge inn. Sjekk nettforbindelsen og prøv igjen.")}
 finally{$btn.disabled=false;$btn.textContent="Logg inn"}
});
$("logout").addEventListener("click",()=>{const token=session?.token;hideDashboard("Du er logget ut.");$("remember").checked=false;if(token)api("/auth/v1/logout?scope=local",{method:"POST",token}).catch(()=>{})});
async function restoreRemember(){
 if(!readRemember())return;
 const epoch=++generation,btn=$("login-button");btn.disabled=true;btn.textContent="Gjenoppretter økt…";$("login-status").textContent="Kontrollerer lagret innlogging.";
 try{await authLock(async()=>{
   const record=readRemember();if(!record||epoch!==generation)return;
   const next=makeSession(await api("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:record.refresh}}));
   if(epoch!==generation||readRemember()?.until!==record.until)return;
   session=next;rememberUntil=record.until;
   if(!writeRemember())forgetRemember();
   if(!await authorized(next.token))throw Object.assign(Error("Access denied"),{status:403});
   if(epoch!==generation)return;
   $("remember").checked=!!rememberUntil;showDashboard();
 });if(epoch===generation&&session)await loadStats();
 }catch(err){if(epoch===generation){const invalid=[400,401,403].includes(err.status);hideDashboard(invalid?"Lagret økt er utløpt. Logg inn igjen.":"Kunne ikke gjenopprette innlogging. Prøv å laste siden på nytt eller logg inn.",invalid)}}
 finally{btn.disabled=false;btn.textContent="Logg inn"}
}
window.addEventListener("storage",e=>{
 if(e.key!==REMEMBER_KEY||!rememberUntil)return;
 const stored=readRemember();
 if(!stored||stored.until!==rememberUntil)hideDashboard("Innloggingen ble avsluttet i en annen fane.",false);
});
function aggregate(rows,range){
 const map=new Map(range.map(d=>[d,Object.fromEntries(counts.map(k=>[k,0]))]));const totals=Object.fromEntries(counts.map(k=>[k,0]));
 if(!Array.isArray(rows))throw Error("Invalid response");
 for(const r of rows){if(!map.has(r.day)||!counts.includes(r.event)||!Number.isSafeInteger(r.count)||r.count<0)continue;map.get(r.day)[r.event]+=r.count;totals[r.event]+=r.count}
 return {totals,series:range.map(d=>({day:d,...map.get(d)}))};
}
async function loadStats(){
 if(!session||busy||document.hidden)return;
 busy=true;const epoch=generation,currentDays=days,range=dates(currentDays);$("refresh").disabled=true;$("data-status").textContent="";
 try{const token=await freshSession(epoch);
 if(!await authorized(token)){if(epoch===generation)hideDashboard("Administratortilgangen er ikke lenger aktiv.");return}
 const rows=await api("/rest/v1/empire_statistics_daily?select=day,event,count&day=gte."+range[0]+"&day=lte."+range.at(-1)+"&order=day.asc,event.asc&limit=990",{token});
 if(epoch!==generation||currentDays!==days)return;
 render(aggregate(rows,range));loadRanking63(epoch,token);await loadUnique64(epoch,token,currentDays);if(epoch!==generation||currentDays!==days)return;$("updated").textContent="Oppdatert "+new Date().toLocaleTimeString("nb-NO",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Oslo"});
 }catch(err){if(epoch!==generation)return;if(err.status===401||err.status===403||err.status===400){hideDashboard("Økten er utløpt. Logg inn på nytt.");return}
 $("data-status").textContent="Kunne ikke hente nye tall. Tidligere viste tall kan være utdaterte.";$("updated").textContent="Ikke oppdatert";
 }finally{if(epoch===generation){busy=false;$("refresh").disabled=false;if(currentDays!==days)loadStats()}}
}
function render({totals,series}){
 const latest=series.at(-1),detail={"today-visit":fmt.format(latest.visit),"today-play":fmt.format(latest.play),"avg-min":totals.visit?(totals.active_minute/totals.visit).toFixed(1).replace(".",","):"–","active-days":fmt.format(series.filter(r=>r.visit||r.play).length)+" / "+series.length,"play-ratio":totals.visit?Math.round(totals.play/totals.visit*100)+" %":"–","peak-visit":fmt.format(Math.max(...series.map(r=>r.visit)))};
 for(const [k,v] of Object.entries(detail))if($(k))$(k).textContent=v;

 for(const k of ["visit","play","active_minute","company","year","five_years"])$(k).textContent=fmt.format(totals[k]);
 $("range-label").textContent=shortDate(series[0].day)+" – "+shortDate(series.at(-1).day);
 const max=Math.max(1,...activity.map(([k])=>totals[k]));const bars=document.createDocumentFragment();
 for(const [k,name] of activity){const block=document.createElement("div"),row=document.createElement("div"),label=document.createElement("span"),value=document.createElement("b"),track=document.createElement("div"),fill=document.createElement("div");
 row.className="bar-heading";label.textContent=name;value.textContent=fmt.format(totals[k]);row.append(label,value);track.className="track";track.setAttribute("aria-hidden","true");fill.style.width=(100*totals[k]/max)+"%";track.append(fill);block.append(row,track);bars.append(block)}
 $("activity").replaceChildren(bars);const body=document.createDocumentFragment();
 for(const r of [...series].reverse()){const tr=document.createElement("tr");for(const v of [shortDate(r.day),fmt.format(r.visit),fmt.format(r.play),...["active_minute","company","stock","estate","companies_tab","market_tab","bank_tab","year","five_years"].map(k=>fmt.format(r[k]))]){const td=document.createElement("td");td.textContent=v;tr.append(td)}body.append(tr)}$("day-rows").replaceChildren(body);
 $("chart-empty").hidden=series.some(r=>r.visit||r.play);chartData=series;drawChart();
}
function clearUnique64(message="Henter tall…"){
 for(const key of ["browsers","playing","returning","today"])if($("unique-"+key))$("unique-"+key).textContent="–";
 if($("unique-status"))$("unique-status").textContent=message;
}
async function loadUnique64(epoch,token,range){
 if(!$("unique-status"))return;
 try{const data=await api("/rest/v1/rpc/empire_unique64_summary",{method:"POST",body:{p_days:range},token});
 if(epoch!==generation||range!==days)return;
 for(const k of ["browsers","playing","returning","today"]){if(!Number.isSafeInteger(data?.[k])||data[k]<0)throw Error("Invalid data")}
 for(const k of ["browsers","playing","returning","today"])$("unique-"+k).textContent=fmt.format(data[k]);
 $("unique-status").textContent="Registrert etter oppgraderingen til 6.4. Historiske besøk kan ikke fordeles på nettlesere.";
 }catch(_){if(epoch===generation&&range===days)clearUnique64("Unike tall er ikke tilgjengelige ennå. Den opprinnelige statistikken fungerer fortsatt.")}
}
async function loadRanking63(epoch,token){
 const target=$("ranking-summary"),status=$("ranking-status"),body=$("ranking-rows");if(!target||!status||!body)return;
 try{const labels={easy:"Avslappet",normal:"Normal",hard:"Realistisk"},groups=await Promise.all(Object.keys(labels).map(async difficulty=>{
 const rows=await api("/rest/v1/empire_rank63?select=alias,wealth,companies,month,difficulty,updated_at&difficulty=eq."+difficulty+"&order=wealth.desc&limit=100",{token});return {difficulty,rows};
 }));
 if(epoch!==generation)return;target.replaceChildren();body.replaceChildren();
 for(const {difficulty,rows} of groups){const div=document.createElement("div"),small=document.createElement("small"),strong=document.createElement("strong");small.textContent=labels[difficulty]+" · viste konserner";strong.textContent=rows.length===100?"100+":fmt.format(rows.length);div.append(small,strong);target.append(div)}
 for(const r of groups.flatMap(g=>g.rows).sort((a,b)=>b.wealth-a.wealth).slice(0,30)){const tr=document.createElement("tr");for(const v of [r.alias,fmt.format(r.wealth),fmt.format(r.companies),fmt.format(r.month),labels[r.difficulty]]){const td=document.createElement("td");td.textContent=v;tr.append(td)}body.append(tr)}
 status.textContent="Opptil 100 per liga er hentet; de 30 største vises. Rangeringen kan inneholde manipulerte tall.";
 }catch(_){if(epoch===generation)status.textContent="Kunne ikke hente konsernrangeringen."}
}
function drawChart(){
 if(!chartData||$("dashboard").hidden)return;
 const cv=$("chart"),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 const ratio=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);const ctx=cv.getContext("2d");ctx.scale(ratio,ratio);
 const pad={l:42,r:12,t:12,b:25},cw=w-pad.l-pad.r,ch=h-pad.t-pad.b;
 const hi=Math.max(1,...chartData.flatMap(r=>[r.visit,r.play]));const step=Math.max(1,Math.ceil(hi/4)),top=step*4;
 const xx=i=>pad.l+i*cw/Math.max(1,chartData.length-1),yy=v=>pad.t+ch-v/top*ch;
 ctx.font="11px -apple-system, sans-serif";ctx.strokeStyle="#363640";ctx.fillStyle="#a8abb5";ctx.textAlign="right";ctx.textBaseline="middle";
 for(let i=0;i<=4;i++){const y=yy(i*step);ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(w-pad.r,y);ctx.stroke();ctx.fillText(fmt.format(i*step),pad.l-6,y)}
 ctx.textAlign="center";ctx.textBaseline="top";const indexes=[0,Math.floor((chartData.length-1)/2),chartData.length-1];for(const i of indexes){ctx.textAlign=i===0?"left":i===chartData.length-1?"right":"center";ctx.fillText(shortDate(chartData[i].day),xx(i),h-pad.b+8)}
 for(const [key,color] of [["visit","#e3c47e"],["play","#8dd5ba"]]){ctx.beginPath();chartData.forEach((r,i)=>i?ctx.lineTo(xx(i),yy(r[key])):ctx.moveTo(xx(i),yy(r[key])));ctx.strokeStyle=color;ctx.lineWidth=2;ctx.lineJoin="round";ctx.stroke()}
 cv.setAttribute("aria-label","Besøk og spilløkter for "+chartData.length+" dager. Daglige verdier finnes i tabellen under.");
}
$("refresh").addEventListener("click",loadStats);
document.querySelectorAll("[data-days]").forEach(b=>b.addEventListener("click",()=>{days=Number(b.dataset.days);clearUnique64();document.querySelectorAll("[data-days]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));if(!busy){$("updated").textContent="Henter tall…";loadStats()}}));
window.addEventListener("resize",drawChart);document.addEventListener("visibilitychange",()=>{if(!document.hidden&&session)loadStats()});setInterval(()=>{if(!document.hidden&&session)loadStats()},60000);
restoreRemember();
if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{});
