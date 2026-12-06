/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clone=o=>o==null?o:JSON.parse(JSON.stringify(o));
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parse=s=>{const p=String(s).split("-").map(Number);return new Date(p[0],(p[1]||1)-1,p[2]||1);};
const addDays=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x;};
const dayDiff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const wdIso=d=>(d.getDay()+6)%7;
const WS=()=>D?D.settings.weekStart:1;
const wdOf=d=>(d.getDay()-WS()+7)%7;
function weekStartOf(d,ws){return addDays(d,-((d.getDay()-ws+7)%7));}
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ucf=s=>s.charAt(0).toUpperCase()+s.slice(1);
function fmtN(v){return new Intl.NumberFormat(L_().loc,{maximumFractionDigits:1}).format(v);}
function fmtU(v,u){const n=fmtN(v);if(!u)return n;return ["$","£","¥"].indexOf(u)>=0?u+n:n+" "+u;}

/* ---------- state ---------- */
const KEY="dreamwalk:v1";
let D=null,DEMO=false,DEMO_DATE=null,CAN_STORE=true,DL=null,DESK=null,IN_CLAUDE=false;
const UI={screen:"welcome",view:"today",selDay:null,wheelMode:"now",bingoEdit:false,editGoal:null,delGoal:0,qMode:null,modal:false,reset:0,pendingImport:null,reviewOpen:false,setupHabits:[0,1,2],setupOwn:[],metric:0,showBackup:false,mOff:0,desk:null,inApp:false,walkAt:null,focusWalk:false,affFlip:null,editVision:null,delVision:null,photoFor:null,showPrompt:false};
const drafts={};
function defYear(){const n=new Date();return n.getMonth()>=9?n.getFullYear()+1:n.getFullYear();}
function todayReal(){return iso(new Date());}
function defaults(year){return{app:"dreamwalk",v:1,created:todayReal(),
 settings:{year:year||defYear(),start:todayReal(),weekStart:1,palette:"dream",theme:"auto",scene:"on"},
 goals:[],steps:{},days:{},habits:[],hlog:{},metrics:[],milestones:{},dates:{},
 bingo:Array.from({length:16},()=>({text:"",done:false})),wheel:Array.from({length:8},()=>({now:null,target:null})),
 identity:["","",""],letter:"",letterSaved:"",reviews:{},
 vision:[],self:"",story:"",ikigai:["","","","",""],aff:{log:{},skip:{}}};}
