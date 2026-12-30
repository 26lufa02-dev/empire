(function(){
"use strict";
const VERSION="6.5", KEY="empire-v40";
const F=[
["Handel",2500,1200,650,180],["Teknologi",12000,5000,2500,350],["Eiendom",35000,8500,3500,250],["Energi",90000,22000,12000,450],["Finans",180000,45000,25000,650],["Industri",350000,85000,50000,500],["Transport",55000,14000,8000,400],["Hotell",120000,30000,17000,450],["Media",18000,6500,3200,300],["Forsikring",220000,55000,34000,600],["Helse",280000,65000,38000,700],["Telekommunikasjon",850000,180000,110000,850],["Infrastruktur",2500000,480000,290000,1000],["Luftfart",5000000,950000,650000,1500]];
const LAND=[["Norge",1,0],["Sverige",1.15,3000],["Danmark",1.22,5000],["Tyskland",1.5,15000],["USA",1.8,35000],["Storbritannia",1.65,25000],["Sveits",1.7,40000],["Japan",1.9,60000]];
const STOCK=[["Atlas Group",5,50],["Nordic Capital",4,150],["Aurelius Industries",5,500],["Vertex Systems",1,85],["Nova Energy",3,120],["Scandia Properties",2,210],["Meridian Retail",0,42],["Pacific Logistics",6,65],["Helix Software",1,180],["Crown Hotels",7,95],["Sterling Insurance",9,140],["Northstar Media",8,35],["Orion Robotics",1,260],["Evergreen Power",3,75],["Continental Bank",4,310],["Vita Healthcare",10,220],["Quantum Networks",11,450],["Global Infrastructure",12,620],["Atlantic Aviation",13,320]];
const PROPERTY=[["Studioleilighet",15000,180,40],["Bygård",85000,1100,250],["Kontorbygg",240000,3400,800],["Kjøpesenter",650000,9500,2200],["Grand Hotel",1500000,24000,6500],["Finanstårn",5000000,80000,18000],["Forretningsdistrikt",25000000,380000,90000]];
const LEADERS=[["Alexander Berg","Driftsdirektør",3500,350],["Sofia Lind","Finansdirektør",6000,600],["William Dahl","Teknologidirektør",9000,850],["Emma Holm","Markedsdirektør",2500,250],["Oliver Strand","Konsernsjef",18000,1600],["Nora Vik","Driftsdirektør",1500,150]];
const CONTRACTS=[["Nordisk leveranseavtale",2500,650,6,3000],["Internasjonal distribusjon",12000,1800,12,12000],["Industriell rammeavtale",40000,6500,12,40000],["Global samarbeidsavtale",150000,22000,18,150000],["Internasjonal infrastrukturavtale",1000000,125000,24,850000]];
const RIVALS=[["Atlas Group",50000,2,5],["Nordic Capital",150000,4,4],["Aurelius Industries",500000,7,1],["Crown International",1000000,12,7],["Silverstone Partners",18000,1,0],["Vanguard Holdings",85000,3,4],["Monarch Group",250000,4,2],["Summit Enterprises",750000,8,5],["Blackwood Capital",2500000,15,4],["Sterling Corporation",5000000,20,9],["Titan Industries",12000000,28,5],["Meridian Global",25000000,35,6],["Imperial Holdings",50000000,48,2],["Olympus Group",100000000,65,3],["Everest Capital",250000000,85,4],["Sovereign Industries",500000000,120,5],["Legacy International",1000000000,150,7],["Regal Corporation",2500000000,220,1],["Dominion Global",10000000000,400,3],["Ascendant Holdings",50000000000,750,4],["Oakwood Group",32000,2,0],["Aurora Ventures",120000,3,1],["Arctic Industries",320000,5,5],["Horizon Capital",620000,6,4],["Westbridge Holdings",1800000,10,2],["Nexus Corporation",8000000,18,1],["Granite International",18000000,25,5],["Pacific Alliance",75000000,45,6],["Fortress Global",750000000,110,9],["Elysium Holdings",5000000000,300,4]];
const CAREER=[[25000,"Gründer"],[100000,"Entreprenør"],[500000,"Forretningsbygger"],[1000000,"Millionær"],[10000000,"Konsernbygger"],[100000000,"Finansmagnat"],[1000000000,"Milliardær"],[10000000000,"Industrilegende"],[50000000000,"Imperiebygger"]];
const STRATEGIES={balanced:"Balansert",growth:"Vekst",efficiency:"Kostnadskontroll",premium:"Premium"};
const DIFFICULTY={easy:{name:"Avslappet",wear:.65,cost:.92},normal:{name:"Normal",wear:1,cost:1},hard:{name:"Realistisk",wear:1.25,cost:1.08}};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),rand=(a,b)=>a+Math.random()*(b-a),sum=(a,f)=>a.reduce((n,x)=>n+f(x),0),num=(n,d=0)=>Number.isFinite(Number(n))?Number(n):d;
const money=n=>Math.round(num(n)).toLocaleString("nb-NO")+" kr",pct=n=>num(n).toFixed(1)+" %",esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const arr=x=>Array.isArray(x)?x:[];
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function fresh(){return {version:VERSION,name:"Crown Holding",cash:10000,debt:0,month:0,nextId:1,companies:[],properties:[],leaders:[],contracts:[],reports:[],transactions:[],history:[10000],news:["Velkommen til Crown of Capital"],market:F.map(()=>1),competition:F.map(()=>1),stocks:STOCK.map(t=>({name:t[0],sector:F[t[1]][0],price:t[2],shares:0,history:[t[2]]})),rivals:RIVALS.map(t=>({name:t[0],value:t[1],companies:t[2],sector:t[3],strategy:"balanced"})),acquired:[],milestones:[],achievements:[],quarterReports:[],record:10000,inflation:.025,rate:.05,cycle:0,reputation:50,creditScore:65,difficulty:"normal",advanced:false,delegation:false,tutorial:true,guideStep:0,guideActive:true,guideDone:false,lossMonths:0,bankrupt:false,event:null,opportunity:null,lastNegotiation:-1,completed:false,bestProfit:0,decisions:0,hq:0,hqCountry:0,sound:false,playerAcquisitions:0,welcomeSeen:false,portfolio:null,offline:normalizeOffline63(null),musicLevel:.35,effectsLevel:.65}}
function newCompany(name,sector,id,capital,ownership=1,level=1){return {name,sector,id,capital,valuation:capital,ownership,level,staff:0,manager:false,country:0,marketing:0,research:0,price:100,sales:1,operations:1,personnel:1,innovation:1,morale:80,condition:100,relevance:100,loyalty:80,share:5,maintenance:false,development:false,age:0,results:[],valueHistory:[capital],listed:false,paused:false,strategy:"balanced",lossMonths:0,delegated:false,parent:null,synergy:0,brand:"",brandColor:"gold"}}
function normalize(o){
const z={...fresh(),...o};
z.cash=num(z.cash,10000);z.debt=Math.max(0,num(z.debt));z.month=Math.max(0,Math.floor(num(z.month)));z.creditScore=clamp(num(z.creditScore,65),5,100);z.inflation=clamp(num(z.inflation,.025),.005,.1);z.cycle=clamp(num(z.cycle),-.15,.15);z.rate=.025+z.inflation;
z.companies=arr(z.companies).filter(c=>c&&typeof c==="object").map((c,i)=>{
const sector=clamp(Math.floor(num(c.sector)),0,F.length-1),capital=Math.max(1,num(c.capital,F[sector][1])),x={...newCompany(c.name||"Selskap",sector,i+1,capital),...c,sector,capital};
x.id=i+1;x.brand=String(x.brand||"").slice(0,32);x.brandColor=["gold","blue","green","violet","silver","copper"].includes(x.brandColor)?x.brandColor:"gold";x.level=clamp(Math.floor(num(x.level,1)),1,100000);x.valuation=Math.max(1,num(x.valuation,capital));x.ownership=clamp(num(x.ownership,1),0,1);x.country=clamp(Math.floor(num(x.country)),0,LAND.length-1);
["condition","relevance","loyalty","morale"].forEach((k,i)=>x[k]=clamp(num(x[k],[100,100,80,80][i]),[15,12,20,30][i],100));
x.staff=Math.max(0,Math.floor(num(x.staff)));x.price=clamp(num(x.price,100),60,160);x.marketing=Math.max(0,num(x.marketing));x.research=clamp(num(x.research),0,20);x.age=Math.max(0,num(x.age));x.synergy=clamp(num(x.synergy),0,.12);x.results=arr(x.results).filter(r=>r&&Number.isFinite(r.profit)).slice(-60);x.valueHistory=arr(x.valueHistory).filter(Number.isFinite).slice(-60);x.strategy=Object.hasOwn(STRATEGIES,x.strategy)?x.strategy:"balanced";["sales","operations","personnel","innovation"].forEach(k=>x[k]=clamp(Math.floor(num(x[k],1)),1,20));return x});
const ids=new Map(arr(o.companies).filter(c=>c&&typeof c==="object").map((c,i)=>[c.id,i+1]));z.companies.forEach(c=>{c.parent=ids.get(c.parent)||null;if(c.parent===c.id)c.parent=null});
if(z.opportunity){z.opportunity={...z.opportunity,company:ids.get(z.opportunity.company)};if(!z.opportunity.company)z.opportunity=null}
z.companies=z.companies.filter(c=>c.ownership>0);z.nextId=Math.max(0,...z.companies.map(c=>c.id))+1;
z.market=F.map((_,i)=>clamp(num(o.market?.[i],1),.5,1.6));z.competition=F.map((_,i)=>clamp(num(o.competition?.[i],1),.75,2.1));
z.properties=arr(z.properties).filter(p=>p&&PROPERTY[p.type]).map(p=>({...p,type:Number(p.type),value:Math.max(1,num(p.value,PROPERTY[p.type][1])),condition:clamp(num(p.condition,100),25,100),occupancy:clamp(num(p.occupancy,.85),.25,1)}));
z.leaders=[...new Set(arr(z.leaders).map(Number).filter(i=>LEADERS[i]))];
z.contracts=arr(z.contracts).filter(c=>c&&num(c.remaining)>0).map(c=>({...c,income:Math.max(0,num(c.income)),requirement:Math.max(1,num(c.requirement,3000))}));
z.stocks=STOCK.map(t=>{const old=arr(o.stocks).find(x=>x&&x.name===t[0])||{};return {name:t[0],sector:F[t[1]][0],price:Math.max(1,num(old.price,t[2])),shares:Math.max(0,Math.floor(num(old.shares))),history:arr(old.history).filter(Number.isFinite).slice(-60)}});
z.acquired=arr(z.acquired);z.rivals=RIVALS.filter(t=>!z.acquired.includes(t[0])).map(t=>{const old=arr(o.rivals).find(r=>r&&r.name===t[0])||{};return{name:t[0],value:Math.max(1000,num(old.value,t[1])),companies:Math.max(1,num(old.companies,t[2])),strategy:old.strategy||"balanced",sector:t[3]}});
["reports","transactions","history","news","milestones","achievements","quarterReports"].forEach(k=>z[k]=arr(z[k]).filter(v=>v!=null));
z.history=z.history.filter(Number.isFinite).slice(-120);z.record=Math.max(10000,num(z.record));z.difficulty=Object.hasOwn(DIFFICULTY,z.difficulty)?z.difficulty:"normal";z.version=VERSION;z.hq=clamp(Math.floor(num(z.hq)),0,6);z.hqCountry=clamp(Math.floor(num(z.hqCountry)),0,LAND.length-1);z.sound=z.sound===true;z.playerAcquisitions=Math.max(0,Math.floor(num(z.playerAcquisitions)));
z.guideStep=clamp(Math.floor(num(o.guideStep)),0,6);
z.guideDone=o.guideDone===true;
z.guideActive=o.guideActive===true&&!z.guideDone;

if(z.event&&(!F[z.event.sector]||!(z.event.price>0)||!Number.isFinite(z.event.expires)))z.event=null;
z.welcomeSeen=o.welcomeSeen===true;z.portfolio=normalizePortfolio(o.portfolio,z);z.offline=normalizeOffline63(o.offline);z.musicLevel=clamp(num(o.musicLevel,.35),0,1);z.effectsLevel=clamp(num(o.effectsLevel,.65),0,1);
return z}
const previousSave=read(KEY)||read("empire-v39")||read("empire-v38")||read("empire-v37")||read("empire-v36")||read("empire-v35")||read("empire-v34");
let s=normalize(previousSave||fresh());
let page=s.welcomeSeen?"home":"welcome",tab="owned",marketTab="stocks",selected=null,stockSelected=null,callback=null,noticeTimer,advancing=false,graphId=0,worldRegion="all",medalFilter="all",portfolioRange="12",portfolioFilter="all",feedbackTimer;

// 6.1: voluntary daily aggregate statistics. No account, identifiers, or save data.
const STATS_CONFIG={"url":"https://dhxkxfyglzsnytzzdmqf.supabase.co","key":"sb_publishable_ksrHTZrG6JqsXy5-S1hFXg_sIs72gof"};
const STATS_PREF="empire-statistics-consent-v1";
let statsChoice=read(STATS_PREF);
if(!["yes","no"].includes(statsChoice))statsChoice=null;
const statsSent=new Set();
let statsPlaying=false,statsLastClick=null,statsActiveMs=0,statsMinutes=0;
function statsEnabled(){
 return statsChoice==="yes"&&read(STATS_PREF)==="yes"&&typeof fetch==="function"&&
 location.origin==="https://26lufa02-dev.github.io"&&location.pathname.startsWith("/empire/");
}
function statsSend(event){
 if(!statsEnabled())return;
 try{
  fetch(STATS_CONFIG.url+"/rest/v1/rpc/empire_record_stat",{
    method:"POST",headers:{"apikey":STATS_CONFIG.key,"Content-Type":"application/json"},
    body:JSON.stringify({p_event:event}),credentials:"omit",referrerPolicy:"no-referrer",keepalive:true
  }).catch(()=>{}); // Analytics failures never interrupt gameplay; no retries.
 }catch(e){}
}
function statsOnce(event){
 if(!statsEnabled()||statsSent.has(event))return;
 statsSent.add(event);statsSend(event);
}
function statsPage(){
 if(read(UNIQUE_PREF64)==="no"||read(STATS_PREF)==="no")uniqueForget64();
 if(!statsEnabled())return;
 uniquePing64(false);
 statsOnce("visit");
 const events={companies:"companies_tab",market:"market_tab",bank:"bank_tab"};
 if(events[page])statsOnce(events[page]);
}
function statsPlay(event){
 if(!statsEnabled())return;
 statsOnce("visit");statsOnce("play");uniquePing64(true);
 if(!statsPlaying){statsPlaying=true;statsLastClick=Date.now()}
 if(event)statsOnce(event);
 if(s.month>=12)statsOnce("year");
 if(s.month>=60)statsOnce("five_years");
}
function statsTouch(){
 if(!statsEnabled()||!statsPlaying||document.visibilityState==="hidden")return;
 const now=Date.now();
 if(statsLastClick!==null){
  const dt=now-statsLastClick;
  if(dt>=0&&dt<=30000)statsActiveMs+=dt;
 }
 statsLastClick=now;
 while(statsActiveMs>=60000&&statsMinutes<120){
  statsActiveMs-=60000;statsMinutes++;statsSend("active_minute");
 }
}
function statsSet(choice){
 statsChoice=choice;
 try{localStorage.setItem(STATS_PREF,JSON.stringify(choice))}catch(e){}
 if(choice!=="yes"){statsPlaying=false;statsLastClick=null;statsActiveMs=0;uniqueSet64("no",false)}
 render(true);
 notice(choice==="yes"?"Frivillig statistikk er på.":"Frivillig statistikk er av.");
}
function statsCard(settings=false){
 if(!settings&&statsChoice!==null)return uniqueCard64(false);
 const state=statsChoice==="yes"?"På":statsChoice==="no"?"Av":"Av – ikke valgt";
 return card(heading("Frivillig spillstatistikk")+p("Vil du dele enkel bruksstatistikk? Det sendes bare kategorier som åpning, gjennomført spillhandling, besøkte faner og anslåtte aktive minutter. Serveren summerer per dag. Grunnstatistikken sender ingen navn, e-post, spiller-ID eller lagringsfil. Nettjenesten kan ha vanlige tekniske nettverkslogger.")+
 (settings?row("Statistikk",state):"")+
 actions(btn("Tillat statistikk","statsyes","",true),btn("Spill uten statistikk","statsno","",true))+
 p("Helt frivillig. Spillet fungerer likt uten statistikk. Du kan endre valget i Profil når som helst."))+uniqueCard64(settings);
}


const UNIQUE_PREF64="empire-unique-consent-v1", UNIQUE_DEVICE64="empire-unique-token-v1";
const osloDay64=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Oslo",year:"numeric",month:"2-digit",day:"2-digit"});
let uniquePending64=new Set(),uniqueChain64=Promise.resolve();
function uniqueDate64(){const t=Object.fromEntries(osloDay64.formatToParts(new Date()).map(x=>[x.type,x.value]));return t.year+"-"+t.month+"-"+t.day}
function uniqueOrigin64(){return typeof fetch==="function"&&location.origin==="https://26lufa02-dev.github.io"&&location.pathname.startsWith("/empire/")}
function uniqueAllowed64(){return uniqueOrigin64()&&statsEnabled()&&read(UNIQUE_PREF64)==="yes"}
function uniqueDevice64(){const x=read(UNIQUE_DEVICE64);return x&&typeof x.token==="string"&&/^[a-f0-9]{64}$/.test(x.token)?x:null}
function uniqueStore64(x){try{localStorage.setItem(UNIQUE_DEVICE64,JSON.stringify(x));return true}catch(_){return false}}
async function uniqueApi64(name,body){const r=await fetch(STATS_CONFIG.url+"/rest/v1/rpc/empire_unique64_"+name,{method:"POST",headers:{apikey:STATS_CONFIG.key,"Content-Type":"application/json"},body:JSON.stringify(body),credentials:"omit",referrerPolicy:"no-referrer",keepalive:true});return r.ok&&await r.json()===true}
function uniqueQueue64(key,fn){if(uniquePending64.has(key))return;uniquePending64.add(key);uniqueChain64=uniqueChain64.then(fn).catch(()=>{}).finally(()=>uniquePending64.delete(key))}
function uniquePing64(play){
 if(!uniqueAllowed64())return;
 let x=uniqueDevice64();if(!x){try{const bytes=crypto.getRandomValues(new Uint8Array(32));x={token:Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join(""),visit:"",play:""};if(!uniqueStore64(x))return}catch(_){return}}
 const day=uniqueDate64(),token=x.token,field=play?"play":"visit";if(x[field]===day)return;
 uniqueQueue64(token+day+field,async()=>{if(!uniqueAllowed64()||uniqueDevice64()?.token!==token)return;
 if(await uniqueApi64("record",{p_token:token,p_play:play})){const current=uniqueDevice64();if(current?.token!==token)return;
 current.visit=day;if(play)current.play=day;uniqueStore64(current)}
 });
}
function uniqueForget64(){
 const x=uniqueDevice64();if(!x||!uniqueOrigin64()||read(UNIQUE_PREF64)==="yes"&&read(STATS_PREF)==="yes")return;
 uniqueQueue64(x.token+"forget",async()=>{if(uniqueAllowed64())return;if(await uniqueApi64("forget",{p_token:x.token})&&uniqueDevice64()?.token===x.token){
 // Retain no token after confirmed deletion; if consent changed meanwhile, issue a new one.
 try{localStorage.removeItem(UNIQUE_DEVICE64)}catch(_){}if(uniqueAllowed64())uniquePing64(false);
 }});
}
function uniqueSet64(choice,show=true){
 if(choice==="yes"&&!statsEnabled())return;
 try{localStorage.setItem(UNIQUE_PREF64,JSON.stringify(choice))}catch(_){return}
 if(choice==="yes")uniquePing64(false);else uniqueForget64();
 if(show){render(true);notice(choice==="yes"?"Måling av unike nettlesere er på.":"Måling av unike nettlesere er av. Eventuelle nettleserdata fjernes ved neste vellykkede nettforespørsel.")}
}
function uniqueCard64(settings){
 if(statsChoice!=="yes")return "";const choice=read(UNIQUE_PREF64);if(!settings&&(choice==="yes"||choice==="no"))return "";
 return card(heading("Frivillig måling av unike nettlesere")+p("Separat valg: Tell denne nettleseren én gang per periode og mål tilbakevendende bruk. En tilfeldig nøkkel opprettes lokalt; serveren lagrer en hash og dato for besøk/spill i opptil 90 dager. Ingen navn, e-post, posisjon eller kobling til konsernrangering. Samme person på flere enheter telles flere ganger.")+
 (settings?row("Unike nettlesere",choice==="yes"?"På":"Av"):"")+actions(btn("Tillat måling","uniqueYes64","",true,choice==="yes"),btn("Nei takk / slå av","uniqueNo64","",true,choice==="no"))+p("Valgfritt, og kan slås av i Profil. Ved avslag slettes opplysninger knyttet til nøkkelen når nettet er tilgjengelig."));
}

function save(){if(!document.hidden)offlineTouch63();recordPortfolio();try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch(e){notice("Kunne ikke lagre spillet. Eksporter en sikkerhetskopi.");return false}}
function date(){return new Date(2027,s.month,1).toLocaleDateString("nb-NO",{month:"long",year:"numeric"})}
function news(t){s.news.unshift(t);s.news=s.news.slice(0,40)}
function log(label,amount){s.transactions.unshift({date:date(),label,amount});s.transactions=s.transactions.slice(0,100)}
function spend(n,label){if(!Number.isFinite(n)||n<0||s.cash<n){notice("Ikke nok tilgjengelige penger.");return false} s.cash-=n;log(label,-n);return true}
function bonus(role,world=s){return world.leaders.filter(i=>LEADERS[i][1]===role).length*.045}
function delegated(c){return c.delegated||s.delegation}
function calc(c,world=s){
const f=F[c.sector],level=c.level,quality=c.relevance/100,equipment=c.condition/100,auto=c.delegated||world.delegation,inflation=Math.pow(1+world.inflation,Math.min(world.month,120)/12);
const competitors=sum(world.companies.filter(x=>x.id!==c.id&&x.sector===c.sector&&x.country===c.country&&!x.paused),x=>Math.sqrt(x.level));
const capacity=Math.pow(level,.92)*(1+c.staff*.09)*(.45+.55*equipment)*(1+(c.operations-1)*.045)*(.85+c.morale*.0015);
let demand=world.market[c.sector]*LAND[c.country][1]*Math.pow(level,.87)*(.35+.65*quality)*(.65+c.loyalty*.0035)*(1+Math.min(.65,c.marketing/f[2]*.30))*(1+Math.min(.45,c.research*.025))*(1+(c.sales-1)*.035)*Math.pow(c.price/100,-1.25)/world.competition[c.sector]/(1+competitors*.055);
if(c.strategy==="growth")demand*=1.20;if(c.strategy==="premium")demand*=.91+quality*.15;
let revenue=f[2]*Math.min(capacity,demand)*c.price/100*inflation*(1+bonus("Markedsdirektør",world)+(c.manager?.055:0)+bonus("Konsernsjef",world)*.5);
if(c.strategy==="premium")revenue*=.95+quality*.20;
let cost=f[3]*Math.pow(level,.78)*inflation*DIFFICULTY[world.difficulty].cost*(1-Math.min(.32,bonus("Driftsdirektør",world)+(c.operations-1)*.018+c.synergy));
if(c.strategy==="efficiency")cost*=.88;if(c.strategy==="premium")cost*=1.045;
const wages=(c.staff*f[4]+(c.manager?f[4]*1.4:0))*inflation*(1-Math.min(.15,(c.personnel-1)*.008)),maintenance=(auto||c.maintenance)?f[1]*Math.pow(level,.8)*.006:0,development=(auto||c.development)?f[2]*Math.pow(level,.8)*.055:0,management=auto?f[2]*Math.pow(level,.7)*.025:0,marketing=c.marketing+(c.strategy==="growth"?f[2]*level*.06:0),research=c.research*f[2]*.012,overhead=f[2]*.009*(c.sales+c.operations+c.personnel+c.innovation-4);
if(c.paused)return {revenue:0,cost:cost*.2,wages:wages*.2,maintenance:0,development:0,management:0,marketing:0,research:0,overhead:0,profit:-(cost+wages)*.2,margin:0,capacity:0,demand:0};
const profit=revenue-cost-wages-maintenance-development-management-marketing-research-overhead;
return {revenue,cost,wages,maintenance,development,management,marketing,research,overhead,profit,capacity,demand,margin:revenue?profit/revenue*100:0}}
const companyAssets=()=>sum(s.companies,c=>c.valuation*c.ownership),stockAssets=(world=s)=>sum(world.stocks,t=>t.price*t.shares),propertyAssets=()=>sum(s.properties,p=>p.value),assets=()=>companyAssets()+stockAssets()+propertyAssets(),wealth=()=>s.cash+assets()-s.debt,revenue=()=>sum(s.companies,c=>calc(c).revenue*c.ownership),health=c=>(c.condition+c.relevance+c.loyalty)/3;
function rating(){const n=s.creditScore;return n>=90?"AAA":n>=80?"AA":n>=70?"A":n>=60?"BBB":n>=45?"BB":n>=30?"B":"CCC"}
function interest(world=s){return Math.max(.025,world.rate+(100-world.creditScore)*.0012-bonus("Finansdirektør",world)*.15)}
function accounts(world=s){
const r={revenue:0,cost:0,wages:0,maintenance:0,development:0,management:0,marketing:0,research:0,overhead:0,rent:0,propertyCosts:0,contracts:0,leaders:0,interest:0,dividends:0,headquarters:0,overdraft:0,tax:0};
world.companies.forEach(c=>{const a=calc(c,world);Object.keys(a).forEach(k=>{if(k in r)r[k]+=a[k]*c.ownership})});
world.properties.forEach(p=>{const f=PROPERTY[p.type];r.rent+=f[2]*p.occupancy*p.condition/100;r.propertyCosts+=f[3]+(p.maintenance?p.value*.0015:0)});
let available=r.revenue;world.contracts.forEach(c=>{r.contracts+=c.income*clamp(available/c.requirement,0,1);available=Math.max(0,available-c.requirement)});
r.leaders=sum(world.leaders,i=>LEADERS[i][3]);r.interest=world.debt*interest(world)/12;r.overdraft=Math.max(0,-world.cash)*.012;r.headquarters=Math.max(0,world.companies.length-3)*100+Math.max(0,sum(world.companies,c=>c.valuation*c.ownership)+stockAssets(world)+sum(world.properties,p=>p.value)-1000000)*.00008;
if((world.month+1)%3===0)r.dividends=stockAssets(world)*clamp(.003+world.cycle*.015,.0005,.006);
r.income=r.revenue+r.rent+r.contracts+r.dividends;r.expenses=r.cost+r.wages+r.maintenance+r.development+r.management+r.marketing+r.research+r.overhead+r.propertyCosts+r.leaders+r.interest+r.headquarters+r.overdraft;r.before=r.income-r.expenses;r.tax=Math.max(0,r.before)*.22;r.net=r.before-r.tax;return r}
function credit(){return Math.max(0,Math.floor((Math.min(assets()*(.12+s.creditScore*.0035),Math.max(0,accounts().net)*24+3000)-s.debt)/1000)*1000)}
function ranks(){return [...s.rivals.map(r=>({...r,own:false})),{name:s.name,value:wealth(),companies:s.companies.length,own:true}].sort((a,b)=>b.value-a.value)}
const rank=()=>ranks().findIndex(r=>r.own)+1;
function cycleName(){return s.cycle<-.07?"Resesjon":s.cycle<-.025?"Svak økonomi":s.cycle>.06?"Høykonjunktur":s.cycle>.025?"Vekst":"Stabil økonomi"}
function title(){return CAREER.filter(m=>s.record>=m[0]).slice(-1)[0]?.[1]||"Nybegynner"}
function achievements(){
const cs=s.companies, sectors=new Set(cs.map(c=>c.sector)).size,countries=new Set(cs.map(c=>c.country)).size, staff=sum(cs,c=>c.staff),lev=Math.max(0,...cs.map(c=>c.level)),r=accounts(),w=wealth(), list=[];
const is=(id,name,ok,desc,cat="Drift")=>list.push([id,name,!!ok,desc,cat]);
const series=(prefix,values,actual,cat)=>values.forEach(([v,n,d])=>is(prefix+v,n,actual>=v,d,cat));
is("first","Første virksomhet",cs.length>0,"Etabler eller overta ett selskap.");
is("profit","Lønnsom drift",s.reports.some(r=>r.net>0),"Avslutt en måned med overskudd.");
is("diverse","Diversifisert",sectors>=3,"Driv i minst tre bransjer.");
is("global","Internasjonal",countries>=3,"Vær etablert i tre land.","Verden");
is("million","Millionæren",w>=1e6,"Nå én million i nettoformue.","Kapital");
is("debtfree","Gjeldfri millionær",w>=1e6&&s.debt===0,"Ha én million i nettoformue uten gjeld.","Kapital");
is("listed","Børsdebut",cs.some(c=>c.listed),"Børsnoter en virksomhet.","Eierskap");
is("property","Eiendomsmagnat",s.properties.length>=3,"Eie tre eiendommer.","Kapital");
is("leaders","Ledergruppen",s.leaders.length>=3,"Ansett tre konsernledere.");
is("decade","Ti år i næringslivet",s.month>=120,"Fullfør 120 spillmåneder.","Karriere");
is("billion","Milliardæren",w>=1e9,"Nå én milliard i nettoformue.","Kapital");
is("empire","Imperiet",s.completed,"Oppnå alle hovedmålene.","Karriere");
series("record",[[25000,"Gründerspiren","25 000 kr i formuesrekord."],[100000,"Kapitalbyggeren","100 000 kr i formuesrekord."],[500000,"Halvmillionen","500 000 kr i formuesrekord."],[1e7,"Konsernkapital","10 millioner i formuesrekord."],[1e8,"Formuesmester","100 millioner i formuesrekord."],[1e10,"Industrilegenden","10 milliarder i formuesrekord."],[5e10,"Imperieformue","50 milliarder i formuesrekord."]],s.record,"Kapital");
series("firm",[[2,"Flerbedrift","Eie to selskaper."],[5,"Konsern i vekst","Eie fem selskaper."],[10,"Storkonsern","Eie ti selskaper."],[15,"Næringsimperium","Eie femten selskaper."],[25,"Konglomerat","Eie 25 selskaper."]],cs.length,"Eierskap");
series("sector",[[2,"Nye horisonter","Drive i to bransjer."],[5,"Bred portefølje","Drive i fem bransjer."],[10,"Tverrindustriell","Drive i ti bransjer."],[14,"Alle bransjer","Drive i alle 14 bransjer."]],sectors,"Eierskap");
series("staff",[[1,"Første medarbeider","Ansett én medarbeider."],[5,"Teamleder","Ha fem medarbeidere."],[20,"Arbeidsgiver","Ha 20 medarbeidere."],[100,"Stor arbeidsplass","Ha 100 medarbeidere."]],staff,"Drift");
series("level",[[2,"Kapasitetsløft","Ett selskap på nivå 2."],[5,"Vekstmaskin","Ett selskap på nivå 5."],[10,"Storskala","Ett selskap på nivå 10."],[25,"Stormakt","Ett selskap på nivå 25."]],lev,"Drift");
series("best",[[1000,"Fire sifre","Beste månedsoverskudd på 1 000 kr."],[10000,"Resultatbygger","Beste månedsoverskudd på 10 000 kr."],[100000,"Resultatsterk","Beste månedsoverskudd på 100 000 kr."],[1000000,"Millionmåned","Beste månedsoverskudd på 1 million."],[10000000,"Resultatgigant","Beste månedsoverskudd på 10 millioner."]],s.bestProfit,"Drift");
series("country",[[2,"Over grensen","Drive i to land."],[4,"Verdensvant","Drive i fire land."],[6,"Verdenskonsern","Drive i seks land."],[8,"Global tilstedeværelse","Drive i alle åtte land."]],countries,"Verden");
series("property",[[1,"Første eiendom","Eie én eiendom."],[5,"Eiendomsportefølje","Eie fem eiendommer."],[10,"Byutvikler","Eie ti eiendommer."]],s.properties.length,"Kapital");
series("acq",[[1,"Første konsernoppkjøp","Overta en konkurrent i 5.0."],[3,"Oppkjøpsbygger","Overta tre konkurrenter i 5.0."],[5,"Konsolidereren","Overta fem konkurrenter i 5.0."]],s.playerAcquisitions,"Eierskap");
is("brand","Eget merke",cs.some(c=>c.brand),"Tilpass merkevaren til et selskap.","Karriere");
is("subsidiary","Holdingstruktur",cs.some(c=>c.parent),"Organiser et datterselskap.","Eierskap");
is("synergy","Sterkere sammen",cs.some(c=>c.synergy>0),"Gjennomfør en fusjon.","Eierskap");
is("agreement","Avtalemester",s.contracts.length>0,"Ha en aktiv kontrakt.");
is("maintained","Godt vedlikehold",cs.some(c=>c.age>=6&&c.condition>=95&&c.relevance>=95),"Hold et selskap i god stand etter seks måneder.");
is("research5","Innovatør",cs.some(c=>c.research>=5),"Nå forskningsnivå fem.");
is("board","Kredittverdig",s.creditScore>=90,"Oppnå kredittrating AAA.","Kapital");
is("rank10","Blant de ti beste",rank()<=10,"Kom blant de ti beste i rangeringen.","Karriere");
is("rank3","På pallen",rank()<=3,"Kom blant de tre beste.","Karriere");
is("rank1","Verdensleder",rank()===1,"Bli størst i den fiktive rangeringen.","Karriere");
is("sixleaders","Komplett ledergruppe",s.leaders.length===LEADERS.length,"Ansett alle seks konsernledere.");
is("quarter","Kvartalsoversikt",s.quarterReports.length>0,"Fullfør første kvartal.","Karriere");
is("hq","Nytt hovedkontor",s.hq>0,"Velg et opplåst hovedkontor.","Karriere");
return list;
}
function progress(){s.record=Math.max(s.record,wealth());CAREER.forEach(([v,n])=>{if(s.record>=v&&!s.milestones.includes(n)){s.milestones.push(n);news("Ny karrieretittel: "+n)}});if(wealth()>=50000000000&&rank()===1&&s.companies.length>=15&&s.debt<assets()*.25&&accounts().net>0)s.completed=true;const unlocked=[];achievements().forEach(([id,n,ok])=>{if(ok&&!s.achievements.includes(id)){s.achievements.push(id);news("Prestasjon oppnådd: "+n);unlocked.push(n)}});return unlocked}
function advice(){const r=accounts();if(s.bankrupt)return ["Gjenopprett konsernet","Selg eiendeler eller betal ned gjeld.","goto","bank"];if(!s.companies.length)return ["Start ditt første selskap","Handel krever lite startkapital.","shortcut","new"];if(s.cash<r.expenses)return ["Beskytt kontantreserven","Vent med større investeringer.","goto","bank"];const c=s.companies.filter(c=>!c.paused).find(c=>calc(c).profit<0||health(c)<65);if(c)return ["Følg opp "+c.name,"Sammenlign strategier eller forbedre driften.","open",c.id];if(s.debt>assets()*.5)return ["Reduser gjelden","Lavere gjeld reduserer rentekostnadene.","goto","bank"];return ["Konsernet er i god drift","Vurder nye investeringer eller videre vekst.","shortcut","owned"]}
function advanceCompany(c,a){
const d=DIFFICULTY[s.difficulty],auto=delegated(c);c.age++;c.results.push({date:date(),profit:a.profit,revenue:a.revenue});c.results=c.results.slice(-60);c.lossMonths=a.profit<0?num(c.lossMonths)+1:0;
c.condition=clamp(c.condition-(c.paused?.4:2.8*d.wear)+((auto||c.maintenance)&&!c.paused?3.8:0),15,100);c.relevance=clamp(c.relevance-([1,11,13].includes(c.sector)?3.6:2.2)*d.wear+((auto||c.development)&&!c.paused?4.8:0)+(c.innovation-1)*.13+bonus("Teknologidirektør")*5,12,100);
c.loyalty=clamp(c.loyalty+(c.relevance-75)*.035+(c.condition-75)*.025-Math.max(0,c.price-115)*.04+(c.marketing>0?.25:0),20,100);c.morale=clamp(c.morale+rand(-1,1)+(c.personnel-1)*.15-(c.lossMonths>2?1.2:0),30,100);
const recent=c.results.slice(-12),avg=sum(recent,r=>r.profit)/Math.max(1,recent.length),target=Math.max(c.capital*.06,c.capital*.55*c.condition/100+Math.max(0,avg)*14),maturity=Math.min(1,c.age/12),desired=c.capital*(1-maturity)+target*maturity;
c.valuation=Math.max(1,c.valuation+clamp((desired-c.valuation)*.12,-c.valuation*.09,c.valuation*.025));c.valueHistory.push(c.valuation);c.valueHistory=c.valueHistory.slice(-60)}
function advance(show=true){
if(advancing||s.bankrupt)return;advancing=true;
try{const old=wealth(),r=accounts(),results=s.companies.map(c=>calc(c));s.companies.forEach((c,i)=>advanceCompany(c,results[i]));ensurePortfolio().dividends+=r.dividends;s.cash+=r.net;s.reports.unshift({...r,date:date()});s.reports=s.reports.slice(0,120);s.month++;
s.cycle=clamp(s.cycle*.88+rand(-.025,.025),-.15,.15);s.market=s.market.map(v=>clamp(v*.82+.18+s.cycle*.4+rand(-.075,.075),.5,1.6));
s.competition=s.competition.map((v,i)=>{const pressure=Math.min(.38,sum(s.rivals.filter(r=>r.sector===i),r=>Math.log10(Math.max(1,r.value))*.012)),presence=Math.min(.25,sum(s.companies.filter(c=>c.sector===i&&!c.paused),c=>Math.sqrt(c.level))*.018),target=.88+pressure+presence;return clamp(v*.91+target*.09+rand(-.018,.018),.75,2.1)});
s.inflation=clamp(s.inflation*.97+.025*.03+rand(-.0015,.0015),.005,.1);s.rate=.025+s.inflation;
s.stocks.forEach(t=>{const i=F.findIndex(f=>f[0]===t.sector),market=s.market[i]||1;t.price=Math.max(1,t.price*(1+.001+s.cycle*.18+(market-1)*.018+rand(-.055,.055)));t.history.push(t.price);t.history=t.history.slice(-60)});
s.properties.forEach(p=>{p.condition=clamp(p.condition-1.5+(p.maintenance?2.2:0),25,100);p.occupancy=clamp(p.occupancy+(.88-p.occupancy)*.07+rand(-.025,.025)-(p.condition<65?.025:0),.25,1);p.value*=Math.max(.9,1+s.cycle*.08+rand(-.008,.009)-(1-p.condition/100)*.006)});
s.rivals.forEach(r=>{const market=s.market[r.sector],strong=market>1.1;r.strategy=strong?"growth":market<.85?"efficiency":"balanced";r.value=Math.max(1000,r.value*(1+.003+s.cycle*.15+(market-1)*.025+rand(-.02,.022)));if(strong&&Math.random()<.045)r.companies++;if(market<.75&&r.companies>1&&Math.random()<.04)r.companies--});
if(s.month%12===0&&s.rivals.length>15&&Math.random()<.35){const buyer=s.rivals[Math.floor(rand(0,s.rivals.length))],targets=s.rivals.filter(r=>r!==buyer&&r.value<buyer.value*.08);if(targets.length){const target=targets[Math.floor(rand(0,targets.length))];buyer.value+=target.value*.8;buyer.companies+=target.companies;s.acquired.push(target.name);s.rivals=s.rivals.filter(r=>r!==target);news(buyer.name+" kjøper "+target.name+".")}}
s.contracts.forEach(c=>c.remaining--);s.contracts=s.contracts.filter(c=>c.remaining>0);
const liquidity=s.cash/Math.max(1000,r.expenses);s.creditScore=clamp(s.creditScore+(r.net>0?.5:-1.3)+(liquidity>3?.3:liquidity<1?-1:0)-(s.debt>assets()*.7?1:0),5,100);s.reputation=clamp(s.reputation+(r.net>0?.2:-.5),0,100);
if(s.month%4===0){const i=Math.floor(rand(0,F.length)),good=Math.random()>.5;s.market[i]=clamp(s.market[i]*(good?1.18:.78),.5,1.6);news(F[i][0]+": "+(good?"Sterkere etterspørsel":"Svakere etterspørsel"))}
if(s.event&&s.month>=s.event.expires)s.event=null;if(s.month%3===0&&!s.event){const i=Math.floor(rand(0,F.length));s.event={sector:i,price:F[i][1]*.85,expires:s.month+3}}
if(s.opportunity&&s.month>=s.opportunity.expires)s.opportunity=null;if(s.month%5===0&&s.companies.length&&!s.opportunity){const c=s.companies[Math.floor(rand(0,s.companies.length))];s.opportunity={company:c.id,cost:F[c.sector][1]*.08,expires:s.month+2}}
s.lossMonths=s.cash<0?s.lossMonths+1:0;if(s.lossMonths>=3){s.bankrupt=true;news("Betalingsstans. Konsernet må restruktureres.")}
s.bestProfit=Math.max(num(s.bestProfit),r.net);if(s.month%3===0&&s.reports.length>=3){const reports=s.reports.slice(0,3);s.quarterReports.unshift({date:r.date,net:sum(reports,r=>r.net),income:sum(reports,r=>r.income),wealth:wealth(),rank:rank()});s.quarterReports=s.quarterReports.slice(0,40)}
const unlocked=progress();s.history.push(wealth());s.history=s.history.slice(-120);const saved=save();statsPlay();render(true);const a=advice();
if(show)modal("Månedsrapport",card('<small>'+esc(r.date)+'</small><div class="big '+(r.net>=0?"positive":"negative")+'">'+(r.net>=0?"+":"")+money(r.net)+'</div>'+monthFlow6(r)+row("Formuesendring",money(wealth()-old)))+'<h3>'+esc(a[0])+'</h3><p>'+esc(a[1])+'</p><details><summary>Fullstendig regnskap</summary>'+ledger(r)+'</details>'+unlockPanel(unlocked));
if(show&&saved){feedback6("✓ Måned avsluttet","success");soundEffect63("next")}
return {r,unlocked};
}finally{advancing=false}}
const ICONS={home:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',companies:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M8 12h2m4 0h2M8 16h2m4 0h2"/>',market:'<path d="M3 18l6-6 4 4 8-10M15 6h6v6"/>',bank:'<path d="M3 9l9-6 9 6H3zm2 3v6m5-6v6m4-6v6m5-6v6M3 21h18"/>',profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0116 0v2"/>',estate:'<path d="M3 10l9-7 9 7M5 9v12h14V9M10 21v-7h4v7"/>',rivals:'<path d="M4 8l4 4 4-8 4 8 4-4-2 12H6z"/>',contracts:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[k]||ICONS.companies)+'</svg>';
const $=id=>document.getElementById("emp-"+id);
const btn=(t,a,id="",secondary=false,disabled=false)=>'<button type="button" data-a="'+esc(a)+'" data-id="'+esc(id)+'" class="'+(secondary?"secondary":"")+'" '+(disabled?"disabled":"")+'>'+t+'</button>';
const card=(v,hero=false)=>'<div class="card '+(hero?"hero":"")+'">'+v+'</div>',row=(a,b)=>'<div class="row line"><span>'+a+'</span><b>'+b+'</b></div>',stat=(a,b)=>'<div class="metric"><small>'+a+'</small><b>'+b+'</b></div>',metric=(a,b)=>stat(a,'<span class="'+(b<0?"negative":"")+'">'+money(b)+'</span>'),grid=(...a)=>'<div class="grid">'+a.join("")+'</div>',actions=(...a)=>'<div class="actions">'+a.join("")+'</div>';
const heading=t=>'<h3>'+t+'</h3>',p=t=>'<p>'+t+'</p>',eyebrow=t=>'<div class="eyebrow">'+t+'</div>';
function bar(label,v){return row(label,pct(v))+'<div class="progress"><i style="width:'+clamp(v,0,100)+'%;background:'+(v<40?"#e78686":v<70?"#d8b477":"#7bc99e")+'"></i></div>'}
function tabs(items,active,a){return '<div class="tabs">'+items.map(([id,t])=>'<button data-a="'+a+'" data-id="'+id+'" class="'+(active===id?"on":"")+'" aria-pressed="'+(active===id)+'">'+t+'</button>').join("")+'</div>'}
function graph(h){h=(h||[]).filter(Number.isFinite);if(!h.length)h=[0];if(h.length===1)h=[h[0],h[0]];const min=Math.min(...h),max=Math.max(...h),points=h.map((v,i)=>[10+i*300/(h.length-1),95-(max===min?.5:(v-min)/(max-min))*80]);let d="M"+points[0].join(" ");for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],m=(a[0]+b[0])/2;d+=" C"+m+" "+a[1]+" "+m+" "+b[1]+" "+b[0]+" "+b[1]}const id="gold"+(++graphId),last=points[points.length-1];return '<svg class="chart" viewBox="0 0 320 110" role="img" aria-label="Historisk utvikling"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e5c47a" stop-opacity=".27"/><stop offset="100%" stop-color="#e5c47a" stop-opacity="0"/></linearGradient></defs><path d="M10 25H310 M10 60H310 M10 95H310" stroke="#ffffff12" stroke-dasharray="3 5"/><path d="'+d+' L310 105 L10 105 Z" fill="url(#'+id+')"/><path d="'+d+'" fill="none" stroke="#e5c47a" stroke-width="2.2" stroke-linecap="round"/><circle cx="'+last[0]+'" cy="'+last[1]+'" r="3.5" fill="#171819" stroke="#f0d99c" stroke-width="2"/></svg>'}
function notice(t){const el=$("notice");if(!el)return;if(/^(Ikke nok|Kunne ikke|Ugyldig|Spillfeil|Du har ikke|Ikke oppdatert)/i.test(t)){feedback6("! "+t,"error");soundEffect63("error")}el.textContent=t;el.style.display="block";clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.style.display="none",3500)}
function modal(t,body,cb=null){callback=cb;$("modal").innerHTML='<h2>'+esc(t)+'</h2>'+body+actions(btn("Lukk","close","",true),cb?btn("Bekreft","confirm"):"");$("overlay").style.display="flex";$("modal").scrollTop=0}
function close(){$("overlay").style.display="none";callback=null}
function ask(t,label,value,cb,type="number"){modal(t,'<label>'+esc(label)+'<input id="emp-entry" type="'+type+'" value="'+esc(value)+'"></label>',cb)}
function ledger(r){return [["Omsetning","revenue"],["Leieinntekter","rent"],["Kontrakter","contracts"],["Utbytte","dividends"],["Driftskostnader","cost"],["Lønn","wages"],["Vedlikehold","maintenance"],["Produktutvikling","development"],["Delegert ledelse","management"],["Markedsføring","marketing"],["Forskning","research"],["Administrasjon","overhead"],["Eiendomskostnader","propertyCosts"],["Konsernledelse","leaders"],["Hovedkontor","headquarters"],["Renter","interest"],["Overtrekkskostnad","overdraft"],["Skatt","tax"],["Nettoresultat","net"]].map(([t,k])=>row(t,money(r[k]))).join("")}