function normalize(x){
 if(!x||typeof x!=="object")return null;
 const s=x.settings||{},o=Object.assign(defaults(s.year),x);
 o.settings=Object.assign(defaults(s.year).settings,s);delete o.settings.lang;
 ["steps","days","hlog","milestones","dates","reviews"].forEach(k=>{if(!o[k]||typeof o[k]!=="object"||Array.isArray(o[k]))o[k]={};});
 ["goals","habits","metrics"].forEach(k=>{if(!Array.isArray(o[k]))o[k]=[];});
 o.goals=o.goals.filter(g=>g&&g.id).slice(0,3);
 o.metrics.forEach(m=>{if(!m.vals||typeof m.vals!=="object")m.vals={};m.kind=m.kind==="total"?"total":"level";m.start=Number(m.start)||0;m.target=Number(m.target)||0;});
 const b=Array.isArray(o.bingo)?o.bingo:[];o.bingo=Array.from({length:16},(_,i)=>Object.assign({text:"",done:false},b[i]||{}));
 const w=Array.isArray(o.wheel)?o.wheel:[];o.wheel=Array.from({length:8},(_,i)=>Object.assign({now:null,target:null},w[i]||{}));
 const id=Array.isArray(o.identity)?o.identity:[];o.identity=[0,1,2].map(i=>String(id[i]||""));
 o.settings.year=clamp(Number(o.settings.year)||defYear(),2000,2100);o.settings.weekStart=Number(o.settings.weekStart)===0?0:1;
 if(!PALETTES.some(p=>p[0]===o.settings.palette))o.settings.palette="dream";
 o.settings.scene=o.settings.scene==="off"?"off":"on";
 o.vision=(Array.isArray(o.vision)?o.vision:[]).filter(v=>v&&v.id).slice(0,10).map(v=>({id:String(v.id),cat:clamp(Math.round(Number(v.cat))||0,0,VCATS.length-1),text:String(v.text||"").slice(0,200),goal:String(v.goal||""),img:typeof v.img==="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(v.img)?v.img:""}));
 o.self=String(o.self||"").slice(0,300);o.story=String(o.story||"").slice(0,4000);
 const ik=Array.isArray(o.ikigai)?o.ikigai:[];o.ikigai=[0,1,2,3,4].map(i=>String(ik[i]||""));
 if(!o.aff||typeof o.aff!=="object")o.aff={};["log","skip"].forEach(k=>{if(!o.aff[k]||typeof o.aff[k]!=="object"||Array.isArray(o.aff[k]))o.aff[k]={};});
 Object.keys(o.aff.log).forEach(k=>{if(/^\d{4}-\d{2}-\d{2}$/.test(k))o.aff.log[k]=affFor(k);else delete o.aff.log[k];});
 if(["auto","light","dark"].indexOf(o.settings.theme)<0)o.settings.theme="auto";
 return o;}

/* ---------- storage ---------- */
function storageOK(){try{const k="__dbd";localStorage.setItem(k,"1");localStorage.removeItem(k);return true;}catch(e){return false;}}
function loadData(){if(!CAN_STORE)return null;try{const raw=localStorage.getItem(KEY)||localStorage.getItem("firstlight:v1");return raw?normalize(JSON.parse(raw)):null;}catch(e){return null;}}
let saveT=null;
function persistNow(){clearTimeout(saveT);saveT=null;if(DEMO||!D||!CAN_STORE)return;try{localStorage.setItem(KEY,JSON.stringify(D));}catch(e){CAN_STORE=false;toast(t("savefail"));render();}}
function persist(){if(DEMO)return;clearTimeout(saveT);saveT=setTimeout(persistNow,200);}
function commit(){persist();render();}

/* ---------- dates ---------- */
function now(){const n=new Date();if(DEMO&&DEMO_DATE){const d=parse(DEMO_DATE);d.setHours(n.getHours(),n.getMinutes(),n.getSeconds());return d;}return n;}
const todayStr=()=>iso(now());
const Y=()=>D.settings.year;
const yStart=()=>Y()+"-01-01",yEnd=()=>Y()+"-12-31";
const yLen=()=>dayDiff(yStart(),yEnd())+1;
const monthKey=()=>{const td=todayStr();return td<yStart()?Y()+"-01":td>yEnd()?Y()+"-12":td.slice(0,7);};

/* ---------- derived ---------- */
function day(ds){return D.days[ds]||{items:[]};}
function habitsOn(ds){const h=D.hlog[ds];return h?Object.keys(h).filter(k=>h[k]):[];}
function nOf(ds){return (day(ds).items||[]).length+habitsOn(ds).length;}
function activeDays(){const s=new Set();Object.keys(D.days).forEach(k=>{if((D.days[k].items||[]).length)s.add(k);});Object.keys(D.hlog).forEach(k=>{if(habitsOn(k).length)s.add(k);});return Array.from(s).sort();}
let ST=null;
function stats(){if(ST)return ST;const td=todayStr(),list=activeDays().filter(k=>k<=td),set=new Set(list);
 let cur=0,d=parse(td);if(!set.has(td))d=addDays(d,-1);while(set.has(iso(d))){cur++;d=addDays(d,-1);}
 let best=0,run=0,prev=null;list.forEach(k=>{run=(prev&&iso(addDays(parse(prev),1))===k)?run+1:1;if(run>best)best=run;prev=k;});
 const inY=list.filter(k=>k>=yStart()&&k<=yEnd()).length;const elapsed=td<yStart()?0:Math.min(dayDiff(yStart(),td)+1,yLen());
 let stepsDone=0;const pre=td<yStart();list.forEach(k=>{if(pre||k>=yStart()&&k<=yEnd())stepsDone+=(day(k).items||[]).filter(i=>i.s).length;});
 ST={td,list,set,cur,best,inY,elapsed,stepsDone};return ST;}
function goalById(id){return D.goals.find(g=>g.id===id)||null;}
function stepList(){return Object.keys(D.steps).map(id=>Object.assign({id},D.steps[id])).filter(s=>!s.removed&&goalById(s.goal)).sort((a,b)=>(a.o||0)-(b.o||0));}
function loggedOn(ds){return (day(ds).items||[]).filter(i=>i.s).map(i=>i.s);}
function openSteps(ds){const ex=(day(ds).skip||[]).concat(loggedOn(ds));return stepList().filter(s=>!s.done&&ex.indexOf(s.id)<0);}
function pickMain(ds){const open=openSteps(ds);if(!open.length)return null;const star=open.find(s=>s.star);if(star)return star;
 const gs=D.goals;if(!gs.length)return open[0];const k=wdIso(parse(ds))%gs.length;
 for(let i=0;i<gs.length;i++){const g=gs[(k+i)%gs.length],s=open.find(x=>x.goal===g.id);if(s)return s;}return open[0];}
function pickMore(ds,main){const open=openSteps(ds).filter(s=>!main||s.id!==main.id);return D.goals.filter(g=>!main||g.id!==main.goal).map(g=>open.find(s=>s.goal===g.id)).filter(Boolean);}
function habitList(){return D.habits.filter(h=>!h.removed).sort((a,b)=>(a.o||0)-(b.o||0));}
function habitLabel(id){const h=D.habits.find(x=>x.id===id);return h?h.label:"";}
function weekDays(){const n=now(),w=wdOf(n),td=iso(n),c=D&&D.created||"",out=[];for(let i=w;i>=0;i--){const k=iso(addDays(n,-i));if(k>=c||k===td)out.push(k);}return out;}
function weekCount(){return weekDays().reduce((a,k)=>a+(day(k).items||[]).filter(i=>!i.m).length,0);}
function lastActiveBefore(ds){const l=stats().list.filter(k=>k<ds);return l.length?l[l.length-1]:null;}
function isFresh(ds){if(nOf(ds)>0)return false;const la=lastActiveBefore(ds);return !!la&&dayDiff(la,ds)>=3;}
function reviewDue(){const n=now(),w=wdOf(n),ws=iso(weekStartOf(n,WS())),lws=iso(addDays(parse(ws),-7));
 if(UI.reviewOpen)return{key:ws,last:false};
 if(w===6&&!D.reviews[ws])return{key:ws,last:false};
 if(w===0&&!D.reviews[lws]){for(let i=0;i<7;i++)if(nOf(iso(addDays(parse(lws),i))))return{key:lws,last:true};}
 return null;}
function itemLabel(i){if(i.m)return t("manual");const s=i.s&&D.steps[i.s];return i.c&&s&&s.total?i.t+" ("+i.c+"/"+s.total+")":i.t;}
function calList(){return Object.keys(D.dates).map(id=>Object.assign({id},D.dates[id])).filter(e=>!e.removed&&e.date).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.o||0)-(b.o||0));}
function calOn(ds){return calList().filter(e=>e.date===ds);}
function msList(){return Object.keys(D.milestones).map(id=>Object.assign({id},D.milestones[id])).filter(m=>!m.removed).sort((a,b)=>a.month<b.month?-1:a.month>b.month?1:(a.o||0)-(b.o||0));}
function series(m){let run=0;const out=[];let lastV=null;for(let i=1;i<=12;i++){const v=m.vals[pad(i)];const has=typeof v==="number"&&isFinite(v);if(has)run+=v;
  const val=has?(m.kind==="total"?run:v):null;out.push(val);if(val!=null)lastV=val;}
 const st=m.kind==="total"?0:m.start,tp=out.map((_,i)=>st+(m.target-st)*(i+1)/12);
 const pct=m.target!==st&&lastV!=null?Math.round((lastV-st)/(m.target-st)*100):null;return{vals:out,tp,latest:lastV,pct,start:st};}

/* ---------- actions ---------- */
function pop(){const h=document.querySelector(".hero");if(h){h.classList.remove("pop");void h.offsetWidth;h.classList.add("pop");}}
function markDone(id){const s=D.steps[id];if(!s)return;const td=todayStr(),prevS=clone(s),prevD=clone(D.days[td]||null),wasN=nOf(td);
 let c=null;if(s.total){s.count=(s.count||0)+1;c=s.count;if(s.count>=s.total){s.done=true;s.doneAt=td;}}else{s.done=true;s.doneAt=td;}
 const d=D.days[td]||(D.days[td]={items:[]});d.items=(d.items||[]).concat([c!=null?{t:s.text,s:id,c}:{t:s.text,s:id}]);
 if(TM.id===id)stopTimer();commit();setTimeout(pop,30);
 toast(wasN?t("ts_more"):t("ts_first"),t("undo"),()=>{D.steps[id]=prevS;if(prevD)D.days[td]=prevD;else delete D.days[td];commit();toast(t("undone"));});}
function skipStep(id){const td=todayStr(),d=D.days[td]||(D.days[td]={items:[]});d.skip=(d.skip||[]).concat([id]);if(TM.id===id)stopTimer();commit();toast(t("ts_skip"));}
function reopenStep(id){const s=D.steps[id];if(!s)return;s.done=false;s.doneAt=null;if(s.total&&(s.count||0)>=s.total)s.count=s.total-1;commit();}
function removeStep(id){const s=D.steps[id];if(!s)return;s.removed=true;commit();toast(t("ts_step_rm"),t("restore"),()=>{s.removed=false;commit();});}
function starStep(id){const s=D.steps[id];if(!s)return;s.star=!s.star;commit();}
function addSteps(gid,lines,rep){lines=String(lines||"").split(/\n+/).map(x=>x.trim()).filter(Boolean).slice(0,60);if(!lines.length){toast(t("ts_need_step"));return 0;}
 let max=0;Object.keys(D.steps).forEach(k=>{max=Math.max(max,D.steps[k].o||0);});rep=clamp(Math.round(Number(rep)||1),1,365);
 lines.forEach((x,i)=>{const pm=parseMin(x),o={goal:gid,text:pm[0].slice(0,160),o:max+1+i,done:false};if(pm[1]!==5)o.min=pm[1];if(rep>1){o.total=rep;o.count=0;}D.steps[uid("s")]=o;});return lines.length;}
function toggleHabit(hid){const td=todayStr(),wasN=nOf(td),h=D.hlog[td]||(D.hlog[td]={}),was=!!h[hid];if(was)delete h[hid];else h[hid]=1;if(!Object.keys(h).length)delete D.hlog[td];
 commit();toast(was?t("ts_untick"):wasN?t("ts_tick"):t("ts_tick_first"));if(!was&&!wasN)setTimeout(pop,30);}
function markDay(ds){const d=D.days[ds]||(D.days[ds]={items:[]});d.items=(d.items||[]).concat([{m:1}]);commit();}
function unmarkDay(ds){const d=D.days[ds];if(!d)return;d.items=(d.items||[]).filter(i=>!i.m);commit();}
function saveNote(silent){const v=drafts.note;if(v==null)return;const td=todayStr(),d=D.days[td]||(D.days[td]={items:[]});d.note=v.trim().slice(0,280);delete drafts.note;commit();if(!silent)toast(t("saved"));}
function saveReview(key){const g=(drafts["rv-good"]||"").trim(),h=(drafts["rv-hard"]||"").trim(),c=(drafts["rv-change"]||"").trim();if(!g&&!h&&!c){toast(t("rv_empty"));return;}
 ["rv-good","rv-hard","rv-change"].forEach(k=>delete drafts[k]);D.reviews[key]={good:g,hard:h,change:c,at:todayStr()};UI.reviewOpen=false;commit();toast(t("rv_saved"));}

/* ---------- timer ---------- */
const CIRC=2*Math.PI*52;
const TM={id:null,end:0,len:300000,int:null,finished:false,lock:null};
const stepLen=id=>stepMin(D&&D.steps[id])*60000;
function paintTimer(){const el=document.getElementById("timer");if(!el)return;const run=TM.id&&el.dataset.id===TM.id,tot=run?TM.len:stepLen(el.dataset.id);let left=tot;if(run)left=Math.max(0,TM.end-Date.now());
 const s=Math.ceil(left/1000);el.querySelector(".tn").textContent=Math.floor(s/60)+":"+pad(s%60);
 el.querySelector(".tr").style.strokeDashoffset=String(CIRC*(1-left/tot));
 el.querySelector(".tl").textContent=TM.id&&el.dataset.id===TM.id&&left===0?t("t_up"):t("t_min");}
function tick(){if(!TM.id)return;if(Date.now()>=TM.end&&!TM.finished){TM.finished=true;clearInterval(TM.int);relLock();render();toast(t("ts_timer"));}paintTimer();}
function relLock(){try{TM.lock&&TM.lock.release();}catch(e){}TM.lock=null;}
function startTimer(id){if(TM.id===id&&!TM.finished){stopTimer();return;}TM.id=id;TM.len=stepLen(id);TM.end=Date.now()+TM.len;TM.finished=false;clearInterval(TM.int);TM.int=setInterval(tick,250);
 try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>{TM.lock=l;}).catch(()=>{});}catch(e){}render();}
function stopTimer(){clearInterval(TM.int);relLock();TM.id=null;TM.finished=false;render();}

/* ---------- toast ---------- */
let toastT;
function toast(msg,act,fn){const el=$("#toast");el.innerHTML="<span>"+esc(msg)+"</span>"+(act?'<button type="button" id="toast-act">'+esc(act)+"</button>":"");el.hidden=false;
 if(fn)document.getElementById("toast-act").onclick=()=>{el.hidden=true;fn();};clearTimeout(toastT);toastT=setTimeout(()=>{el.hidden=true;},act?7000:3500);}

/* ---------- look ---------- */
function applyLook(){const r=document.documentElement,s=D?D.settings:{palette:"dream",theme:"auto"};
 const viewer=r.getAttribute("data-theme");const m=s.theme==="auto"?(viewer==="dark"||viewer==="light"?viewer:(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")):s.theme;
 r.setAttribute("data-palette",s.palette);r.setAttribute("data-mode",m);
 document.title="Dreamwalk "+(D?Y():defYear());}

/* ---------- backup ---------- */
function backupText(){return JSON.stringify({app:"dreamwalk",v:1,exported:todayReal(),data:D},null,1);}
function readBackup(text){let o;try{o=JSON.parse(text);}catch(e){return null;}if(!o||typeof o!=="object")return null;
 if((o.app==="dreamwalk"||o.app==="firstlight")&&o.data&&o.data.settings)return normalize(o.data);if(o.settings&&o.steps)return normalize(o);return null;}
function downloadBackup(){const name="dreamwalk-"+Y()+"-backup-"+todayReal()+".json",text=backupText();
 if(DL){DL.save({filename:name,data:text}).then(()=>toast(t("bk_dl_ok"))).catch(e=>toast(e&&e.code==="declined"?t("bk_dl_no"):t("bk_dl_fail")));return;}
 if(IN_CLAUDE){toast(t("bk_dl_fail"));UI.showBackup=true;render();return;}
 try{const u=URL.createObjectURL(new Blob([text],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);toast(t("bk_dl_ok"));}
 catch(e){toast(t("bk_dl_fail"));UI.showBackup=true;render();}}
function copyBackup(){const text=backupText();UI.showBackup=true;render();
 try{navigator.clipboard.writeText(text).then(()=>toast(t("bk_copied")),()=>toast(t("bk_copy_fail")));}catch(e){toast(t("bk_copy_fail"));}}
function applyImport(data){if(BUILD.demoOnly)return;DEMO=false;DEMO_DATE=null;D=data;UI.pendingImport=null;UI.modal=false;UI.screen="app";ST=null;persistNow();applyLook();go("today");render();toast(t("bk_ok"));}

/* ---------- app icon (drawn for the desktop app) ---------- */
function appIcon(){try{const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");if(!x)return null;
 const p=(PALETTES.find(q=>q[0]===(D?D.settings.palette:"forest"))||PALETTES[0])[1],m=10,w=256-2*m,r=58;
 x.fillStyle=p[0];x.beginPath();x.moveTo(m+r,m);x.arcTo(m+w,m,m+w,m+w,r);x.arcTo(m+w,m+w,m,m+w,r);x.arcTo(m,m+w,m,m,r);x.arcTo(m,m,m+w,m,r);x.closePath();x.fill();
 for(let i=0;i<25;i++){const cx=56+(i%5)*36,cy=56+Math.floor(i/5)*36;x.beginPath();x.arc(cx,cy,i===17?15:12,0,Math.PI*2);x.globalAlpha=i<=17?1:.3;x.fillStyle=i===17?p[2]:"#F4EFE3";x.fill();}
 x.globalAlpha=1;return c.toDataURL("image/png");}catch(e){return null;}}