/* 4.1: optional walkthrough and decision previews; no paid action during a preview. */
const GUIDE=[
{title:"Velkommen til Crown of Capital",icon:"home",target:"home",link:"Se oversikten",body:"Du starter med 10 000 kr i spillpenger. Målet er å bygge et lønnsomt konsern, ikke bare å samle kontanter.",tips:[["Kontanter","Penger du kan bruke nå."],["Nettoformue","Kontanter + eiendeler − gjeld."],["Månedsresultat","Forventet inntekt etter kostnader og skatt."]]},
{title:"Start ditt første selskap",icon:"companies",target:"new",link:"Se etableringsmulighetene",body:"Under Konsern → Etabler kan du sammenligne bransjer. Handel koster 2 500 kr og er et mulig startpunkt. Bruk Analyse før du velger; ingen virksomhet kjøpes automatisk.",tips:[["Investering","Engangsutgift ved etablering."],["Driftsresultat","Omsetning minus alle selskapets løpende kostnader, før konsernskatt."]]},
{title:"Slik driver du et selskap",icon:"companies",target:"detail",link:"Utforsk selskapsstyring",body:"Åpne Administrer på et selskap. Velg et tiltak direkte i selskapsoversikten. Flere valg finnes under avansert styring.",tips:[["Ansatte","Øker kapasiteten, men gir lønnskostnader. Kapasitet hjelper bare når det er etterspørsel."],["Vedlikehold og utvikling","Holder utstyr og produkter i god stand, mot månedlige utgifter."],["Strategi","Vekst, premium og kostnadskontroll påvirker både inntekter og kostnader."]]},
{title:"Vekst, land og fusjon",icon:"market",target:"detail",link:"Se vekst og eierskap",body:"Bruk investeringsanalysene før du tar store beslutninger. Se både forskjellen i forventet resultat og hva du må betale.",tips:[["Nytt marked","Flytter hele virksomheten. Høyere etterspørsel kan hjelpe, men det koster og lojaliteten svekkes."],["Fusjon","Slår sammen to heleide, unoterte selskaper i samme bransje og land. Størrelse og konkurranse endres."],["Utvidelse","Øker kapasitet, men også driftskostnader."]]},
{title:"Neste måned og regnskap",icon:"bank",target:"home",link:"Se månedsoversikten",body:"Neste måned avslutter perioden. Resultatet overføres til kontantene, og økonomien, konkurrentene og selskapenes tilstand utvikler seg.",tips:[["Resultat","Positivt resultat gir mer kontanter. Underskudd trekker penger."],["Kontantreserve","Tre måneder på rad med negativ kontantbeholdning gir betalingsstans."],["Markedet","Nye markedsforhold kan gjøre neste periodes estimat annerledes."]]},
{title:"Marked, bank og konsern",icon:"market",target:"bank",link:"Utforsk konsernbanken",body:"Bank viser gjeld, renter og komplett regnskap. Marked viser eiendom, fiktive aksjer og datastyrte konkurrenter. Under Konsern finner du ledere, avtaler og selskapsstruktur.",tips:[["Gjeld","Lån gir kontanter, men øker ikke nettoformuen når lånet tas opp; rentene koster hver måned."],["Avtaler","Krever omsetning og gir inntekt i et bestemt antall måneder."],["Rangering","Du konkurrerer mot fiktive konkurrenter, ikke andre spillere."]]},
{title:"Klar til å bygge imperiet",icon:"profile",target:"profile",link:"Se profil og spillguide",body:"Spillet lagres automatisk på denne enheten. På Profil kan du eksportere en sikkerhetskopi, se prestasjoner og åpne denne omvisningen på nytt.",tips:[["Før du bekrefter","Sjekk engangskostnad, månedsresultat og kontanter etter valget."],["Hjelp","Spillhåndboken forklarer de viktigste mekanikkene. Du kan bruke den når som helst."]]}
];
const HELP=[
["Økonomi og regnskap","Nettoformue er kontanter + verdien av selskaper, aksjer og eiendom − gjeld. Omsetning er salgsinntekt før kostnader. Konsernet betaler 22 % skatt på positivt samlet resultat. Positiv formue betyr ikke nødvendigvis at du har nok kontanter."],
["Ansatte og direktør","Hver ansatt koster 500 kr å rekruttere og tilfører 9 prosentpoeng til kapasitetens bemanningsfaktor. Lønn avhenger av bransje, inflasjon og personalavdeling. Direktøren gir 5,5 prosentpoeng ekstra til omsetningsfaktoren og koster 1,4 ganger en ansatts grunnlønn."],
["Land og konkurranse","Land har ulike etterspørselsfaktorer fra 1,00 til 1,90. Et bytte flytter selskapet, koster etableringsbeløpet i landet og reduserer normalt kundelojaliteten med 15 prosentpoeng, med en nedre grense på 40 %. Egne selskaper i samme bransje og land reduserer hverandres etterspørsel."],
["Fusjon og eierskap","To heleide unoterte selskaper i samme bransje og land kan fusjoneres for 2,5 % av samlet selskapsverdi. Kapital, verdi, kapasitet og ansatte slås sammen; selskapet du startet fra beholdes, med synergier opptil 12 %. Salg av selskaper og eierandeler gir 93 % av verdien; kjøp av andeler koster 107 %. Børsnotering krever 12 måneder, minst 100 000 kr i verdi og minst 70 % eierskap."],
["Drift, kvalitet og delegering","På normal vanskelighetsgrad faller utstyr normalt 2,8 prosentpoeng per måned; vedlikehold tilfører 3,8. Produktrelevans faller 2,2 eller 3,6 avhengig av bransje; utvikling tilfører 4,8. Delegering aktiverer begge og legger til administrasjonskostnad. Arbeidsmiljø og lojalitet påvirker drift og etterspørsel."],
["Avdelinger","Salg styrker etterspørselen; drift øker kapasiteten og reduserer driftskostnadene; personal reduserer lønnskostnader og styrker arbeidsmiljøet; innovasjon bremser reduksjon i produktrelevans. Alle avdelinger har engangs- og løpende kostnader."],
["Pris, markedsføring og forskning","Pris 100 % er bransjens grunnpris. Høyere pris gir mer per salg, men lavere etterspørsel. Markedsføring øker etterspørselen og kan styrke lojalitet, men koster hver måned. Forskning hever produktrelevans og etterspørsel, med engangskostnad og faste forskningsutgifter."],
["Konsernledelse og avtaler","Ledere gir ulike bonuser på konsernnivå, men krever lønn. Avtaler krever nok omsetning; hvis omsetningen faller, blir utbetalingen redusert. Selskapsstruktur organiserer eierskapet visuelt, uten direkte resultatbonus."],
["Marked, lån og eiendom","Alle beløp er virtuelle. Aksjekurser, leiebelegg og markedsetterspørsel kan endres i løpet av spillet. Lån har renter og kredittramme basert på drift og eiendeler. Høy gjeld og dårlig likviditet kan svekke kredittratingen."],
["Slik leses konsekvensanalysen","Før og etter beregnes med samme markedsforhold og dagens spillregler. Konsernets månedsresultat inkluderer skatt; selskapets driftsresultat er før konsernskatt. Engangsutgiften trekkes fra kontanter straks, ikke som en egen månedsutgift. Markedet utvikler seg senere, så prognosen er ikke en garanti."]
];
function guideMeter(){return '<div class="guide-meter" aria-label="Trinn '+(s.guideStep+1)+' av '+GUIDE.length+'">'+GUIDE.map((_,i)=>'<i class="'+(i<=s.guideStep?"filled":"")+'"></i>').join("")+'</div>'}
function guideBanner(){const g=GUIDE[s.guideStep];return '<section class="guide-banner"><div class="row"><span class="gold">Omvisning · '+(s.guideStep+1)+' / '+GUIDE.length+'</span>'+btn("Avslutt","guideskip","",true)+'</div>'+guideMeter()+heading(g.title)+actions(btn("Se forklaringen","guideshow","",true),btn(s.guideStep===GUIDE.length-1?"Fullfør":"Neste trinn",s.guideStep===GUIDE.length-1?"guidefinish":"guidenext"))+'</section>'}
function guideShow(){const g=GUIDE[s.guideStep];modal(g.title,'<div class="guide-hero">'+icon(g.icon)+'<small>TRINN '+(s.guideStep+1)+' AV '+GUIDE.length+'</small></div>'+guideMeter()+guideVisual(s.guideStep)+p(g.body)+'<details><summary>Forklaring og spillregler</summary><div class="guide-tips">'+g.tips.map(([h,t])=>'<div><strong>'+h+'</strong><p>'+t+'</p></div>').join("")+'</div></details>'+btn(g.link,"guidevisit","",true)+actions(btn("Forrige","guideprev","",true,s.guideStep===0),btn(s.guideStep===GUIDE.length-1?"Fullfør":"Neste trinn",s.guideStep===GUIDE.length-1?"guidefinish":"guidenext"))+btn("Hopp over omvisningen","guideskip","",true))}
function guideVisit(){const g=GUIDE[s.guideStep];close();selected=null;stockSelected=null;
if(g.target==="detail"){page="companies";tab=s.companies.length?"owned":"new";if(s.companies.length)selected=s.companies[0].id}
else if(g.target==="new"){page="companies";tab="new"}else page=g.target;
render();}
function highlightGuide(){if(!s.guideActive)return;const selectors=[
'button[data-a="next"]',
'button[data-a="analysis"]',
'button[data-a="strategies"], button[data-a="open"]',
'button[data-a="country"], button[data-a="merge"], button[data-a="upgrade"]',
'button[data-a="next"]',
'button[data-a="loan"], button[data-a="quarters"]',
'button[data-a="help"], button[data-a="export"]'
];$("screen").querySelectorAll(selectors[s.guideStep]).forEach((el,i)=>{if(i<3)el.classList.add("guide-highlight")});}
function helpBook(topic){modal("Spillhåndbok",p("Velg et tema for å forstå hvordan spillreglene fungerer.")+HELP.map(([h,t],i)=>'<details '+(topic!==""&&String(i)===String(topic)?"open":"")+'><summary>'+h+'</summary>'+p(t)+'</details>').join("")+btn("Start omvisningen på nytt","guidestart","",true))}
const signed=n=>(n>0?"+":"")+money(n);
const delta=n=>'<span class="'+(n<0?"negative":n>0?"positive":"muted")+'">'+signed(n)+'</span>';
function forecast(world,from,to){
const before=accounts(),after=accounts(world),diff=after.net-before.net,cost=s.cash-world.cash;
let html='<div class="decision-preview">'+eyebrow("KONSEKVENSANALYSE")+compare("Månedsresultat",before.net,after.net)+
'<div class="impact '+(diff>=0?"positive":"negative")+'">'+delta(diff)+'<small> Endring per måned etter skatt</small></div>'+
row("Kontanter etter valget",money(world.cash))+(cost<0?row("Kontanter inn nå",money(-cost)):"")+
(cost>0&&diff>0&&world.debt===s.debt?row("Enkel estimert tilbakebetaling",Math.max(1,Math.ceil(cost/diff))+" mnd."):"");
if(from&&to){const a=calc(from),b=calc(to,world);html+=compare("Selskapets omsetning",a.revenue,b.revenue)+compare("Selskapets driftsresultat",a.profit,b.profit)+row("Lønn per måned",money(a.wages)+" → "+money(b.wages))}
return html+'<small>Estimat ved dagens marked. Driftsresultat før skatt, konsernresultat etter skatt. Tilbakebetaling antar uendret resultatforbedring; fremtidige måneder kan avvike.</small></div>'}
function companyWorld(c,patch,cost=0){const after={...c,...patch};return {after,world:{...s,cash:s.cash-cost,companies:s.companies.map(x=>x===c?after:x)}}}
function decide(t,desc,world,commit,detail="",from=null,to=null){
const cost=Math.max(0,s.cash-world.cash),unaffordable=cost>0&&cost>s.cash;
modal(t,(cost>0?row("Engangsutgift",money(cost)):"")+forecast(world,from,to)+detail+p(desc)+(unaffordable?p('<span class="negative">Ikke nok kontanter til dette valget.</span>'):""),unaffordable?null:commit);
}
function decideCompany(c,t,desc,patch,cost=0,label=t,detail=""){
const {after,world}=companyWorld(c,patch,cost);
decide(t,desc,world,()=>{if(cost&&!spend(cost,label))return;Object.assign(c,patch);s.decisions++;changed()},detail,c,after);
}
function mergedCompany(x,y){
const z={...x},total=x.capital+y.capital;
["condition","relevance","loyalty","morale"].forEach(k=>z[k]=(x[k]*x.capital+y[k]*y.capital)/total);
z.capital=total;z.valuation+=y.valuation;z.level+=y.level;z.staff+=y.staff;z.marketing+=y.marketing;z.research=Math.max(x.research,y.research);z.synergy=Math.min(.12,Math.max(x.synergy,y.synergy)+.04);
["sales","operations","personnel","innovation"].forEach(k=>z[k]=Math.max(x[k],y[k]));
z.valueHistory=[z.valuation];z.results=[];z.age=Math.min(x.age,y.age);if(z.parent===y.id)z.parent=null;return z;
}
const STRATEGY_INFO={balanced:"Ingen særskilte tillegg eller reduksjoner.",growth:"20 % høyere etterspørsel; ekstra markedsføringskostnad.",efficiency:"12 % lavere ordinære driftskostnader; ingen egen etterspørselsbonus.",premium:"Høy produktrelevans styrker omsetningen; ordinære driftskostnader øker 4,5 %."};
const DEPT_INFO={sales:"Salg: +3,5 prosentpoeng i etterspørselsfaktoren per nivå.",operations:"Drift: +4,5 prosentpoeng i kapasitetsfaktoren og 1,8 prosentpoeng lavere driftskostnadsfaktor, innenfor samlet kostnadstak.",personnel:"Personal: 0,8 prosentpoeng lavere lønnsfaktor (maks 15 %) og bedre arbeidsmiljø over tid.",innovation:"Innovasjon: bremser produktslitasjen med 0,13 prosentpoeng per måned per nivå."};
const LEADER_INFO={"Driftsdirektør":"Reduserer ordinære driftskostnader med 4,5 prosentpoeng per leder, innenfor samlet grense.","Finansdirektør":"Reduserer årlig lånerente med 0,675 prosentpoeng (minste rente 2,5 %).","Teknologidirektør":"Styrker produktrelevans med 0,225 prosentpoeng per måned.","Markedsdirektør":"Øker omsetningsfaktoren med 4,5 prosentpoeng.","Konsernsjef":"Øker omsetningsfaktoren med 2,25 prosentpoeng."};

const HQ=[[0,"Gründerkontor",1],[25000,"Forretningskontor",2],[100000,"Konsernkontor",3],[1000000,"Hovedkvarter",4],[100000000,"Finanstårn",5],[1000000000,"Globalt senter",6],[50000000000,"Crown Tower",7]];
const BRAND=["gold","blue","green","violet","silver","copper"];
const FLAGS=["🇳🇴","🇸🇪","🇩🇰","🇩🇪","🇺🇸","🇬🇧","🇨🇭","🇯🇵"];
const SECTOR_ICONS=["companies","market","estate","market","bank","companies","companies","estate","contracts","bank","profile","market","estate","market"];
const GRADE=["#a8adb6","#a4c8ce","#c8b38b","#e5c47a","#e8d6a6","#b9a9ef","#8ce0d5","#ffe9ac","#e9b7ef","#f6de9d"];
function compare(label,a,b){const max=Math.max(1,Math.abs(a),Math.abs(b));return '<section class="comparison"><b>'+label+'</b>'+[["Før",a],["Etter",b]].map(([n,v],i)=>'<div class="compare-row"><small>'+n+'</small><div><i class="'+(v<0?"bad":i?"after":"before")+'" style="width:'+(Math.abs(v)/max*100)+'%"></i></div><strong>'+money(v)+'</strong></div>').join("")+'</section>'}
function emblem(c){return '<span class="brand-mark '+c.brandColor+'">'+esc(String(c.brand||c.name).trim().slice(0,2).toUpperCase())+'</span>'}
function iconTitle(i,t,sub=""){return '<div class="icon-title"><span class="feature-icon">'+icon(i)+'</span><div><h3>'+t+'</h3>'+(sub?'<small>'+sub+'</small>':"")+'</div></div>'}
function guideVisual(n){const steps=[
[["bank","10 000 kr","Kontanter"],["companies","Bygg","Selskaper"],["market","Vekst","Nettoformue"]],
[["companies","Velg","Bransje"],["market","Analyser","Resultat"],["contracts","Bekreft","Etabler"]],
[["profile","Ansatte","Kapasitet +"],["bank","Lønn","Utgifter +"],["market","Resultat","Se analysen"]],
[["estate","Norge","Dagens marked"],["market","Flytt / fusjoner","Se konsekvens"],["companies","Ny drift","Resultat"]],
[["market","Inntekter","+"],["bank","Kostnader","−"],["contracts","Overskudd","= netto"]],
[["bank","Bank","Kontanter"],["market","Marked","Vekst"],["companies","Konsern","Styring"]],
[["rivals","Karriere","Mål"],["profile","Merker","Prestasjoner"],["home","Oversikt","Spill videre"]]
];return '<div class="guide-visual">'+steps[n].map(([i,t,b])=>'<div>'+icon(i)+'<b>'+t+'</b><small>'+b+'</small></div>').join("")+'</div>'}
function unlockPanel(names){return names.length?'<div class="unlock-panel">'+icon("rivals")+'<div><b>Nye prestasjoner</b><small>'+names.map(esc).join(" · ")+'</small></div></div>':""}
function hqIndex(){return Math.min(s.hq,HQ.filter(x=>s.record>=x[0]).length-1)}
function tower(i){return '<div class="tower-scene" aria-hidden="true"><div class="tower-ground"></div><div class="tower building-'+i+'" style="--floors:'+HQ[i][2]+'"><span></span></div><div class="tower-side"></div></div>'}
function hqCard(){const i=hqIndex();return card('<div class="hq-preview">'+tower(i)+'<div><small>Hovedkontor</small><h3>'+HQ[i][1]+'</h3><small>'+FLAGS[s.hqCountry]+' '+LAND[s.hqCountry][0]+'</small></div></div>'+btn("Se hovedkontor","hq","",true))}
function hqModal(){modal("Hovedkontor",p("Nye bygninger låses opp med formuesrekorden. Bygning og hovedkontorets land er visuelle valg og endrer ikke økonomien.")+HQ.map(([v,n],i)=>card('<div class="hq-preview">'+tower(i)+'<div><h3>'+n+'</h3><small>'+(v?money(v)+" i rekord":"Tilgjengelig fra start")+'</small></div></div>'+btn(i===hqIndex()?"Valgt":s.record>=v?"Velg bygning":"Låst","hqselect",i,true,i===hqIndex()||s.record<v))).join("")+heading("Hovedkontorets land")+LAND.map((l,i)=>btn(FLAGS[i]+" "+l[0],"hqcountry",i,true,i===s.hqCountry||(i!==0&&!s.companies.some(c=>c.country===i)))).join(""))}
function medals(){const all=achievements(),cats=["all",...new Set(all.map(x=>x[4]))],shown=all.filter(x=>medalFilter==="all"||x[4]===medalFilter);modal("Samlermerker",'<div class="medal-summary"><div class="big gold">'+all.filter(x=>s.achievements.includes(x[0])).length+' / '+all.length+'</div><small>Oppnådd gjennom spillets mål</small></div><div class="filter-chips">'+cats.map(k=>btn(k==="all"?"Alle":k,"medalfilter",k,k!==medalFilter)).join("")+'</div><div class="medal-grid">'+shown.map(([id,n,ok,d,cat])=>{const got=s.achievements.includes(id);return '<div class="medal '+(got?"earned":"locked")+'"><span class="medal-badge">'+icon(({Drift:"companies",Verden:"market",Kapital:"bank",Eierskap:"estate",Karriere:"rivals"})[cat])+'</span><b>'+n+'</b><small>'+d+'</small><span class="medal-state">'+(got?"Oppnådd":"Låst")+'</span></div>'}).join("")+'</div>')}
function board(){const a=advice(),r=accounts(),reserve=Math.max(0,s.cash)/Math.max(1,r.expenses), suggestions=s.companies.filter(c=>!c.paused).map(c=>{const now=calc(c).profit,best=Object.keys(STRATEGIES).map(k=>[k,calc({...c,strategy:k}).profit]).sort((a,b)=>b[1]-a[1])[0];return {c,best,improvement:(best[1]-now)*c.ownership}}).filter(x=>x.improvement>1).sort((a,b)=>b.improvement-a.improvement).slice(0,3);
modal("Styremøte",card(iconTitle("bank",esc(a[0]),esc(a[1]))+btn("Undersøk",a[2],a[3],true))+grid(stat("Kontantreserve",reserve.toFixed(1)+" mnd."),metric("Forventet resultat",r.net))+heading("Strategiske forslag")+(suggestions.length?suggestions.map(({c,best,improvement})=>card(heading(esc(c.name))+row("Mulig strategi",STRATEGIES[best[0]])+row("Estimert økning før skatt",delta(improvement))+btn("Sammenlign strategier","strategies",c.id,true))).join(""):p("Ingen bedre strategi funnet ved dagens marked."))+p("Forslag er estimater, ikke automatiske endringer."))}
function playFeedback(){soundEffect63("click")}
function batchReason(){const r=accounts();return s.bankrupt?"Betalingsstans":s.event||s.opportunity?"Et tilbud eller en mulighet venter":r.net<0?"Forventet underskudd":s.cash<r.expenses?"Lav kontantreserve":!s.companies.length?"Ingen selskap i drift":""}
function advanceBatch(){let count=0,total=0,unlocked=[],reason="";for(let i=0;i<3;i++){reason=batchReason();if(reason)break;const x=advance(false);if(!x)break;count++;total+=x.r.net;unlocked.push(...x.unlocked)}reason=count===3?"Tre måneder ferdig":reason||"Stanset";modal("Perioderapport",row("Måneder gjennomført",count+" / 3")+row("Samlet nettoresultat",money(total))+p(reason)+unlockPanel(unlocked));playFeedback()}
function careerCard(){const next=CAREER.find(x=>x[0]>s.record),level=CAREER.filter(x=>s.record>=x[0]).length,all=achievements();return card('<div class="career-head" style="--rank-color:'+GRADE[level]+'"><span class="rank-shield">'+icon("rivals")+'</span><div><small>Karrieretittel</small><h3>'+esc(title())+'</h3><small>'+all.filter(x=>s.achievements.includes(x[0])).length+' av '+all.length+' samlermerker</small></div></div>'+(next?bar("Mot "+next[1],clamp(s.record/next[0]*100,0,100))+row("Neste formuesmål",money(next[0])):p("Høyeste formuestittel oppnådd."))+actions(btn("Karriere","career","",true),btn("Samlermerker","medals","",true)))}
// 6.2: all previews are read-only and use the existing simulation.
let companyQuery62="",companySort62="profit",companyFilter62="all",stress62="15",stockSort62="name";
function section62(i,t,sub=""){return '<div class="section62"><span class="section62-icon">'+icon(i)+'</span><div><h3>'+t+'</h3>'+(sub?'<small>'+sub+'</small>':"")+'</div></div>'}
function bar62(label,value,max,color="gold",display=money(value)){return '<div class="measure62"><div class="row"><small>'+label+'</small><b>'+display+'</b></div><div class="track62"><i class="'+color+'" style="width:'+clamp(Math.abs(value)/Math.max(1,max)*100,0,100)+'%"></i></div></div>'}
function report62(){
 const rs=s.reports.slice(0,6).reverse(),max=Math.max(1,...rs.map(r=>Math.abs(r.net)));
 if(!rs.length)return '<div class="empty62">'+icon("contracts")+'<div><b>Din første rapport kommer snart</b><small>Avslutt en spillmåned for å se utviklingen.</small></div></div>';
 return '<div class="report62" aria-label="Resultat for de siste '+rs.length+' avsluttede månedene">'+rs.map(r=>'<div class="month62" title="'+esc(r.date)+': '+esc(money(r.net))+'"><div class="month62plot" aria-hidden="true"><div class="month62zero"></div><i class="'+(r.net<0?"down":"up")+'" style="height:'+Math.abs(r.net)/max*47+'%"></i></div><small>'+esc(String(r.date||"").split(" ")[0].slice(0,3))+'</small><b class="'+(r.net<0?"negative":"positive")+'">'+signed(r.net)+'</b></div>').join("")+'</div>'+row("Sist avsluttet: "+esc(rs.at(-1).date),delta(rs.at(-1).net));
}
function stressWorld62(percent){return {...s,market:s.market.map(v=>v*(1-percent/100))}}
function scenario62(){
 const r=accounts(),pctDrop=Number(stress62),w=stressWorld62(pctDrop),after=accounts(w);
 return card(section62("market","Scenarioanalyse","Test en svakere etterspørsel i hele økonomien.")+tabs([["5","−5 %"],["15","−15 %"],["30","−30 %"]],stress62,"stress62")+grid(metric("I dag",r.net),metric("I scenarioet",after.net))+bar62("Inntekt i dag",r.income,Math.max(r.income,after.income),"gold")+bar62("Inntekt i scenarioet",after.income,Math.max(r.income,after.income),"blue")+row("Endring i månedsresultat",delta(after.net-r.net))+row("Kontanter etter én slik måned",money(s.cash+after.net))+p("Kun en beregning: etterspørselen justeres med valgt prosent, mens alle andre forhold holdes uendret. Ingen spilltid eller penger brukes."));
}
function control62(r){
 const liquid=r.expenses+r.tax,reserve=liquid>0?Math.max(0,s.cash)/liquid:null,margin=r.income?r.net/r.income*100:null,active=s.companies.filter(c=>!c.paused),weak=active.filter(c=>calc(c).profit<0||health(c)<65);
 const status=s.bankrupt?"Betalingsstans":!active.length?"Klar til oppstart":r.net<0?"Underskudd":reserve!==null&&reserve<1?"Lav kontantreserve":"Stabil drift",cls=s.bankrupt||r.net<0?"critical":reserve!==null&&reserve<1?"caution":"steady";
 const inc=r.income,exp=r.expenses+r.tax,max=Math.max(inc,exp,1);
 return card(section62("bank","Kontrollsenter","Forventet neste månedsregnskap")+'<div class="status62 '+cls+'"><i></i><b>'+status+'</b><small>'+active.length+' aktive selskaper</small></div>'+bar62("Inntekter",inc,max,"green")+bar62("Utgifter og skatt",exp,max,"red")+grid(stat("Resultatmargin etter skatt",margin===null?"–":pct(margin)),stat("Kontantreserve",reserve===null?"Ingen løpende utgifter":reserve.toFixed(1).replace(".",",")+" mnd."))+row("Selskaper som trenger oppfølging",weak.length+" / "+active.length)+actions(btn("Test scenario","scenario62"),btn("Regnskap","goto","bank",true)))+
 card(section62("contracts","Månedsutvikling","Faktiske avsluttede måneder i spillet")+report62()+btn("Se regnskap og historikk","goto","bank",true));
}
function operation62(c){
 const a=calc(c),max=Math.max(a.capacity,a.demand,1e-9),used=a.capacity>0?Math.min(1,a.demand/a.capacity)*100:0;
 const ratio=a.capacity? a.demand/a.capacity:0;
 const status=c.paused?"Stanset drift":ratio>1.05?"Kapasitet begrenser salget":ratio<.95?"Etterspørsel begrenser salget":"Nær balanse";
 const explanation=c.paused?"Gjenoppta drift for å produsere og selge.":ratio>1.05?"Flere kunder enn kapasiteten kan betjene. Test utvidelse eller vedlikehold.":ratio<.95?"Ledig kapasitet. Flere ansatte øker ikke nødvendigvis omsetningen. Test pris eller strategi.":"Kapasitet og etterspørsel ligger nær hverandre. Sammenlign kostnad og effekt før investering.";
 return card(section62("companies","Driftsanalyse","Hva begrenser selskapets omsetning?")+'<div class="status62 '+(c.paused?"caution":"steady")+'"><i></i><b>'+status+'</b></div>'+bar62("Tilgjengelig kapasitet",a.capacity,max,"gold",a.capacity.toFixed(2).replace(".",","))+bar62("Beregnet etterspørsel",a.demand,max,"blue",a.demand.toFixed(2).replace(".",","))+grid(stat("Kapasitetsutnyttelse",c.paused?"–":pct(used)),stat("Driftsmargin",c.paused?"–":pct(a.margin)))+p(explanation)+btn("Sammenlign tiltak","planner62",c.id)+ '<small>Indeksverdier fra spillets økonomimodell; ikke antall produkter eller kunder.</small>');
}
function planOptions62(c){
 const f=F[c.sector],base=accounts().net,options=[
 ["Ansett én","hire",{staff:c.staff+1},500,"Kan øke kapasiteten."],
 ["Nedbemann én","fire",{staff:c.staff-1},0,"Lavere lønn, mindre kapasitet.",c.staff===0],
 ["Utvid","upgrade",{level:c.level+1,capital:c.capital+f[1]*.4*c.level,valuation:c.valuation+f[1]*.4*c.level*.7},f[1]*.4*c.level,"Mer kapasitet, høyere faste kostnader."],
 ["Reparer utstyr","repair",{condition:100},f[1]*c.level*(100-c.condition)*.0018,"Bedre utstyr.",c.condition>=99],
 ["Forny produkter","renew",{relevance:100},f[2]*c.level*(100-c.relevance)*.007,"Bedre produktrelevans.",c.relevance>=99],
 ...Object.keys(STRATEGIES).filter(k=>k!==c.strategy).map(k=>[STRATEGIES[k],"strategyset",{strategy:k},0,STRATEGY_INFO[k],false,c.id+":"+k])
 ];
 return options.filter(x=>!x[5]).map(([title,action,patch,cost,desc,_,id])=>({title,action,cost,desc,id:id??c.id,diff:accounts(companyWorld(c,patch,cost).world).net-base})).sort((a,b)=>b.diff-a.diff);
}
function planner62(c){
 modal("Beslutningslaboratorium",p(esc(c.name)+" · sammenlign én endring om gangen.")+grid(metric("Tilgjengelige kontanter",s.cash),metric("Forventet konsernresultat",accounts().net))+planOptions62(c).map(o=>'<div class="plan62"><div class="row"><h3>'+esc(o.title)+'</h3><b>'+delta(o.diff)+'</b></div><small>'+esc(o.desc)+'</small>'+row("Engangsutgift",money(o.cost))+btn(o.cost>s.cash?"Ikke nok kontanter":"Se og vurder",o.action,o.id,true,o.cost>s.cash)+'</div>').join("")+p("Endring i konsernets månedsresultat etter skatt, ved dagens marked. Langtidseffekter kan avvike. Ingen tiltak er gjennomført."));
}
function companyList62(){
 let q=companyQuery62.trim().toLocaleLowerCase("nb-NO");
 return s.companies.filter(c=>(!q||(c.name+" "+F[c.sector][0]+" "+LAND[c.country][0]).toLocaleLowerCase("nb-NO").includes(q))&&(companyFilter62==="all"||(companyFilter62==="review"?!c.paused&&(calc(c).profit<0||health(c)<65):c.paused))).sort((a,b)=>companySort62==="name"?a.name.localeCompare(b.name,"nb"):companySort62==="value"?b.valuation*b.ownership-a.valuation*a.ownership:companySort62==="risk"?health(a)-health(b):calc(b).profit*b.ownership-calc(a).profit*a.ownership);
}
function companyFilterUI62(){
 return '<div class="filter62"><label for="emp-company-query">Søk i selskaper</label><input type="text" inputmode="search" id="emp-company-query" placeholder="Navn, bransje eller land" value="'+esc(companyQuery62)+'">'+tabs([["all","Alle"],["review","Følg opp"],["paused","På pause"]],companyFilter62,"filter62")+'<label for="emp-company-sort">Sorter etter</label><select id="emp-company-sort">'+[["profit","Månedsresultat"],["value","Eierverdi"],["risk","Tilstand (lavest først)"],["name","Navn"]].map(([v,t])=>'<option value="'+v+'" '+(v===companySort62?"selected":"")+'>'+t+'</option>').join("")+'</select></div>';
}
function sortedStocks62(entries){
 return [...entries].sort((a,b)=>stockSort62==="value"?b.price*b.shares-a.price*a.shares:stockSort62==="change"?((b.price/(b.history.at(-2)||b.price))-(a.price/(a.history.at(-2)||a.price))):a.name.localeCompare(b.name,"nb"));
}
function exposure62(){
 const positions=s.stocks.filter(t=>t.shares>0),total=stockAssets();if(!total)return "";
 const groups=new Map();positions.forEach(t=>groups.set(t.sector,(groups.get(t.sector)||0)+t.price*t.shares));
 return card(section62("market","Bransjefordeling","Andel av aksjeporteføljens markedsverdi")+[...groups].sort((a,b)=>b[1]-a[1]).map(([name,value])=>bar62(esc(name),value,total,"blue",pct(value/total*100))).join("")+row("Største enkeltposisjon",pct(Math.max(...positions.map(t=>t.price*t.shares))/total*100))+p("Viser hvordan de fiktive aksjene er fordelt, ikke en anbefaling om investering."));
}

function home(){const r=accounts(),a=advice(),previous=s.history[s.history.length-2]??wealth(),change=wealth()-previous;
return card(eyebrow(wealth()<1000000?"GRÜNDERFASEN":wealth()<100000000?"KONSERNFASEN":"IMPERIEFASEN")+heading(esc(s.name))+'<small>Samlet nettoformue</small><div class="big gold">'+money(wealth())+'</div><small class="'+(change>=0?"positive":"negative")+'">'+(change>=0?"+":"")+money(change)+' siden forrige registrerte måned</small>'+graph(s.history)+grid(metric("Kontanter",s.cash),metric("Forventet månedsresultat",r.net))+actions(btn("Neste måned","next","",false,s.bankrupt),btn("Rådgiver","advisor","",true))+'<div class="quiet-actions">'+btn("Spill inntil 3 måneder","batch","",true,s.bankrupt)+'</div>',true)+offlineCard63()+rankCard63()+control62(r)+(!s.guideActive&&!s.guideDone?card(heading("Ny spillguide")+p("Lær hvordan beslutningene påvirker konsernet.")+btn("Start omvisningen","guidestart","",true)):"")+card(eyebrow("DIN RÅDGIVER")+heading(esc(a[0]))+p(esc(a[1]))+actions(btn("Se anbefaling",a[2],a[3],true),btn("Styremøte","board","",true)))+'<div class="shortcut">'+[["owned","companies","Selskaper"],["stocks","market","Portefølje"],["estate","estate","Eiendom"],["rivals","rivals","Rangering"],["leaders","profile","Ledelse"],["contracts","contracts","Avtaler"],["world","market","Verdenskart"]].map(([id,i,t])=>btn(icon(i)+t,"shortcut",id,true)).join("")+'</div>'+card(grid(stat("Global plassering",rank()+". plass"),stat("Selskaper",s.companies.length),stat("Kredittrating",rating()),stat("Marked",cycleName())))+allocation6()+careerCard()+hqCard()+(s.event?card(heading("Nytt oppkjøpstilbud")+btn("Undersøk","event")):"")+(s.opportunity?card(heading("Strategisk mulighet")+btn("Vurder investering","opportunity")):"")+card('<details><summary>Nyheter</summary>'+s.news.slice(0,8).map(n=>p(esc(n))).join("")+'</details>')}
function companyTip(c){const now=calc(c).profit,best=Object.keys(STRATEGIES).map(k=>[k,calc({...c,strategy:k}).profit]).sort((a,b)=>b[1]-a[1])[0];return c.paused?'<small>Driften er satt på pause.</small>':best[1]-now>1?'<div class="mini-advice"><b>Mulig forbedring</b><small>'+STRATEGIES[best[0]]+' · '+delta((best[1]-now)*c.ownership)+' estimert per måned før skatt.</small></div>':health(c)<70?'<div class="mini-advice"><b>Følg opp tilstanden</b><small>Analyser vedlikehold og produktfornyelse.</small></div>':'<small>Ingen bedre strategi funnet ved dagens marked.</small>'}
function companyDetail(c){const a=calc(c),f=F[c.sector];return btn("Tilbake til selskaper","back","",true)+card('<div class="company-heading">'+emblem(c)+'<div>'+eyebrow(f[0])+'<h2>'+esc(c.name)+'</h2><small>'+FLAGS[c.country]+' '+LAND[c.country][0]+(c.brand?' · '+esc(c.brand):'')+'</small></div></div>'+grid(metric("Din andel av resultatet",a.profit*c.ownership),metric("Din eierverdi",c.valuation*c.ownership))+(s.advanced?graph(c.valueHistory):"")+actions(btn(s.advanced?"Enkel visning":"Avansert visning","advanced","",true),btn("Merkevare","brand",c.id,true)),true)+operation62(c)+card(heading("Hurtigvalg")+'<div class="action-tiles">'+[["profile","Ansett","hire"],["market","Utvid","upgrade"],["market","Nytt marked","country"],["companies","Strategi","strategies"],["companies","Fusjon","merge"],["contracts",delegated(c)?"Delegert":"Deleger","delegate"]].map(([i,t,a])=>btn(icon(i)+t,a,c.id,true,a==="delegate"&&s.delegation)).join("")+'</div>')+card(heading("Daglig drift")+grid(stat("Ansatte",c.staff),stat("Ledelse",delegated(c)?"Delegert":"Manuell"))+bar("Utstyr",c.condition)+bar("Produkter",c.relevance)+(s.advanced?row("Estimert kostnad ved full delegering",money(c.paused?0:f[1]*Math.pow(c.level,.8)*.006+f[2]*Math.pow(c.level,.8)*.055+f[2]*Math.pow(c.level,.7)*.025)):"")+btn("Slik virker driften","help",4,true)+actions(btn("Reparer utstyr","repair",c.id,true,c.condition>=99),btn("Forny produkter","renew",c.id,true,c.relevance>=99)))+
card(heading("Strategi og vekst")+grid(stat("Strategi",STRATEGIES[c.strategy]),stat("Kapasitetsnivå",c.level))+companyTip(c)+btn("Slik virker land og vekst","help",2,true))+
card('<details '+(s.advanced?"open":"")+'><summary>Eierskap og struktur</summary>'+btn("Slik virker fusjon og eierskap","help",3,true)+row("Eierandel",pct(c.ownership*100))+row("Selskapsverdi",money(c.valuation))+actions(btn("Selg andel","sellstake",c.id,true),btn("Kjøp andel","buystake",c.id,true,c.ownership>=1))+actions(btn("Fusjon","merge",c.id,true),btn("Børsnotering","ipo",c.id,true,c.listed||c.age<12||c.valuation<100000||c.ownership<.7))+actions(btn("Konsernstruktur","parent",c.id,true),btn("Selg selskap","sellcompany",c.id,true))+'</details>')+
card('<details '+(s.advanced?"open":"")+'><summary>Avansert selskapsstyring</summary>'+bar("Utstyr",c.condition)+bar("Produkter",c.relevance)+bar("Kundelojalitet",c.loyalty)+bar("Arbeidsmiljø",c.morale)+row("Omsetning",money(a.revenue))+row("Resultatmargin",pct(a.margin))+row("Ansatte",c.staff)+btn("Slik virker ansatte og direktør","help",1,true)+row("Prisnivå",pct(c.price))+actions(btn("Ansett","hire",c.id,true),btn("Nedbemann","fire",c.id,true,!c.staff))+actions(btn("Prisstrategi","price",c.id,true),btn("Markedsføring","marketing",c.id,true))+actions(btn("Forskning","research",c.id,true,c.research>=20),btn(c.manager?"Fjern direktør":"Ansett direktør","manager",c.id,true))+actions(btn(c.maintenance?"Stopp vedlikehold":"Fast vedlikehold","maintenance",c.id,true),btn(c.development?"Stopp utvikling":"Fast utvikling","development",c.id,true))+["sales","operations","personnel","innovation"].map((k,i)=>row(["Salg","Drift","Personal","Innovasjon"][i],"Nivå "+c[k])+btn("Utvikle avdeling","department",c.id+":"+k,true,c[k]>=20)).join("")+actions(btn(c.paused?"Gjenoppta drift":"Sett drift på pause","pause",c.id,true))+'</details>')+card('<details><summary>Historiske resultater</summary>'+c.results.slice(-12).reverse().map(r=>row(esc(r.date),money(r.profit))).join("")+'</details>')}
function tree(parent=null,seen=[]){return s.companies.filter(c=>!seen.includes(c.id)&&(c.parent===parent||(parent===null&&!s.companies.some(x=>x.id===c.parent)))).map(c=>'<div class="tree"><div class="org-node">'+emblem(c)+'<div><b>'+esc(c.name)+'</b><small>'+pct(c.ownership*100)+' eierandel · '+FLAGS[c.country]+'</small></div>'+btn("Åpne","open",c.id,true)+'</div>'+tree(c.id,[...seen,c.id])+'</div>').join("")}
function companies(){const top=tabs([["owned","Mine"],["new","Etabler"],["leaders","Ledelse"],["contracts","Avtaler"],["structure","Struktur"]],tab,"ctab");if(tab==="leaders")return top+leaders();if(tab==="contracts")return top+contracts();if(tab==="structure")return top+card('<h2>'+esc(s.name)+'</h2>'+(tree()||p("Ingen selskaper ennå.")));
if(tab==="new")return top+"<h2>Start virksomhet</h2>"+F.map((f,i)=>card(iconTitle(SECTOR_ICONS[i],f[0])+grid(metric("Investering",f[1]),metric("Estimert resultat",calc(newCompany("Eksempel",i,-1,f[1])).profit))+actions(btn("Analyser","analysis",i,true),btn("Etabler","create",i,false,s.cash<f[1])))).join("");
const c=s.companies.find(x=>x.id===selected);if(c)return top+companyDetail(c);
return top+offlineCard63()+card(heading("Mine selskaper")+grid(metric("Selskapsverdi",companyAssets()),metric("Driftsresultat",sum(s.companies,c=>calc(c).profit*c.ownership)))+actions(btn("Etabler nytt","ctab","new"),btn(s.delegation?"Stopp delegering":"Deleger alle","globaldelegate","",true)))+card(companyFilterUI62()+'<small id="emp-company-count">'+companyList62().length+' av '+s.companies.length+' selskaper</small>')+'<div id="emp-company-list">'+companyCards62()+'</div>'}
function companyCards62(){const list=companyList62();return (!list.length?card(p6Empty(s.companies.length?"Ingen selskaper passer søket.":"Du har ingen selskaper ennå.")):"")+list.map(c=>{const a=calc(c),good=a.profit>=0&&health(c)>=65;return card('<div class="row"><small>'+F[c.sector][0]+'</small><small class="'+(good?"positive":"gold")+'">'+(c.paused?"Stengt":good?"God drift":"Bør følges opp")+'</small></div>'+'<div class="company-heading">'+emblem(c)+'<div>'+heading(esc(c.name))+'<small>'+FLAGS[c.country]+' '+LAND[c.country][0]+'</small></div></div>'+grid(metric("Månedsresultat",a.profit*c.ownership),metric("Eierverdi",c.valuation*c.ownership))+btn("Administrer","open",c.id))}).join("")}
function updateCompanyList62(){const list=$("company-list"),count=$("company-count");if(list&&count){list.innerHTML=companyCards62();count.textContent=companyList62().length+" av "+s.companies.length+" selskaper"}}

function normalizePortfolio(p,z){
const value=sum(z.stocks,t=>t.price*t.shares);
if(!p||!Number.isFinite(p.invested)||!Number.isFinite(p.startMonth)||p.startMonth>z.month)return {startMonth:z.month,startValue:value,invested:value,dividends:0,history:[]};
return {startMonth:Math.max(0,p.startMonth),startValue:Math.max(0,num(p.startValue)),invested:p.invested,dividends:Math.max(0,num(p.dividends)),history:arr(p.history).filter(x=>x&&Number.isFinite(x.month)&&Number.isFinite(x.value)&&Number.isFinite(x.invested)&&Number.isFinite(x.dividends)&&x.month>=p.startMonth&&x.month<=z.month).sort((a,b)=>a.month-b.month).slice(-240)};
}
function ensurePortfolio(){return s.portfolio||(s.portfolio=normalizePortfolio(null,s))}
function recordPortfolio(){
const p=ensurePortfolio(),x={month:s.month,value:stockAssets(),invested:p.invested,dividends:p.dividends};
if(p.history.length&&p.history.at(-1).month===s.month)p.history[p.history.length-1]=x;else p.history.push(x);
p.history=p.history.slice(-240);
}
const COLORS6=["#e8cb87","#72cda7","#8faee7","#c0a7e7","#e4a082","#79cbd5","#a5b89a","#ce8ca5"];
const monthLabel6=n=>new Date(2027,n,1).toLocaleDateString("nb-NO",{month:"short",year:"2-digit"});
function portfolioChart6(p) {
const h=p.history.filter(x=>portfolioRange==="all"||x.month>=s.month-Number(portfolioRange)+1);
if(!h.length)return p6Empty("Ingen registrerte måneder.");
const points=h.length===1?[h[0],h[0]]:h,all=points.flatMap(x=>[x.value,x.invested]),lo=Math.min(0,...all),hi=Math.max(1,...all),span=hi-lo;
const y=v=>20+(hi-v)/span*105,x=i=>14+i*292/(points.length-1);
const line=k=>points.map((v,i)=>(i?"L":"M")+x(i).toFixed(2)+" "+y(v[k]).toFixed(2)).join(" ");
const id="pf"+(++graphId),latest=points.at(-1);
return '<div class="pf-chart"><div class="pf-axis"><small>'+money(hi)+'</small><small>'+money((hi+lo)/2)+'</small><small>'+money(lo)+'</small></div><svg viewBox="0 0 320 145" role="img" aria-label="Markedsverdi og netto investert beløp fra '+esc(monthLabel6(h[0].month))+' til '+esc(monthLabel6(latest.month))+'"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e8cb87" stop-opacity=".24"/><stop offset="100%" stop-color="#e8cb87" stop-opacity="0"/></linearGradient></defs><path d="M14 20H306 M14 72.5H306 M14 125H306" stroke="#ffffff14" stroke-dasharray="4 5"/><path d="'+line("value")+' L306 125 H14Z" fill="url(#'+id+')"/><path d="'+line("invested")+'" stroke="#90a9d3" stroke-dasharray="4 5" stroke-width="2" fill="none"/><path d="'+line("value")+'" stroke="#e8cb87" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="306" cy="'+y(latest.value)+'" r="4.5" fill="#e8cb87"/></svg></div><div class="pf-dates"><small>'+esc(monthLabel6(h[0].month))+'</small><small>'+esc(monthLabel6(latest.month))+'</small></div><div class="pf-legend"><span><i></i> Markedsverdi</span><span><i></i> Netto investert</span></div>';
}
function monthFlow6(r){
const m=Math.max(1,r.income,r.expenses+r.tax,Math.abs(r.net));
return '<div class="month-flow">'+[["Inntekter",r.income,"income"],["Utgifter og skatt",r.expenses+r.tax,"expense"],["Resultat",r.net,r.net>=0?"income":"expense"]].map(([label,value,kind])=>'<div class="month-flow-item"><div class="row"><small>'+label+'</small><b>'+money(value)+'</b></div><div class="month-track"><i class="'+kind+'" style="width:'+Math.abs(value)/m*100+'%"></i></div></div>').join("")+'</div>';
}
function p6Empty(t){return '<div class="pf-empty">'+icon("market")+'<p>'+esc(t)+'</p></div>'}
function portfolio6(){
const p=ensurePortfolio(),v=stockAssets(),gain=v-p.invested+p.dividends,positions=s.stocks.map((t,i)=>({...t,i,value:t.price*t.shares})).filter(t=>t.shares>0).sort((a,b)=>b.value-a.value),prev=p.history.find(x=>x.month===s.month-1);
return card(eyebrow("PORTEFØLJE · SIMULERTE AKSJER")+'<div class="row"><div><small>Samlet markedsverdi</small><div class="big gold">'+money(v)+'</div></div><div class="pf-icon">'+icon("market")+'</div></div>'+grid(stat("Resultat inkl. utbytte",delta(gain)),metric("Mottatt utbytte",p.dividends),metric("Netto investert",p.invested),stat("Selskaper i porteføljen",positions.length))+tabs([["6","6 mnd."],["12","12 mnd."],["36","36 mnd."],["all","Alt"]],portfolioRange,"pfrange")+portfolioChart6(p)+(prev?row("Verdiendring siden forrige måned",delta(v-prev.value)):"")+ '<small>Registrert fra '+esc(monthLabel6(p.startMonth))+' (6.0). Tidligere beholdning er satt til markedsverdi ved oppstart. Verdiendring inkluderer kjøp og salg.</small><details><summary>Hvordan beregnes resultatet?</summary>'+p6Empty("Markedsverdi minus netto kjøpsbeløp, pluss mottatt utbytte. Gebyrer er inkludert. Ingen historiske beholdninger er gjettet.")+'</details>',true)+card(heading("Fordeling av beholdningen")+(v>0?'<div class="allocation6">'+positions.map((t,i)=>'<span style="width:'+t.value/v*100+'%;background:'+COLORS6[i%COLORS6.length]+'"></span>').join("")+'</div>'+positions.map((t,i)=>'<div class="holding6"><span class="holding-dot" style="background:'+COLORS6[i%COLORS6.length]+'"></span><div><b>'+esc(t.name)+'</b><small>'+t.shares+' aksjer · '+pct(t.value/v*100)+'</small></div><b>'+money(t.value)+'</b>'+btn("Se","stock",t.i,true)+'</div>').join(""):p6Empty("Du eier ingen aksjer i spillet ennå.")));
}
function allocation6(){
const list=[["Kontanter",Math.max(0,s.cash),"bank"],["Selskaper",companyAssets(),"companies"],["Aksjer",stockAssets(),"market"],["Eiendom",propertyAssets(),"estate"]],total=sum(list,x=>x[1]);
return card(heading("Kapitalfordeling")+'<div class="allocation6">'+list.map((a,i)=>'<span style="width:'+(total?a[1]/total*100:0)+'%;background:'+COLORS6[i]+'"></span>').join("")+'</div>'+list.map((a,i)=>'<div class="capital6"><span style="color:'+COLORS6[i]+'">'+icon(a[2])+'</span><span>'+a[0]+'</span><b>'+money(a[1])+'</b></div>').join("")+row("Gjeld og eventuell negativ kontantbeholdning",money(s.debt+Math.max(0,-s.cash)))+actions(btn("Aksjeportefølje","shortcut","stocks",true),btn("Regnskap","goto","bank",true)));
}
function welcome6(){
const existing=s.month>0||s.companies.length>0||s.welcomeSeen;
const skyline=[34,49,27,62,79,43,94,61,34,74,46,29].map((n,i)=>'<i style="--h:'+n+'%;--i:'+i+'"></i>').join("");
return '<section class="welcome6"><div class="sky-orbit" aria-hidden="true"></div><div class="skyline6" aria-hidden="true">'+skyline+'</div><div class="welcome-inner"><span class="welcome-edition">GOLD EDITION · 6.5</span><div class="crest6"><img src="./icon-192.png" alt="" width="82" height="82"></div><div class="welcome-wordmark">CROWN<br>OF CAPITAL</div><h2>Bygg ditt eget imperium.</h2><p>Ta strategiske beslutninger. Bygg et globalt konsern.</p><div class="welcome-icons">'+[["companies","Selskaper"],["market","Portefølje"],["estate","Eiendom"]].map(([i,t])=>'<div>'+icon(i)+'<small>'+t+'</small></div>').join("")+'</div></div></section><div class="welcome-panel">'+(existing?'<div class="resume-card">'+icon("bank")+'<div><small>'+esc(s.name)+'</small><b>'+money(wealth())+'</b></div><small>'+esc(date())+'</small></div>':'<div class="resume-card">'+icon("bank")+'<div><small>Din startkapital</small><b>10 000 kr</b></div></div>')+btn(icon("home")+(existing?"Fortsett spillet":"Start spillet"),"enter")+btn(icon("contracts")+" Se spillhåndboken","help","",true)+'<div class="welcome-note">'+icon("bank")+'<span>Gratis · Fiktive spillpenger · Ingen konto nødvendig</span></div></div>';
}
function enter6(){s.welcomeSeen=true;page="home";save();render();if(s.offline.pending)offlineReport63();else if(s.guideActive)guideShow()}
function feedback6(message,kind="tap"){
const el=$("feedback");if(!el)return;
el.textContent=message;el.style.display="block";if(el.dataset)el.dataset.kind=kind;el.classList?.remove("feedback-pop64");void el.offsetWidth;el.classList?.add("feedback-pop64");clearTimeout(feedbackTimer);
feedbackTimer=setTimeout(()=>el.style.display="none",1350);
}
function flashAction6(b){
const label=(b.textContent||b.getAttribute?.("aria-label")||b.dataset.a||b.dataset.page||"Valg").trim().replace(/\s+/g," ").slice(0,65);
feedback6("Valgt: "+label);
b.classList?.add("pressed6");setTimeout(()=>b.classList?.remove("pressed6"),200);
if(b.getBoundingClientRect&&document.createElement&&document.body){const r=b.getBoundingClientRect();if(r.width&&r.height){const halo=document.createElement("div");halo.className="tap-halo64";halo.setAttribute("aria-hidden","true");Object.assign(halo.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"});document.body.append(halo);setTimeout(()=>halo.remove(),300)}}
}
function stockSpark6(t){
const h=arr(t.history).filter(Number.isFinite).slice(-12);
if(h.length<2)h.push(t.price,t.price);
const lo=Math.min(...h),hi=Math.max(...h),range=Math.max(.0001,hi-lo);
const d=h.map((v,i)=>(i?"L":"M")+(4+i*90/(h.length-1)).toFixed(1)+" "+(hi===lo?16:28-(v-lo)/range*24).toFixed(1)).join(" ");
const up=h.at(-1)>=h[0];
return '<svg class="stock-spark" viewBox="0 0 98 32" aria-hidden="true"><path d="M4 16H94" stroke="#ffffff14" stroke-dasharray="3 3"/><path d="'+d+'" fill="none" stroke="'+(up?"#82d0a5":"#e78c8c")+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function stocks(){
if(stockSelected!==null&&s.stocks[stockSelected]){
const t=s.stocks[stockSelected],change=(t.price/(t.history[t.history.length-2]||t.price)-1)*100;
return btn("Tilbake til børs","stockback","",true)+card(iconTitle("market",esc(t.name),esc(t.sector))+'<div class="row"><div><small>Simulert aksjekurs</small><div class="big gold">'+money(t.price)+'</div></div><span class="stock-change '+(change<0?"negative":"positive")+'">'+(change>0?"+":"")+pct(change)+'</span></div>'+graph(t.history)+grid(stat("Antall aksjer",t.shares),metric("Beholdning",t.price*t.shares))+p("Fiktive aksjer. Kjøp og salg har 0,5 % gebyr. Kurs og kvartalsutbytte kan variere i spillet.")+actions(btn("Kjøp","buy",stockSelected),btn("Selg","sellstock",stockSelected,true,!t.shares)),true)
}
const entries=sortedStocks62(s.stocks.map((t,i)=>({...t,i})).filter(t=>portfolioFilter!=="owned"||t.shares>0));
return portfolio6()+exposure62()+"<h2>Crown-børsen</h2>"+tabs([["all","Alle aksjer"],["owned","Mine aksjer"]],portfolioFilter,"pffilter")+tabs([["name","Navn"],["change","Kursendring"],["value","Eierverdi"]],stockSort62,"stocksort62")+(entries.length?'<div class="stock-list">'+entries.map(t=>{const change=(t.price/(t.history[t.history.length-2]||t.price)-1)*100;return '<button class="stock-row secondary" data-a="stock" data-id="'+t.i+'"><div class="stock-name"><b>'+esc(t.name)+'</b><small>'+esc(t.sector)+(t.shares?" · "+t.shares+" aksjer":"")+'</small></div>'+stockSpark6(t)+'<div class="stock-value"><b>'+money(t.price)+'</b><small class="'+(change<0?"negative":"positive")+'">'+(change>0?"+":"")+pct(change)+'</small></div><span class="stock-arrow">›</span></button>'}).join("")+'</div>':card(p6Empty("Du eier ingen aksjer ennå.")+btn("Vis alle aksjer","pffilter","all",true)));
}
function estate(){return card("<h2>Eiendomsportefølje</h2>"+metric("Markedsverdi",propertyAssets()))+s.properties.map((p,i)=>{const f=PROPERTY[p.type];return card(heading(f[0])+row("Markedsverdi",money(p.value))+row("Leieoverskudd",money(f[2]*p.occupancy*p.condition/100-f[3]-(p.maintenance?p.value*.0015:0)))+bar("Belegg",p.occupancy*100)+bar("Tilstand",p.condition)+actions(btn("Moderniser","renovate",i),btn(p.maintenance?"Stopp vedlikehold":"Vedlikehold","propertymaintenance",i,true),btn("Selg","sellestate",i,true)))}).join("")+"<h2>Til salgs</h2>"+PROPERTY.map((p,i)=>card(heading(p[0])+row("Pris",money(p[1]))+row("Maksimal leie",money(p[2]))+btn("Kjøp","estatebuy",i,false,s.cash<p[1]))).join("")}
function leaders(){return card(heading("Konsernledelse")+p("Deleger vedlikehold og produktutvikling. Kostnadene trekkes fra månedsresultatet.")+btn(s.delegation?"Stopp delegering":"Deleger hele konsernet","globaldelegate"))+LEADERS.map((e,i)=>card(eyebrow(s.leaders.includes(i)?"ANSATT":e[1])+heading(e[0])+row("Rekruttering",money(e[2]))+row("Månedslønn",money(e[3]))+btn(s.leaders.includes(i)?"Avslutt arbeidsforhold":"Rekrutter",s.leaders.includes(i)?"dismiss":"executive",i,true))).join("")}
function contracts(){return card(heading("Aktive avtaler")+(s.contracts.length?s.contracts.map(c=>row(esc(c.name),c.remaining+" mnd.")).join(""):p("Ingen aktive avtaler.")))+CONTRACTS.map((c,i)=>card(heading(c[0])+row("Investering",money(c[1]))+row("Månedsinntekt",money(c[2]))+row("Varighet",c[3]+" måneder")+row("Omsetningskrav",money(c[4]))+btn("Inngå avtale","contract",i,false,s.cash<c[1]||revenue()<c[4]+sum(s.contracts,x=>x.requirement)||s.contracts.some(x=>x.name===c[0])))).join("")}
function rivals(){return rankCard63()+"<h2>Global rangering</h2><small>Du konkurrerer mot fiktive konsern i spillet.</small>"+ranks().map((r,i)=>card(eyebrow("PLASSERING "+(i+1))+'<h3 class="'+(r.own?"gold":"")+'">'+esc(r.name)+'</h3>'+row("Nettoformue",money(r.value))+row("Virksomheter",r.companies)+(r.own?"":row("Hovedbransje",F[r.sector][0])+row("Strategi",STRATEGIES[r.strategy]||"Balansert")+btn("Vurder oppkjøp","acquire",s.rivals.findIndex(x=>x.name===r.name),true)),r.own)).join("")}
function economy(){return card("<h2>"+cycleName()+"</h2>"+row("Inflasjon",pct(s.inflation*100))+row("Grunnrente",pct(s.rate*100)))+F.map((f,i)=>card(heading(f[0])+row("Etterspørsel",pct(s.market[i]*100))+row("Konkurranse",s.competition[i]>1.3?"Høy":s.competition[i]>1.05?"Moderat":"Lav")+btn("Markedsanalyse","analysis",i,true))).join("")}
const REGIONS=[["america","Amerika",[4]],["europe","Europa",[0,1,2,3,5,6]],["asia","Asia",[7]]];
function world(){const count=s.companies.length,region=REGIONS.find(x=>x[0]===worldRegion),ids=region?region[2]:LAND.map((_,i)=>i);
return card(heading("Verdenskart")+'<div class="world-map"><svg viewBox="0 0 360 160" aria-hidden="true"><path d="M20 30 40 14 93 22 115 42 93 61 75 65 61 84 45 68 30 51Z M82 82 105 91 116 115 99 145 86 130Z M151 28 171 18 193 31 205 45 184 59 166 53Z M161 62 198 57 217 77 202 113 183 131 168 109Z M199 24 240 15 287 23 328 40 337 62 313 82 279 64 263 88 241 61 214 52Z M279 108 313 101 339 123 324 141 293 139Z" fill="#665a3c" stroke="#b3a374" stroke-width=".7"/><path d="M8 80H352 M180 8V152" stroke="#ffffff19" stroke-dasharray="3 6"/></svg>'+REGIONS.map(([id,t,ls])=>'<button class="map-pin '+id+(worldRegion===id?" chosen":"")+'" data-a="mapregion" data-id="'+id+'"><b>'+s.companies.filter(c=>ls.includes(c.country)).length+'</b><small>'+t+'</small></button>').join("")+'</div><small>Skjematisk verdenskart · '+new Set(s.companies.map(c=>c.country)).size+' av 8 land · '+count+' selskaper</small>'+btn("Vis alle land","mapregion","all",true))+
ids.map(i=>{const cs=s.companies.filter(c=>c.country===i);return card(iconTitle("estate",FLAGS[i]+" "+LAND[i][0],(i===s.hqCountry?"Hovedkontor · ":"")+cs.length+" selskaper")+grid(metric("Eierverdi",sum(cs,c=>c.valuation*c.ownership)),stat("Etterspørselsfaktor",LAND[i][1].toFixed(2)+" ×"))+btn("Se marked","mapcountry",i,true))}).join("")}
function market(){return tabs([["stocks","Børs"],["estate","Eiendom"],["rivals","Rangering"],["economy","Økonomi"],["world","Kart"]],marketTab,"mtab")+({stocks,estate,rivals,economy,world})[marketTab]()}
function bank(){const r=accounts();return card(eyebrow("KONSERNBANK")+'<div class="big gold">'+money(s.cash)+'</div>'+grid(metric("Gjeld",s.debt),metric("Tilgjengelig lån",credit()),stat("Kredittrating",rating()),stat("Årlig rente",pct(interest()*100)))+actions(btn("Ta opp lån","loan","",false,credit()===0),btn("Betal ned","repay","",true,s.debt===0))+(s.bankrupt?btn("Restrukturer","recover"):""),true)+scenario62()+card(heading("Månedsregnskap")+row("Inntekter",money(r.income))+row("Utgifter",money(r.expenses))+row("Skatt",money(r.tax))+row("Overskudd",money(r.net))+'<details><summary>Fullstendig regnskap</summary>'+ledger(r)+'</details>')+card(heading("Nettoformue")+row("Kontanter",money(s.cash))+row("Selskaper",money(companyAssets()))+row("Aksjer",money(stockAssets()))+row("Eiendom",money(propertyAssets()))+row("Gjeld",money(s.debt))+row("Nettoformue",money(wealth())))+card(heading("Historikk")+btn("Kvartalsrapporter","quarters","",true)+'<details><summary>Transaksjoner</summary>'+s.transactions.slice(0,25).map(t=>row(esc(t.label),money(t.amount))).join("")+'</details><details><summary>Månedsresultater</summary>'+s.reports.slice(0,12).map(r=>row(esc(r.date),money(r.net))).join("")+'</details>')}
function profile(){return card(eyebrow(esc(title()))+"<h2>"+esc(s.name)+"</h2>"+row("Formuesrekord",money(s.record))+row("Spilte år",(s.month/12).toFixed(1))+row("Beste månedsresultat",money(s.bestProfit))+bar("Omdømme",s.reputation)+actions(btn("Endre navn","rename","",true),btn("Startside","welcome","",true)),true)+careerCard()+hqCard()+card(heading("Hjelp og omvisning")+p("Lær spillreglene, eller ta omvisningen på nytt uten å endre progresjonen.")+actions(btn("Spillhåndbok","help"),btn("Start omvisning","guidestart","",true)))+card(heading("Spillinnstillinger")+row("Vanskelighetsgrad",DIFFICULTY[s.difficulty].name)+actions(...Object.keys(DIFFICULTY).map(k=>btn(DIFFICULTY[k].name,"difficulty",k,k!==s.difficulty,s.month>0)))+(s.month>0?"<small>Vanskelighetsgraden låses etter første måned.</small>":"")+row("Visning",s.advanced?"Avansert":"Enkel")+btn(s.advanced?"Enkel visning":"Avansert visning","advanced","",true))+soundCard63()+statsCard(true)+card(heading("Lagring")+p("Spillet lagres automatisk på enheten. Ta en sikkerhetskopi før du bytter nettleser eller enhet.")+actions(btn("Eksporter","export"),btn("Importer","import","",true),btn("Nytt spill","reset","",true))+(read("empire-v60-before-cloud")?btn("Gjenopprett lokal kopi før skybytte","restorelocal","",true):""))+card(heading("Installer på mobilen")+p("Åpne spillet i Safari på iPhone, velg Del og deretter Legg til på Hjem-skjerm. På Android bruker du installasjonsvalget i nettleseren.")+p("Fiktivt økonomispill. Ingen ekte penger eller konto. Frivillig, samlet bruksstatistikk kan slås av i Profil.")+"<small>Crown of Capital "+VERSION+" · Gold Edition</small>")}
function render(keep=false){document.getElementById("empire").classList?.toggle("is-welcome",page==="welcome");const y=window.scrollY,opened=keep?Array.from($("screen").querySelectorAll("details")).map(d=>d.open):[];$("top").innerHTML='<small>'+esc(date())+'</small><br><b class="gold">'+money(s.cash)+'</b>';$("screen").innerHTML=page==="welcome"?welcome6()+statsCard():(s.guideActive?guideBanner():"")+((page==="home")?statsCard():"")+({home,companies,market,bank,profile})[page]();statsPage();$("nav").style.display=page==="welcome"?"none":"flex";$("top").style.visibility=page==="welcome"?"hidden":"visible";$("nav").innerHTML=[["home","Oversikt"],["companies","Konsern"],["market","Marked"],["bank","Bank"],["profile","Profil"]].map(([p,t])=>'<button data-page="'+p+'" class="'+(page===p?"active":"")+'">'+icon(p)+t+'</button>').join("");if(keep)$("screen").querySelectorAll("details").forEach((d,i)=>{if(opened[i]!==undefined)d.open=opened[i]});highlightGuide();window.scrollTo(0,keep?y:0)}
function changed(){const unlocked=progress();const saved=save();render(true);if(saved){feedback6("✓ Endring lagret","success");soundEffect63("success")}if(unlocked.length)notice("Nytt samlermerke: "+unlocked[0]+(unlocked.length>1?" + "+(unlocked.length-1)+" til":""))}
function add(name,sector,capital,ownership=1,level=1){const c=newCompany(name,sector,s.nextId++,capital,ownership,level);s.companies.push(c);statsPlay("company");return c}
function remove(id){s.companies=s.companies.filter(c=>c.id!==id);s.companies.forEach(c=>{if(c.parent===id)c.parent=null});if(s.opportunity?.company===id)s.opportunity=null;if(selected===id)selected=null}
function validParent(c,p){const seen=new Set([c.id]);while(p){if(seen.has(p.id))return false;seen.add(p.id);p=s.companies.find(x=>x.id===p.parent)}return true}
function acquire(r,price){if(!r||!s.rivals.includes(r)||!spend(price,"Konsernoppkjøp"))return;const level=Math.max(1,Math.floor(Math.sqrt(r.value/F[r.sector][1])));add(r.name,r.sector,Math.min(r.value,price),1,level);s.acquired.push(r.name);s.playerAcquisitions++;s.rivals=s.rivals.filter(x=>x!==r);s.decisions++;close();changed()}
function action(a,raw){
const id=Number(raw),c=s.companies.find(x=>x.id===id),f=c&&F[c.sector],find=n=>s.companies.find(x=>x.id===Number(n));
switch(a){
case "scenario62":modal("Scenarioanalyse",scenario62());return;
case "stress62":if(["5","15","30"].includes(raw))stress62=raw;if($("overlay").style.display==="flex")modal("Scenarioanalyse",scenario62());else render(true);return;
case "planner62":if(c)planner62(c);return;
case "filter62":companyFilter62=["all","review","paused"].includes(raw)?raw:"all";render(true);return;
case "stocksort62":if(["name","change","value"].includes(raw))stockSort62=raw;render(true);return;
case "statsyes":statsSet("yes");return;
case "statsno":statsSet("no");return;
case "uniqueYes64":uniqueSet64("yes");return;
case "uniqueNo64":uniqueSet64("no");return;
case "enter":enter6();return;
case "restorelocal":modal("Gjenopprett lokal kopi",p("Bytt til den lokale kopien som ble lagret før du hentet skylagringen."),()=>{const x=read("empire-v60-before-cloud");if(x){s=normalize(x);s.offline.lastSeen=Date.now();s.offline.pending=false;s.welcomeSeen=true;page="home";selected=null;stockSelected=null;changed();notice("Lokal kopi gjenopprettet.")}});return;
case "welcome":close();page="welcome";render();return;
case "pfrange":if(["6","12","36","all"].includes(raw))portfolioRange=raw;render(true);return;
case "pffilter":if(["all","owned"].includes(raw))portfolioFilter=raw;render(true);return;
case "next":advance();return;
case "sound":s.sound=!s.sound;if(s.sound){soundStart63();soundEffect63("toggle")}else soundStop63();save();render(true);return;
case "soundtest63":soundEffect63("success");notice("Tester musikk og knappelyd.");return;
case "offline63":if(s.offline.enabled){s.offline.enabled=false;changed();return}modal("Delegert drift mellom økter",p("Aktive delegerte selskaper kan tjene eller tape fiktive penger mens spillet er lukket. Maks 48 timer, tilsvarende høyst en halv spillmåned. Driftskostnader og skatt trekkes fra, og kontantreserven beskyttes."),()=>{s.offline.enabled=true;offlineTouch63();changed()});return;
case "offlineReport63":offlineReport63();return;
case "rank63":rankLeague63=s.difficulty;rankOffset63=0;rankModal63();return;
case "rankRefresh63":rankModal63();return;
case "rankLeague63":if(Object.hasOwn(DIFFICULTY,raw)){rankLeague63=raw;rankOffset63=0;rankModal63()}return;
case "rankPage63":rankOffset63=clamp(rankOffset63+(raw==="next"?50:-50),0,1950);rankModal63();return;
case "rankPublish63":modal("Publiser fiktiv konsernscore",p("Når du bekrefter, blir ditt genererte konsernnavn, nettoformue, antall selskaper, spillmåned og vanskelighetsgrad synlig for alle. Ingen ekte navn. Poeng kan være manipulert. Du kan fjerne din score fra denne enheten; behold nettleserdataene."),rankPublish63);return;
case "rankWithdraw63":modal("Fjern min score",p("Fjerner din publiserte score. Du kan publisere på nytt senere."),rankWithdraw63);return;
case "batch":modal("Spill inntil tre måneder",p("Spillet avslutter opptil tre måneder. Det stopper før neste måned ved underskudd, lave kontanter, betalingsstans eller et nytt tilbud. Du beholder kontrollen."),advanceBatch);return;
case "board":board();return;
case "medals":medalFilter="all";medals();return;
case "medalfilter":medalFilter=raw;medals();return;
case "hq":hqModal();return;
case "hqselect":if(HQ[id]&&s.record>=HQ[id][0]){s.hq=id;changed();hqModal()}return;
case "hqcountry":if(LAND[id]&&(id===0||s.companies.some(c=>c.country===id))){s.hqCountry=id;changed();hqModal()}return;
case "mapregion":worldRegion=raw;render(true);return;
case "mapcountry":if(LAND[id])modal(FLAGS[id]+" "+LAND[id][0],row("Etterspørselsfaktor",LAND[id][1].toFixed(2)+" ×")+row("Flyttekostnad",money(LAND[id][2]))+p("Flytting analyseres fra hvert selskap. Etterspørsel alene garanterer ikke økt resultat.")+s.companies.filter(c=>c.country===id).map(c=>card(heading(esc(c.name))+btn("Administrer","open",c.id,true))).join("")+btn("Mine selskaper","shortcut","owned",true));return;
case "brand":if(c)modal("Merkevare",'<div class="company-heading">'+emblem(c)+'<div><h3>'+esc(c.brand||c.name)+'</h3><small>Visuell identitet · ingen økonomisk effekt</small></div></div>'+btn("Endre merkenavn","brandname",c.id,true)+heading("Velg farge")+'<div class="brand-colors">'+BRAND.map(k=>'<button data-a="brandcolor" data-id="'+c.id+':'+k+'" class="color-choice '+k+'" aria-label="'+k+'">'+(c.brandColor===k?"✓":"")+'</button>').join("")+'</div>');return;
case "brandname":if(c)ask("Merkenavn","Navn (maks 32 tegn)",c.brand||c.name,v=>{c.brand=v.trim().slice(0,32);changed();action("brand",String(c.id))},"text");return;
case "brandcolor":{const [cid,k]=raw.split(":"),x=find(cid);if(x&&BRAND.includes(k)){x.brandColor=k;changed();action("brand",String(x.id))}return}

case "tutorial":case "guideskip":case "guidefinish":s.tutorial=false;s.guideDone=true;s.guideActive=false;close();save();render();return;
case "guidestart":s.guideStep=0;s.guideActive=true;s.guideDone=false;save();render();guideShow();return;
case "guideshow":guideShow();return;
case "guidevisit":guideVisit();return;
case "guidenext":case "guideprev":s.guideStep=clamp(s.guideStep+(a==="guidenext"?1:-1),0,GUIDE.length-1);save();render();guideShow();return;
case "help":helpBook(raw);return;
case "advanced":s.advanced=!s.advanced;render();save();return;
case "difficulty":if(s.month===0&&Object.hasOwn(DIFFICULTY,raw))s.difficulty=raw;break;
case "goto":if(["home","companies","market","bank","profile"].includes(raw)){close();page=raw;selected=null;render()}return;
case "shortcut":close();selected=null;stockSelected=null;if(["owned","new","leaders","contracts","structure"].includes(raw)){page="companies";tab=raw}else{page="market";marketTab=raw}render();return;
case "ctab":tab=raw;selected=null;render();return;
case "mtab":marketTab=raw;stockSelected=null;render();return;
case "open":close();page="companies";tab="owned";selected=id;render();return;
case "back":selected=null;render();return;
case "stock":stockSelected=id;render();return;
case "stockback":stockSelected=null;render();return;
case "advisor":{const x=advice();modal("Din konsernrådgiver",card(heading(esc(x[0]))+p(esc(x[1]))+btn("Undersøk",x[2],x[3]))+row("Kontantreserve",(Math.max(0,s.cash)/Math.max(1,accounts().expenses)).toFixed(1)+" mnd.")+row("Forventet resultat",money(accounts().net)));return}
case "analysis":{const f=F[id],estimate=calc(newCompany("Eksempel",id,-1,f[1]));modal("Markedsanalyse",row("Bransje",f[0])+row("Oppstart",money(f[1]))+row("Forventet omsetning",money(estimate.revenue))+row("Forventet resultat",money(estimate.profit))+p("Estimat før konsernskatt og finansiering. Omsetning avhenger av etterspørsel og kapasitet; driftskostnader trekkes hver måned.")+btn("Etabler","create",id,false,s.cash<f[1]));return}
case "create":{const f=F[id];if(!f)return;const sample=newCompany("Eksempel",id,s.nextId,f[1]);const world={...s,cash:s.cash-f[1],companies:[...s.companies,sample]};modal("Etabler selskap",p("Du investerer spillpenger for å opprette et nytt selskap. Se estimert inntekt og behold en kontantreserve.")+row("Investering",money(f[1]))+forecast(world)+row("Forventet driftsresultat",money(calc(sample,world).profit))+'<label>Selskapsnavn<input id="emp-entry" type="text" value="'+esc(f[0]+" AS")+'"></label>',s.cash<f[1]?null:v=>{if(v.trim()&&spend(f[1],"Etablering")){const x=add(v.trim().slice(0,60),id,f[1]);page="companies";tab="owned";selected=x.id;s.decisions++;changed();window.scrollTo(0,0)}});return}
case "globaldelegate":{const active=!s.delegation,world={...s,delegation:active};decide(active?"Deleger hele konsernet":"Stopp konserndelegering",active?"Alle aktive selskaper får automatisk vedlikehold og produktutvikling. Det forbedrer tilstanden over tid, mot løpende kostnader.":"Selskaper med individuell delegering eller egne driftstiltak beholder dem. Øvrige tiltak stopper.",world,()=>{s.delegation=active;changed()});return}
case "delegate":if(c&&!s.delegation)decideCompany(c,c.delegated?"Stopp delegering":"Deleger daglig drift","Automatisk vedlikehold og produktutvikling, pluss administrasjon. Utstyr og produkter holdes bedre i stand over tid; månedsresultatet kan bli lavere nå.",{delegated:!c.delegated});return;
case "maintenance":if(c)decideCompany(c,c.maintenance?"Stopp vedlikehold":"Fast vedlikehold","Tilfører 3,8 prosentpoeng til utstyrets tilstand hver aktiv måned. Delegering kan fortsatt holde vedlikehold aktivt.",{maintenance:!c.maintenance});return;
case "development":if(c)decideCompany(c,c.development?"Stopp produktutvikling":"Fast produktutvikling","Tilfører 4,8 prosentpoeng til produktrelevansen hver aktiv måned. Delegering kan fortsatt holde utvikling aktiv.",{development:!c.development});return;
case "manager":if(c)decideCompany(c,c.manager?"Fjern direktør":"Ansett direktør","Direktøren tilfører 5,5 prosentpoeng til omsetningsfaktoren og har månedslønn på 1,4 ganger en vanlig ansatts grunnlønn.",{manager:!c.manager});return;
case "pause":if(c)decideCompany(c,c.paused?"Gjenoppta drift":"Sett driften på pause","Under pause stopper omsetningen og det gjenstår 20 % av ordinære driftskostnader og lønn. Selskapet kommer fortsatt til å eldes.",{paused:!c.paused});return;
case "strategies":if(!c)return;modal("Velg strategi",Object.keys(STRATEGIES).map(k=>({key:k,name:STRATEGIES[k],a:calc({...c,strategy:k})})).sort((a,b)=>b.a.profit-a.a.profit).map((v,i)=>card(eyebrow(i===0?"BEST ESTIMERT RESULTAT":"STRATEGI")+heading(v.name)+p(STRATEGY_INFO[v.key])+row("Omsetning",money(v.a.revenue))+row("Månedsresultat",money(v.a.profit))+btn(c.strategy===v.key?"Aktiv":"Velg","strategyset",c.id+":"+v.key,c.strategy===v.key,c.strategy===v.key))).join(""));return;
case "strategyset":{const [cid,k]=raw.split(":"),x=find(cid);if(x&&Object.hasOwn(STRATEGIES,k))decideCompany(x,STRATEGIES[k],STRATEGY_INFO[k],{strategy:k});return}
case "upgrade":{if(!c)return;const cost=f[1]*.4*c.level;decideCompany(c,"Utvid selskapet","Økt kapasitet og mulig etterspørsel, men også høyere kostnader. Kapasiteten gir bare mer salg når kunder faktisk etterspør produktene.",{level:c.level+1,capital:c.capital+cost,valuation:c.valuation+cost*.7},cost,"Utvidelse",row("Kapasitetsnivå",c.level+" → "+(c.level+1)));return}
case "repair":case "renew":{if(!c)return;const repair=a==="repair",k=repair?"condition":"relevance",cost=repair?f[1]*c.level*(100-c.condition)*.0018:f[2]*c.level*(100-c.relevance)*.007;decideCompany(c,repair?"Reparer utstyr":"Forny produkter",repair?"Bedre utstyr øker produksjonskapasiteten.":"Bedre produktrelevans kan øke etterspørsel og kundelojalitet.",{[k]:100},cost,repair?"Reparasjon":"Produktfornyelse",row(repair?"Utstyr":"Produktrelevans",pct(c[k])+" → 100 %"));return}
case "hire":case "fire":{if(!c||a==="fire"&&!c.staff)return;const hire=a==="hire",n=c.staff+(hire?1:-1);decideCompany(c,hire?"Ansett medarbeider":"Nedbemann","Hver ansatt tilfører 9 prosentpoeng til bemanningsfaktoren. Flere ansatte gir ikke nødvendigvis økt salg hvis etterspørselen er lav.",{staff:n},hire?500:0,hire?"Ansettelse":"Nedbemanning",row("Ansatte",c.staff+" → "+n));return}
case "price":if(c)ask("Prisstrategi","Prisnivå 60–160 (100 = grunnpris)",c.price,v=>{const price=clamp(num(v,100),60,160);decideCompany(c,"Bekreft prisstrategi","En høyere pris kan gi mer per solgte enhet, men lavere etterspørsel. Pris over 115 % svekker også kundelojaliteten over tid.",{price},0,"",row("Prisnivå",pct(c.price)+" → "+pct(price)))});return;
case "marketing":if(c)ask("Markedsføring","Månedsbudsjett i kr, maks "+money(f[2]*2),c.marketing,v=>{const marketing=clamp(num(v),0,f[2]*2);decideCompany(c,"Bekreft markedsføring","Kan øke etterspørsel og styrke lojalitet. Det valgte budsjettet trekkes hver måned.",{marketing},0,"",row("Budsjett per måned",money(c.marketing)+" → "+money(marketing)))});return;
case "research":if(c&&c.research<20)decideCompany(c,"Invester i forskning","Øker produktrelevans med opptil 15 prosentpoeng og etterspørselsfaktoren med 2,5 prosentpoeng per nivå, opptil 45 %. Forskning gir også løpende utgifter.",{research:c.research+1,relevance:Math.min(100,c.relevance+15)},f[1]*.15,"Forskning",row("Forskningsnivå",c.research+" → "+(c.research+1))+row("Produktrelevans",pct(c.relevance)+" → "+pct(Math.min(100,c.relevance+15))));return;
case "department":{const [cid,k]=raw.split(":"),x=find(cid);if(x&&Object.hasOwn(DEPT_INFO,k)&&x[k]<20)decideCompany(x,"Utvikle avdeling",DEPT_INFO[k]+" Oppgraderingen øker også administrasjonskostnaden.",{[k]:x[k]+1},F[x.sector][1]*.12*x[k],"Avdelingsutvikling",row("Nivå",x[k]+" → "+(x[k]+1)));return}
case "country":if(c)modal("Velg nytt marked",p("Du flytter hele selskapet til et nytt land. En høyere etterspørselsfaktor gir ikke nødvendigvis mer salg dersom kapasiteten er for lav. Lojalitet og konkurranse endres.")+LAND.map((l,i)=>{const {after,world}=companyWorld(c,{country:i,loyalty:i===c.country?c.loyalty:Math.max(40,c.loyalty-15)},i===c.country?0:l[2]);return card(iconTitle("estate",FLAGS[i]+" "+l[0])+row("Etterspørselsfaktor",l[1].toFixed(2)+" ×")+row("Flyttekostnad",money(i===c.country?0:l[2]))+compare("Estimert driftsresultat",calc(c).profit,calc(after,world).profit)+btn(i===c.country?"Nåværende marked":"Analyser flytting","move",c.id+":"+i,true,c.country===i))}).join(""));return;
case "move":{const [cid,lid]=raw.split(":").map(Number),x=find(cid);if(x&&LAND[lid]&&x.country!==lid){const loyalty=Math.max(40,x.loyalty-15);decideCompany(x,"Flytt til "+LAND[lid][0],"Dette erstatter dagens marked, ikke en ny virksomhet. Markedsfaktoren og lokal konkurranse endres. Kundelojaliteten kan falle ved bytte.",{country:lid,loyalty},LAND[lid][2],"Internasjonal ekspansjon",row("Land",LAND[x.country][0]+" → "+LAND[lid][0])+row("Etterspørselsfaktor",LAND[x.country][1]+" × → "+LAND[lid][1]+" ×")+row("Kundelojalitet",pct(x.loyalty)+" → "+pct(loyalty)))}return}
case "parent":if(c)modal("Konsernstruktur",p("Dette flytter selskapet i konsernets organisasjonskart. Det påvirker ikke eierskap eller månedsresultat direkte.")+btn("Direkte under holdingselskapet","parentset",c.id+":0",true)+s.companies.filter(x=>validParent(c,x)).map(x=>card(btn(esc(x.name),"parentset",c.id+":"+x.id,true))).join(""));return;
case "parentset":{const [cid,pid]=raw.split(":").map(Number),x=find(cid),p=find(pid);if(x&&(pid===0||(p&&validParent(x,p))))x.parent=pid||null;close();break}
case "merge":{if(!c)return;const targets=s.companies.filter(x=>x!==c&&x.sector===c.sector&&x.country===c.country&&x.ownership===1&&c.ownership===1&&!x.listed&&!c.listed);modal("Fusjon",p("Krever to heleide, unoterte selskaper i samme bransje og land. Fusjonen koster 2,5 % av samlet selskapsverdi. Du beholder én virksomhet med samlet kapasitet, ansatte og mulige kostnadssynergier.")+(targets.length?targets.map(x=>card(heading(esc(x.name))+row("Fusjonskostnad",money((c.valuation+x.valuation)*.025))+btn("Analyser fusjon","mergeconfirm",c.id+":"+x.id))).join(""):p("Ingen selskaper oppfyller fusjonskravene akkurat nå.")));return}
case "mergeconfirm":{const [a,b]=raw.split(":").map(Number),x=find(a),y=find(b);if(!x||!y||x===y||x.sector!==y.sector||x.country!==y.country||x.ownership!==1||y.ownership!==1||x.listed||y.listed)return;const cost=(x.valuation+y.valuation)*.025,z=mergedCompany(x,y),world={...s,cash:s.cash-cost,companies:s.companies.filter(c=>c!==y).map(c=>c===x?z:c)};decide("Fusjoner selskapene","Navnet, strategien og innstillingene til "+esc(x.name)+" beholdes. "+esc(y.name)+" fjernes; historiske selskapsresultater starter på nytt. Eventuelle datterselskaper under den fjernede virksomheten flyttes direkte under holding.",world,()=>{if(!spend(cost,"Fusjon"))return;Object.assign(x,z);remove(y.id);selected=x.id;s.decisions++;changed()},row("Samlet driftsresultat før",money(calc(x).profit+calc(y).profit))+row("Driftsresultat etter",money(calc(z,world).profit))+row("Kapasitetsnivå",x.level+" + "+y.level+" = "+z.level)+row("Ansatte",z.staff)+row("Synergi",pct(z.synergy*100))+row("Selskaper",s.companies.length+" → "+(s.companies.length-1)));return}
case "sellcompany":{if(!c)return;const price=c.valuation*c.ownership*.93,world={...s,cash:s.cash+price,companies:s.companies.filter(x=>x!==c)};decide("Selg "+c.name,"Du mottar 93 % av verdien på din eierandel. Selskapet forsvinner fra konsernet og du mister framtidige inntekter og kostnader fra det.",world,()=>{s.cash+=price;log("Selskapssalg",price);remove(id);changed()},row("Netto salgspris",money(price)));return}
case "sellstake":if(c)ask("Selg eierandel","Prosentpoeng",10,v=>{const n=num(v)/100;if(n<=0||n>c.ownership){notice("Ugyldig eierandel.");return}const price=c.valuation*n*.93,ownership=c.ownership-n,world={...s,cash:s.cash+price,companies:s.companies.map(x=>x===c?{...c,ownership}:x).filter(x=>x.ownership>=.000001)};decide("Bekreft salg av eierandel","Du får 93 % av verdien på andelen. Din andel av fremtidige inntekter og kostnader blir mindre.",world,()=>{s.cash+=price;c.ownership=ownership;log("Eierandel solgt",price);if(c.ownership<.000001)remove(c.id);changed()},row("Eierandel",pct(c.ownership*100)+" → "+pct(ownership*100)))});return;
case "buystake":if(c)ask("Kjøp eierandel","Prosentpoeng",5,v=>{const n=num(v)/100;if(!(n>0&&n<=1-c.ownership+.000001)){notice("Ugyldig eierandel.");return}const ownership=Math.min(1,c.ownership+n),cost=c.valuation*(ownership-c.ownership)*1.07;decideCompany(c,"Bekreft kjøp av eierandel","Du betaler 107 % av verdien på andelen. Din andel av selskapets fremtidige inntekter og kostnader blir større.",{ownership},cost,"Eierandel",row("Eierandel",pct(c.ownership*100)+" → "+pct(ownership*100)))});return;
case "ipo":if(c&&!c.listed&&c.age>=12&&c.valuation>=100000&&c.ownership>=.7){const proceeds=c.valuation*.2*.93,ownership=c.ownership-.2,world={...s,cash:s.cash+proceeds,companies:s.companies.map(x=>x===c?{...c,ownership,listed:true}:x)};decide("Børsnotering","Du selger 20 prosentpoeng av selskapet til fiktive aksjonærer og mottar 93 % av andelens verdi. Selskapet blir børsnotert og du mottar en mindre andel av resultatet.",world,()=>{s.cash+=proceeds;c.ownership=ownership;c.listed=true;log("Børsnotering",proceeds);changed()},row("Eierandel",pct(c.ownership*100)+" → "+pct(ownership*100)));}return;
case "buy":case "sellstock":{const t=s.stocks[id],buy=a==="buy";ask(buy?"Kjøp aksjer":"Selg aksjer","Antall",1,v=>{const n=Number(v);if(!Number.isSafeInteger(n)||n<=0){notice("Skriv inn et positivt heltall.");return}if(buy){if(!spend(n*t.price*1.005,"Aksjekjøp"))return;ensurePortfolio().invested+=n*t.price*1.005;t.shares+=n}else{if(n>t.shares){notice("Ikke nok aksjer.");return}ensurePortfolio().invested-=n*t.price*.995;t.shares-=n;s.cash+=n*t.price*.995;log("Aksjesalg",n*t.price*.995)}statsPlay("stock");changed()});return}
case "estatebuy":{const f=PROPERTY[id];if(!f)return;const property={type:id,value:f[1],occupancy:.85,condition:100,maintenance:false},world={...s,cash:s.cash-f[1],properties:[...s.properties,property]};decide("Kjøp "+f[0],"Eiendommen gir månedlig leieinntekt, avhengig av belegg og tilstand. Markedsverdien kan endres.",world,()=>{if(spend(f[1],"Eiendomskjøp")){s.properties.push(property);statsPlay("estate");changed()}},row("Startbelegg","85 %")+row("Estimert leie",money(f[2]*.85))+row("Månedlige kostnader",money(f[3])));return}
case "propertymaintenance":{const p=s.properties[id];if(!p)return;const after={...p,maintenance:!p.maintenance},world={...s,properties:s.properties.map((x,i)=>i===id?after:x)};decide(after.maintenance?"Start eiendomsvedlikehold":"Stopp eiendomsvedlikehold","Vedlikehold tilfører 2,2 prosentpoeng til tilstanden hver måned (normal slitasje er 1,5). Månedlig kostnad er 0,15 % av eiendommens markedsverdi.",world,()=>{Object.assign(p,after);changed()});return}
case "renovate":{const p=s.properties[id];if(!p)return;if(p.condition>=99&&p.occupancy>=.99){notice("Eiendommen er allerede i god stand.");return}const cost=p.value*.05,after={...p,condition:Math.min(100,p.condition+25),occupancy:Math.min(1,p.occupancy+.1)},world={...s,cash:s.cash-cost,properties:s.properties.map((x,i)=>i===id?after:x)};decide("Moderniser eiendom","Øker tilstanden og normalt leieinntekten gjennom bedre belegg.",world,()=>{if(spend(cost,"Modernisering")){Object.assign(p,after);changed()}},row("Tilstand",pct(p.condition)+" → "+pct(after.condition))+row("Belegg",pct(p.occupancy*100)+" → "+pct(after.occupancy*100)));return}
case "sellestate":{const p=s.properties[id];if(!p)return;const price=p.value*.95,world={...s,cash:s.cash+price,properties:s.properties.filter((_,i)=>i!==id)};decide("Selg eiendom","Du får 95 % av nåværende markedsverdi. Leieinntekten og eiendommens videre driftskostnader forsvinner.",world,()=>{s.cash+=price;log("Eiendomssalg",price);s.properties.splice(id,1);statsPlay("estate");changed()},row("Salgspris",money(price)));return}
case "executive":case "dismiss":{const e=LEADERS[id],hire=a==="executive";if(!e||hire===s.leaders.includes(id))return;const world={...s,cash:s.cash-(hire?e[2]:0),leaders:hire?[...s.leaders,id]:s.leaders.filter(i=>i!==id)};decide(hire?"Rekrutter "+e[0]:"Avslutt arbeidsforhold",LEADER_INFO[e[1]]+" Bonusen "+(hire?"legges til":"fjernes")+".",world,()=>{if(hire&&!spend(e[2],"Rekruttering"))return;s.leaders=world.leaders;changed()},row("Månedslønn",hire?"+ "+money(e[3]):"− "+money(e[3])));return}
case "contract":{const o=CONTRACTS[id];if(!o||s.contracts.some(c=>c.name===o[0]))return;if(revenue()<o[4]+sum(s.contracts,c=>c.requirement)){notice("Utilstrekkelig omsetning.");return}const contract={name:o[0],income:o[2],remaining:o[3],requirement:o[4]},world={...s,cash:s.cash-o[1],contracts:[...s.contracts,contract]};decide("Inngå forretningsavtale","Avtalen gir en månedlig inntekt så lenge du har nok omsetning. Synker omsetningen, reduseres utbetalingen forholdsmessig.",world,()=>{if(spend(o[1],"Kontrakt")){s.contracts.push(contract);changed()}},row("Maksimal månedsinntekt",money(o[2]))+row("Varighet",o[3]+" måneder")+row("Omsetningskrav",money(o[4])));return}
case "event":{const e=s.event;if(!e)return;modal("Oppkjøpstilbud",row("Bransje",F[e.sector][0])+row("Pris",money(e.price))+actions(btn("Kjøp 100 %","eventbuy",100),btn("Kjøp 51 %","eventbuy",51),btn("Avslå","eventreject","",true)));return}
case "eventbuy":{const e=s.event;if(!e||![51,100].includes(id))return;const cost=e.price*id/100,x=newCompany("Venture "+s.nextId+" AS",e.sector,s.nextId,e.price,id/100),world={...s,cash:s.cash-cost,companies:[...s.companies,x]};decide("Bekreft oppkjøp","Du kjøper en fiktiv virksomhet. Din eierandel avgjør hvilken andel av selskapets inntekter, kostnader og verdi som inngår i konsernet.",world,()=>{if(spend(cost,"Oppkjøp")){add(x.name,e.sector,e.price,id/100);s.event=null;changed()}},row("Eierandel",pct(id))+row("Bransje",F[e.sector][0]));return}
case "eventreject":s.event=null;close();break;
case "opportunity":{const o=s.opportunity,x=o&&find(o.company);if(!x){s.opportunity=null;changed();return}const patch={relevance:Math.min(100,x.relevance+20),loyalty:Math.min(100,x.loyalty+10)}, {after,world}=companyWorld(x,patch,o.cost);decide("Strategisk investering","Produktlanseringen styrker produktrelevans og kundelojalitet, opptil 100 %.",world,()=>{if(spend(o.cost,"Produktlansering")){Object.assign(x,patch);s.opportunity=null;changed()}},row("Produktrelevans",pct(x.relevance)+" → "+pct(after.relevance))+row("Kundelojalitet",pct(x.loyalty)+" → "+pct(after.loyalty)),x,after);return}
case "acquire":{const r=s.rivals[id];if(!r)return;modal("Oppkjøp av "+r.name,row("Markedsverdi",money(r.value))+row("Selgerens pris",money(r.value*1.2))+p("Fast pris kan godtas. Ved forhandling varierer selgerens minstepris med omdømme og et tilfeldig intervall. Du kan forhandle én gang per måned.")+actions(btn("Godta","acquirefull",id,false,s.cash<r.value*1.2),btn("Forhandle","negotiate",id,true,s.lastNegotiation===s.month)));return}
case "acquirefull":{const r=s.rivals[id];if(r){const price=r.value*1.2,x=newCompany(r.name,r.sector,s.nextId,Math.min(r.value,price),1,Math.max(1,Math.floor(Math.sqrt(r.value/F[r.sector][1])))),world={...s,cash:s.cash-price,companies:[...s.companies,x]};decide("Bekreft konsernoppkjøp","Konkurrenten fjernes fra rangeringen. Du får én ny virksomhet i dens hovedbransje; antallet virksomheter i rangeringen overføres ikke enkeltvis.",world,()=>acquire(r,price),row("Kapasitetsnivå",x.level)+row("Selskapsverdi",money(x.valuation)));}return}
case "negotiate":{const r=s.rivals[id];if(!r||s.lastNegotiation===s.month)return;ask("Forhandling","Ditt tilbud",Math.round(r.value*1.08),v=>{const offer=num(v);if(offer<=0||offer>s.cash){notice("Ugyldig tilbud.");return}const low=r.value*(1.02-s.reputation*.0005),high=r.value*(1.15-s.reputation*.0005),chance=clamp((offer-low)/(high-low),0,1),x=newCompany(r.name,r.sector,s.nextId,Math.min(r.value,offer),1,Math.max(1,Math.floor(Math.sqrt(r.value/F[r.sector][1]))));modal("Bekreft forhandling",p("Selgerens minstepris trekkes tilfeldig mellom grensene nedenfor. Omdømme påvirker intervallet. Ved avslag betaler du ingenting, men må vente til neste måned før du kan forhandle igjen.")+row("Tilbud",money(offer))+row("Minsteprisens intervall",money(low)+" – "+money(high))+row("Beregnet sannsynlighet for aksept",pct(chance*100))+forecast({...s,cash:s.cash-offer,companies:[...s.companies,x]})+p("Analysen viser konsekvensen hvis tilbudet godtas."),()=>{s.lastNegotiation=s.month;if(offer>=r.value*(1.02+rand(0,.13)-s.reputation*.0005)){acquire(r,offer);notice("Tilbudet ble akseptert.")}else{changed();notice("Tilbudet ble avslått. Prøv neste måned.")}})});return}
case "loan":ask("Bedriftslån","Maks "+money(credit()),Math.min(1000,credit()),v=>{const n=Math.floor(num(v));if(!(n>0&&n<=credit())){notice("Beløpet overstiger kredittrammen.");return}const world={...s,cash:s.cash+n,debt:s.debt+n};decide("Bekreft bedriftslån","Lånet øker kontanter og gjeld like mye. Nettoformuen er uendret ved utbetaling, men renter reduserer senere resultater.",world,()=>{s.cash+=n;s.debt+=n;log("Lån",n);changed()},row("Gjeld etter lånet",money(world.debt))+row("Årlig rente",pct(interest()*100))+row("Ekstra renter per måned",money(n*interest()/12)))});return;
case "repay":ask("Nedbetaling","Beløp",Math.max(0,Math.min(s.cash,s.debt)),v=>{const n=Math.floor(num(v));if(!(n>0&&n<=s.cash&&n<=s.debt)){notice("Ugyldig beløp.");return}const world={...s,cash:s.cash-n,debt:s.debt-n};decide("Bekreft nedbetaling","Kontanter og gjeld reduseres like mye. Du får lavere månedlige rentekostnader.",world,()=>{s.cash-=n;s.debt-=n;log("Nedbetaling",-n);changed()},row("Gjeld etter nedbetaling",money(world.debt))+row("Sparte renter per måned",money(n*interest()/12)))});return;
case "recover":if(s.cash>=0&&wealth()>0){s.bankrupt=false;s.lossMonths=0}else notice("Gjenopprett positiv kontantbeholdning og nettoformue.");break;
case "career":modal("Din karriere",CAREER.map(([v,n])=>row(n,s.record>=v?"Oppnådd":money(v))).join("")+btn("Se alle samlermerker","medals","",true)+card(heading("Spillets hovedmål")+row("Nettoformue",money(50000000000))+row("Selskaper","Minst 15")+row("Global rangering","Førsteplass")+row("Drift","Positivt resultat")+row("Gjeld","Under 25 % av eiendeler")+p(s.completed?"Imperiet er fullført!":"Karrieren fortsetter.")));return;
case "quarters":modal("Kvartalsrapporter",s.quarterReports.length?s.quarterReports.map(q=>card(heading(esc(q.date))+row("Inntekter",money(q.income))+row("Nettoresultat",money(q.net))+row("Nettoformue",money(q.wealth))+row("Rangering",q.rank+". plass"))).join(""):p("Første rapport kommer etter tre spillmåneder."));return;
case "rename":ask("Konsernnavn","Navn",s.name,v=>{if(v.trim())s.name=v.trim().slice(0,60);changed()},"text");return;
case "export":modal("Sikkerhetskopi",p("Last ned sikkerhetskopien eller kopier teksten. Den kan importeres på en annen enhet.")+'<textarea id="emp-backup" rows="9" readonly>'+esc(JSON.stringify(s))+'</textarea>'+actions(btn("Last ned","download"),btn("Kopier","copy","",true)));return;
case "download":{const link=document.createElement("a"),url=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:"application/json"}));link.href=url;link.download="Crown-of-Capital-sikkerhetskopi.json";document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
case "copy":{const field=$("backup");if(navigator.clipboard?.writeText){navigator.clipboard.writeText(field.value).then(()=>notice("Sikkerhetskopien er kopiert.")).catch(()=>{field.select();notice("Merk teksten og velg Kopier.")})}else{field.select();notice("Merk teksten og velg Kopier.")}return}
case "import":modal("Importer spill",p("Lim inn sikkerhetskopien eller velg en JSON-fil.")+'<textarea id="emp-entry" rows="9"></textarea><input id="emp-file" type="file" accept=".json,application/json">',v=>{try{const x=JSON.parse(v);if(!Array.isArray(x.companies)||!Number.isFinite(x.cash))throw Error();s=normalize(x);s.offline.lastSeen=Date.now();s.offline.pending=false;page="home";selected=null;stockSelected=null;changed();notice("Spillet er importert.")}catch(e){notice("Ugyldig sikkerhetskopi.")}});$("file").addEventListener("change",async e=>{const file=e.target.files[0];if(file){try{$("entry").value=await file.text()}catch(err){notice("Kunne ikke lese filen.")}}});return;
case "reset":modal("Nytt spill",p("Vil du starte på nytt med 10 000 kr? Eksporter først dersom du vil beholde progresjonen."),()=>{s=fresh();s.welcomeSeen=true;page="home";tab="owned";selected=null;stockSelected=null;changed();window.scrollTo(0,0);guideShow()});return;
case "close":close();return;
case "confirm":{const cb=callback,v=$("entry")?.value||"";close();if(cb)cb(v);return}
default:return}
changed()}
// 6.3: local delegated operations, sound, and opt-in fictional rankings.
const HOUR63=3600000;
function normalizeOffline63(o){return {enabled:o?.enabled===true,lastSeen:Math.max(0,num(o?.lastSeen,Date.now())),reports:arr(o?.reports).filter(r=>r&&Number.isFinite(r.net)&&Array.isArray(r.companies)).slice(0,20),total:num(o?.total),pending:o?.pending===true}}
function offlineCandidates63(){return s.companies.filter(c=>delegated(c)&&!c.paused)}
function offlineTouch63(){if(s.offline)s.offline.lastSeen=Math.max(s.offline.lastSeen,Date.now())}
function settleOffline63(now=Date.now()){
 const o=s.offline;if(!o)return false;
 const elapsed=now-o.lastSeen;if(elapsed<=0)return false;
 const disk=read(KEY);if(disk?.offline?.lastSeen>o.lastSeen){o.lastSeen=disk.offline.lastSeen;return false}
 if(!o.enabled||elapsed<300000||s.bankrupt||!offlineCandidates63().length){o.lastSeen=now;return false}
 const previous=JSON.stringify(s),hours=Math.min(48,elapsed/HOUR63),rate=hours/96;
 const eligible=offlineCandidates63(),a=accounts(),operating=eligible.map(c=>{const x=calc(c);return {id:c.id,name:c.name,rev:x.revenue*c.ownership*rate,cost:(x.revenue-x.profit)*c.ownership*rate}});
 const shared=(a.leaders+a.interest+a.headquarters+a.overdraft)*rate*eligible.length/Math.max(1,s.companies.length);
 const planned=sum(operating,r=>r.cost)+shared,reserve=Math.max(500,a.expenses*.25);
 const fraction=planned>0?clamp((s.cash-reserve)/planned,0,1):1;
 const revenue=sum(operating,r=>r.rev)*fraction,cost=sum(operating,r=>r.cost)*fraction,overhead=shared*fraction,tax=Math.max(0,revenue-cost-overhead)*.22,net=revenue-cost-overhead-tax;
 if(!Number.isFinite(net)){o.lastSeen=now;return false}
 const d=DIFFICULTY[s.difficulty];eligible.forEach(c=>{c.condition=clamp(c.condition+(3.8-2.8*d.wear)*rate*fraction,15,100);c.relevance=clamp(c.relevance+(4.8-([1,11,13].includes(c.sector)?3.6:2.2)*d.wear)*rate*fraction,12,100)});
 s.cash+=net;o.total+=net;o.lastSeen=now;o.pending=true;
 o.reports.unshift({at:now,hours,elapsed:elapsed/HOUR63,fraction,revenue,cost,overhead,tax,net,companies:operating.map(r=>({name:r.name,net:(r.rev-r.cost)*fraction}))});o.reports=o.reports.slice(0,20);
 log("Delegert drift mellom økter",net);
 if(!save()){s=JSON.parse(previous);return false}return true;
}
function offlineCard63(){const o=s.offline,n=offlineCandidates63().length,latest=o.reports[0];return card(eyebrow("DELEGERT DRIFT")+heading(o.enabled?"Drift mellom økter er på":"Drift mellom økter")+grid(stat("Aktive delegerte",n),metric("Samlet resultat mellom økter",o.total))+p(!n?"Deleger minst ett aktivt selskap under Konsern.":o.enabled?"Driften er begrenset til 48 timer per fravær. Spillet går ikke videre til neste måned.":"Velg om delegerte selskaper skal fortsette i begrenset omfang når du er borte.")+(latest?row("Siste rapport",money(latest.net)):"")+actions(btn(o.enabled?"Slå av offline-drift":"Slå på offline-drift","offline63","",true,!n&&!o.enabled),btn("Driftsrapporter","offlineReport63","",true,!latest)))}
function offlineReport63(){const reports=s.offline.reports;if(!reports.length){modal("Driftsrapporter",p("Ingen rapporter ennå."));return}
 s.offline.pending=false;save();
 modal("Drift siden sist",reports.map((r,i)=>card(eyebrow(i===0?"SISTE RAPPORT":new Date(r.at).toLocaleDateString("nb-NO"))+heading((r.net>=0?"+":"")+money(r.net))+row("Fravær",r.elapsed.toFixed(1)+" timer")+row("Beregnet drift",r.hours.toFixed(1)+" t × "+Math.round(r.fraction*100)+" %")+row("Omsetning",money(r.revenue))+row("Driftskostnader",money(r.cost))+row("Felleskostnader",money(r.overhead))+row("Skatt",money(r.tax))+p(r.fraction<1?"Driften ble begrenset for å bevare kontantreserven.":"Vedlikehold og produktfornyelse er inkludert.")+'<details><summary>Selskapenes resultat før felleskostnader og skatt</summary>'+r.companies.map(c=>row(esc(c.name),money(c.net))).join("")+'</details>',i===0)).join("")+p("Ingen måneder, aksjer, avtaler eller markedspriser ble endret."));
}
let audio63=null,bank63=null,bankLoading63=false,music63=null,activeFx64=null;
function stopFx64(){if(activeFx64){try{activeFx64.stop()}catch(_){}activeFx64=null}}
function soundStop63(){stopFx64();if(music63){try{music63.pause()}catch(_){}}}
function soundStart63(){if(!s.sound||document.hidden)return;try{
 const AC=window.AudioContext||window.webkitAudioContext;if(AC&&!audio63)audio63=new AC();if(audio63?.state==="suspended"||audio63?.state==="interrupted")audio63.resume().catch(()=>{});
 if(audio63&&!bank63&&!bankLoading63){bankLoading63=true;fetch("./effects.mp3").then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(b=>audio63.decodeAudioData(b)).then(b=>bank63=b).catch(()=>{}).finally(()=>bankLoading63=false)}
 if(typeof Audio!=="undefined"){if(!music63){music63=new Audio("./soundtrack.mp3");music63.loop=true;music63.preload="auto"}music63.volume=s.musicLevel;if(s.musicLevel>0&&music63.paused)music63.play().catch(()=>{});else if(s.musicLevel===0)music63.pause()}
 }catch(_){}}
function soundEffect63(kind="click"){if(!s.sound||document.hidden)return;try{soundStart63();if(!s.effectsLevel||!audio63)return;
 const gain=audio63.createGain();gain.gain.value=s.effectsLevel*.68;gain.connect(audio63.destination);let src;stopFx64();
 if(bank63){const slice={click:[0,.19],nav:[.75,.20],success:[1.5,.50],next:[2.25,.58],toggle:[3,.23],error:[3.75,.22]}[kind]||[0,.19];src=audio63.createBufferSource();src.buffer=bank63;src.connect(gain);src.start(0,slice[0],slice[1]);}
 else{src=audio63.createOscillator();src.type=kind==="error"?"triangle":"sine";const tones={click:570,nav:430,success:880,next:720,toggle:640,error:180},f=tones[kind]||570,t=audio63.currentTime;src.frequency.setValueAtTime(f,t);src.frequency.exponentialRampToValueAtTime(f*(kind==="error"?.65:kind==="success"?1.25:.74),t+.075);gain.gain.setValueAtTime(s.effectsLevel*.14,t);gain.gain.exponentialRampToValueAtTime(.001,t+.09);src.connect(gain);src.start();src.stop(t+.10)}
 activeFx64=src;src.onended=()=>{try{src.disconnect();gain.disconnect()}catch(_){}if(activeFx64===src)activeFx64=null}
 }catch(_){}}
function soundCard63(){return card(heading("Lydstudio")+row("Lyd",s.sound?"På":"Av")+btn(s.sound?"Slå av lyd":"Slå på lyd","sound","",true)+'<label class="sound-slider">Bakgrunnsmusikk <input id="emp-music-level" type="range" min="0" max="100" value="'+Math.round(s.musicLevel*100)+'"></label><label class="sound-slider">Knappelyder <input id="emp-effect-level" type="range" min="0" max="100" value="'+Math.round(s.effectsLevel*100)+'"></label>'+btn("Test lyd","soundtest63","",true,!s.sound)+p("Lyd er frivillig og stopper når spillet ikke er synlig."))}
const RANKKEY63="empire-rank63-device";
let rankBusy63=false,rankLeague63=null,rankOffset63=0,rankRequest63=0;
const RANKNAMES63=["Aurora","Nordlys","Fjord","Eik","Horisont","Atlas","Orion","Nova","Solstice","Meridian"];
function rankIdentity63(create=false){let x=read(RANKKEY63);if(x&&/^[a-f0-9]{64}$/.test(x.token)&&typeof x.id==="string"&&typeof x.alias==="string"&&RANKNAMES63.some(n=>x.alias.startsWith(n+" Holding · ")))return x;if(!create)return null;
 const bytes=crypto.getRandomValues(new Uint8Array(32)),token=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join(""),id=crypto.randomUUID(),alias=RANKNAMES63[bytes[0]%RANKNAMES63.length]+" Holding · "+id.slice(0,6).toUpperCase();x={id,token,alias};localStorage.setItem(RANKKEY63,JSON.stringify(x));return x}
async function rankApi63(path,body){const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),12000);try{const r=await fetch(STATS_CONFIG.url+"/rest/v1/"+path,{method:body?"POST":"GET",headers:{apikey:STATS_CONFIG.key,"Content-Type":"application/json",Accept:"application/json"},body:body?JSON.stringify(body):undefined,signal:ctl.signal,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"});if(!r.ok)throw Error("Rangering utilgjengelig");return await r.json()}finally{clearTimeout(timer)}}
function rankCard63(){return card(eyebrow("SPILLERKONSERNER")+heading("Spillernes rangering")+p("Se frivillig publiserte fiktive konserner. Separate lister per vanskelighetsgrad. Ingen premier eller ekte penger.")+btn("Åpne spillerrangering","rank63","",true))}
async function rankModal63(){const x=rankIdentity63(),league=rankLeague63||s.difficulty,offset=rankOffset63,request=++rankRequest63;modal("Spillernes rangering",p("Uverifiserte, frivillige øyeblikksbilder fra lokale spill. Kun fiktive konsernnavn, nettoformue, selskapsantall, spillmåned og vanskelighetsgrad vises. Ingen ekte navn eller konto. Publisering er valgfri og kan fjernes fra denne enheten.")+row("Din liga",DIFFICULTY[s.difficulty].name)+actions(...Object.keys(DIFFICULTY).map(k=>btn(DIFFICULTY[k].name,"rankLeague63",k,k!==league)))+(x?row("Ditt fiktive navn",esc(x.alias)):"")+actions(btn("Publiser / oppdater min score","rankPublish63"),x?btn("Fjern min score","rankWithdraw63","",true):"")+btn("Oppdater liste","rankRefresh63","",true)+'<div id="emp-rank-list" role="status">'+p("Henter rangering…")+'</div>');
 try{const rows=await rankApi63("empire_rank63?select=id,alias,wealth,companies,month,difficulty,updated_at&difficulty=eq."+league+"&order=wealth.desc,id.asc&limit=50&offset="+offset),target=$("rank-list");if(!target||request!==rankRequest63)return;
 target.innerHTML=Array.isArray(rows)&&rows.length?rows.map((r,i)=>card(eyebrow((offset+i+1)+". PLASS"+(x?.id===r.id?" · DITT KONSERN":""))+heading(esc(r.alias))+row("Nettoformue",money(r.wealth))+row("Selskaper",num(r.companies))+row("Spillmåneder",num(r.month))+p("Oppdatert "+esc(new Date(r.updated_at).toLocaleDateString("nb-NO"))),x?.id===r.id)).join(""):p(offset?"Ingen flere konserner.":"Ingen publiserte konserner i denne ligaen.");target.innerHTML+=actions(btn("Forrige side","rankPage63","prev",true,offset===0),btn("Neste side","rankPage63","next",true,rows.length<50||offset>=1950));}catch(_){const t=$("rank-list");if(t&&request===rankRequest63)t.textContent="Kunne ikke hente rangeringen. Prøv igjen når du er på nett."}}
async function rankPublish63(){if(rankBusy63)return;rankBusy63=true;try{const x=rankIdentity63(true);const ok=await rankApi63("rpc/empire_rank63_submit",{p_id:x.id,p_token:x.token,p_alias:x.alias,p_wealth:Math.round(clamp(wealth(),-9e15,9e15)),p_companies:clamp(s.companies.length,0,100000),p_month:clamp(s.month,0,120000),p_difficulty:s.difficulty});notice(ok?"Konsernscore publisert.":"Ikke oppdatert. Vent minst 30 sekunder eller prøv senere.");rankModal63()}catch(_){notice("Kunne ikke publisere. Sjekk nettet og prøv igjen.")}finally{rankBusy63=false}}
async function rankWithdraw63(){if(rankBusy63)return;const x=rankIdentity63();if(!x)return;rankBusy63=true;try{const ok=await rankApi63("rpc/empire_rank63_withdraw",{p_id:x.id,p_token:x.token});notice(ok?"Din score er fjernet.":"Ingen score ble fjernet.");rankModal63()}catch(_){notice("Kunne ikke fjerne score. Prøv igjen.")}finally{rankBusy63=false}}

function boot(){
const root62=document.getElementById("empire");root62.addEventListener("input",e=>{if(e.target.id!=="emp-company-query")return;companyQuery62=e.target.value;updateCompanyList62()});root62.addEventListener("change",e=>{if(e.target.id==="emp-company-sort"){companySort62=e.target.value;updateCompanyList62()}if(e.target.id==="emp-music-level"){s.musicLevel=clamp(num(e.target.value)/100,0,1);soundStart63();save()}if(e.target.id==="emp-effect-level"){s.effectsLevel=clamp(num(e.target.value)/100,0,1);soundEffect63("click");save()}});
document.addEventListener?.("visibilitychange",()=>{statsLastClick=null;if(document.hidden){offlineTouch63();save();soundStop63()}else{const done=settleOffline63();if(done){progress();save()}render(true);if(done||s.offline.pending)offlineReport63()}});
window.addEventListener?.("online",()=>{uniqueForget64();uniquePing64(statsPlaying)});
window.addEventListener?.("storage",e=>{if(e.key===STATS_PREF){statsChoice=read(STATS_PREF);render(true)}else if(e.key===UNIQUE_PREF64){render(true)}});
window.addEventListener?.("pagehide",()=>{if(!document.hidden)offlineTouch63();save();soundStop63()});
if(typeof setInterval==="function")setInterval(()=>{if(!document.hidden&&s.offline?.enabled)save()},60000);

document.getElementById("empire").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;statsTouch();flashAction6(b);if(b.dataset.a!=="sound"&&b.dataset.a!=="soundtest63")soundEffect63(b.dataset.page?"nav":b.dataset.a==="close"?"nav":"click");try{if(b.dataset.page){close();page=b.dataset.page;selected=null;stockSelected=null;render()}else if(b.dataset.a){action(b.dataset.a,b.dataset.id)}}catch(err){console.error(err);notice("Spillfeil: "+err.message)}});
const versionLabel=document.querySelector?.("#empire header small");if(versionLabel)versionLabel.textContent="GOLD EDITION · "+VERSION;
settleOffline63();progress();recordPortfolio();render();save();if(s.offline.pending&&page!=="welcome")offlineReport63();
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Frakoblet modus kunne ikke aktiveres.",err));
}
boot();
})();
