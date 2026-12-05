/* ---------- router + render ---------- */
const VIEWS=["today","vision","year","goals","me"];
function curView(){const h=location.hash.slice(1);return VIEWS.indexOf(h)>=0?h:"today";}
function go(v){try{history.replaceState(null,"","#"+v);}catch(e){}if(location.hash.slice(1)!==v)location.hash=v;UI.view=v;}
let rq=false;
function render(){if(rq)return;rq=true;requestAnimationFrame(()=>{rq=false;renderNow();});}
function renderNow(){ST=null;const ae=document.activeElement,fid=ae&&ae.id,sel=ae&&typeof ae.selectionStart==="number"?[ae.selectionStart,ae.selectionEnd]:null;
 const bar=$("#bar"),top=$("#top"),main=$("#main"),modal=$("#modal");
 if(UI.screen!=="app"||!D){bar.hidden=true;modal.innerHTML="";
  if(UI.screen==="setup"){top.innerHTML="";main.innerHTML=vSetup();}else{const w=vWelcome();top.innerHTML=w.top;main.innerHTML=w.main;}}
 else{bar.hidden=false;UI.view=curView();
  $("#brand").innerHTML=esc(t("my"))+" <span>"+esc(Y())+"</span>";
  const td=todayStr(),cur=stats().cur;$("#yearline").textContent=[td<yStart()?t("yl_before",dayDiff(td,yStart()),Y()):td>yEnd()?t("yl_after",Y()):t("yl_during",dayDiff(yStart(),td)+1,yLen(),Math.round((dayDiff(yStart(),td)+1)/yLen()*100),Y())].concat(cur>1?[t("yl_streak",cur)]:[],[t("yl_done",nOf(td))]).join(" · ");
  $("#tabs").innerHTML=VIEWS.map(v=>`<a class="tab" href="#${v}"${v===UI.view?' aria-current="page"':""}>${esc(t("tab_"+v))}</a>`).join("");
  $("#tabs").setAttribute("aria-label",VIEWS.map(v=>t("tab_"+v)).join(" · "));
  $("#setbtn").setAttribute("aria-label",t("settings"));$("#setbtn").title=t("settings");
  let tb="";if(DEMO&&BUILD.demoOnly)tb+=`<div class="wrap" style="padding-top:12px"><div class="banner"><span>${esc(t("demo_only_b"))}</span>${BUILD.shop?`<a class="btn sm pri" href="${esc(BUILD.shop)}" target="_blank" rel="noopener">${esc(t("demo_buy"))}</a>`:""}</div></div>`;
  else if(DEMO)tb+=`<div class="wrap" style="padding-top:12px"><div class="banner"><span>${esc(t("demo_b"))}</span><button type="button" class="btn sm pri" data-act="exitDemo">${esc(loadData()?t("demo_back"):t("demo_go"))}</button></div></div>`;
  else if(!CAN_STORE)tb+=`<div class="wrap" style="padding-top:12px"><div class="banner"><span>${esc(t("nostore"))}</span><button type="button" class="btn sm" data-act="openSettings">${esc(t("settings"))}</button></div></div>`;
  top.innerHTML=tb;
  main.innerHTML=`<section class="view" aria-label="${esc(t("tab_"+UI.view))}">`+(UI.view==="vision"?vVision():UI.view==="year"?vYear():UI.view==="goals"?vGoals():UI.view==="me"?vMe():vToday())+`</section>`;
  modal.innerHTML=UI.modal?vSettings():"";}
 drawFigs();paintTimer();placeDay();placeWalker();
 if(UI.focusDay){UI.focusDay=null;const bx=document.querySelector(".daybox");if(bx)bx.focus({preventScroll:true});}
 if(UI.focusDot){const dt=document.querySelector('.d[data-id="'+UI.focusDot+'"]');UI.focusDot=null;if(dt)dt.focus({preventScroll:true});}
 if(fid){const el=document.getElementById(fid);if(el&&el!==document.activeElement){el.focus({preventScroll:true});if(sel&&el.setSelectionRange){try{el.setSelectionRange(sel[0],sel[1]);}catch(e){}}}}}

/* ---------- screens ---------- */
function startDemo(){const keep=D?{palette:D.settings.palette,theme:D.settings.theme,weekStart:D.settings.weekStart,scene:D.settings.scene}:{palette:"dream",theme:"auto",weekStart:1,scene:"on"};
 const y=D?Y():defYear();persistNow();DEMO=true;DEMO_DATE=y+"-06-16";D=buildSample(y,keep);UI.screen="app";UI.selDay=null;UI.modal=false;applyLook();go("today");render();window.scrollTo(0,0);}
function exitDemo(){if(BUILD.demoOnly)return;DEMO=false;DEMO_DATE=null;D=loadData();UI.modal=false;UI.selDay=null;if(D){UI.screen="app";go("today");}else UI.screen="setup";applyLook();render();window.scrollTo(0,0);}
function finishSetup(){const y=clamp(Number(drafts["s-year"])||defYear(),2000,2100);D=defaults(y);D.settings.weekStart=drafts["s-week"]==="0"?0:1;
 for(let i=0;i<3;i++){const ti=(drafts["sg-title-"+i]||"").trim();if(!ti)continue;const g={id:uid("g"),title:ti.slice(0,120),why:(drafts["sg-why-"+i]||"").trim().slice(0,240),success:"",ifthen:""};D.goals.push(g);addSteps(g.id,drafts["sg-steps-"+i]||"",1);}
 const labels=UI.setupHabits.map(i=>HABIT_PRESETS[i]).concat(UI.setupOwn);labels.slice(0,8).forEach((l,i)=>D.habits.push({id:uid("h"),label:l,o:i+1}));
 Object.keys(drafts).forEach(k=>{if(/^(sg-|s-)/.test(k))delete drafts[k];});
 DEMO=false;UI.screen="app";persistNow();applyLook();go(D.goals.length?"today":"goals");render();window.scrollTo(0,0);}

/* ---------- settings changes ---------- */
function setSetting(key,val){if(!D)return;const s=D.settings;
 if(key==="year"){const y=clamp(Math.round(Number(val))||s.year,2000,2100);s.year=y;if(DEMO)DEMO_DATE=y+"-06-16";}
 else if(key==="weekStart")s.weekStart=Number(val)===0?0:1;
 else if(key==="palette"||key==="theme")s[key]=val;
 else if(key==="scene")s.scene=val==="off"?"off":"on";
 applyLook();commit();if(key==="palette")deskIcon();}
function numParse(v){const x=Number(String(v).replace(/\s| /g,"").replace(",","."));return String(v).trim()!==""&&isFinite(x)?x:null;}

/* ---------- actions map ---------- */
const ACT={
 deskInstall:()=>{if(!DESK||!DESK.install)return;let pr;try{pr=DESK.install.request();}catch(e){toast(t("desk_fail"));return;}
  Promise.resolve(pr).then(r=>{if(r==="installed"){toast(t("desk_ok"));deskState();}else if(r!=="cancelled")toast(t("desk_fail"));}).catch(()=>toast(t("desk_fail")));},
 deskOpen:()=>{if(!deskCanOpen())return;let pr;try{pr=DESK.install.open();}catch(e){toast(t("desk_open_fail"));return;}
  Promise.resolve(pr).then(r=>{if(r==="unavailable"||r==="failed")toast(t("desk_open_fail"));}).catch(()=>toast(t("desk_open_fail")));},
 startSetup:()=>{UI.screen="setup";render();window.scrollTo(0,0);},
 backWelcome:()=>{UI.screen="welcome";render();window.scrollTo(0,0);},
 startDemo:()=>startDemo(), exitDemo:()=>exitDemo(),
 sHabit:i=>{i=Number(i);const k=UI.setupHabits.indexOf(i);if(k>=0)UI.setupHabits.splice(k,1);else if(UI.setupHabits.length+UI.setupOwn.length<8)UI.setupHabits.push(i);else toast(t("se_hab_max"));render();},
 sOwn:i=>{UI.setupOwn.splice(Number(i),1);render();},
 sOwnAdd:()=>{const v=(drafts["s-own"]||"").trim();if(!v)return;if(UI.setupHabits.length+UI.setupOwn.length>=8){toast(t("se_hab_max"));return;}UI.setupOwn.push(v.slice(0,60));delete drafts["s-own"];render();},
 finishSetup:()=>finishSetup(),
 importFile:()=>{const f=$("#file");f.value="";f.click();},
 openSettings:id=>{UI.modal=true;UI.reset=0;UI.showBackup=false;render();setTimeout(()=>{const el=id&&document.getElementById("se-"+id);if(el)el.scrollIntoView({block:"start"});},60);},
 closeModal:()=>{UI.modal=false;UI.pendingImport=null;UI.reset=0;render();},
 closeModalBg:(id,el,e)=>{if(e.target===el){UI.modal=false;UI.pendingImport=null;render();}},
 set:v=>{const p=v.split(":");setSetting(p[0],p.slice(1).join(":"));},
 timer:id=>startTimer(id), done:id=>markDone(id), skip:id=>skipStep(id), reopen:id=>reopenStep(id), stepRm:id=>removeStep(id), star:id=>starStep(id),
 stepsAdd:gid=>{const n=addSteps(gid,drafts["add-"+gid],drafts["rep-"+gid]);if(n){delete drafts["add-"+gid];delete drafts["rep-"+gid];commit();toast(t("ts_steps_added",n));}},
 habit:id=>toggleHabit(id), note:()=>{if(drafts.note==null)drafts.note=day(todayStr()).note||"";saveNote(false);},
 qmode:m=>{UI.qMode=m;render();},
 review:k=>saveReview(k), reviewOpen:()=>{UI.reviewOpen=true;render();}, reviewClose:()=>{UI.reviewOpen=false;render();},
 day:ds=>{if(UI.selDay===ds){UI.selDay=null;UI.focusDot=ds;}else{UI.selDay=ds;UI.focusDay=true;}render();}, mark:ds=>markDay(ds), unmark:ds=>unmarkDay(ds),
 metric:i=>{UI.metric=Number(i);render();},
 numSave:mid=>{const m=D.metrics.find(x=>x.id===mid);if(!m)return;const mk=drafts["nm-"+mid]||monthKey().slice(5),v=numParse(drafts["nv-"+mid]||"");
  if(v==null){toast(t("num_bad"));return;}m.vals[mk]=v;delete drafts["nv-"+mid];commit();toast(t("num_saved",L_().months[Number(mk)-1],fmtU(v,m.unit)));},
 calAdd:()=>{const d=(drafts["cal-date"]||"").trim(),x=(drafts["cal-txt"]||"").trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!x){toast(t("cal_need"));return;}
  D.dates[uid("e")]={date:d,text:x.slice(0,160),o:Date.now()};delete drafts["cal-txt"];commit();toast(t("cal_added",L_().dDay(parse(d))));},
 calRm:id=>{const e=D.dates[id];if(!e)return;e.removed=true;commit();toast(t("cal_rm"),t("restore"),()=>{e.removed=false;commit();});},
 bingo:i=>{const c=D.bingo[Number(i)];c.done=!c.done;commit();}, bingoEdit:()=>{flushBingo();UI.bingoEdit=!UI.bingoEdit;render();},
 goalEdit:id=>{UI.editGoal=id;UI.delGoal=0;["title","success","why","ifthen"].forEach(k=>delete drafts["eg-"+k]);render();},
 goalNew:()=>{UI.editGoal="new";UI.delGoal=0;["title","success","why","ifthen"].forEach(k=>delete drafts["eg-"+k]);render();setTimeout(()=>{const el=$("#eg-title");if(el)el.focus();},60);},
 goalCancel:()=>{UI.editGoal=null;UI.delGoal=0;render();},
 goalSave:id=>{const g=id==="new"?null:goalById(id),v=k=>drafts["eg-"+k]!=null?drafts["eg-"+k].trim():(g?g[k]||"":"");const ti=v("title");if(!ti){toast(t("g_need"));return;}
  const o={title:ti.slice(0,120),success:v("success").slice(0,240),why:v("why").slice(0,240),ifthen:v("ifthen").slice(0,240)};
  if(g)Object.assign(g,o);else if(D.goals.length<3)D.goals.push(Object.assign({id:uid("g")},o));["title","success","why","ifthen"].forEach(k=>delete drafts["eg-"+k]);UI.editGoal=null;commit();toast(t("saved"));},
 goalDel:id=>{if(UI.delGoal!==id){UI.delGoal=id;render();return;}const i=D.goals.findIndex(g=>g.id===id);if(i<0)return;const g=D.goals[i],st=clone(D.steps);
  D.goals.splice(i,1);Object.keys(D.steps).forEach(k=>{if(D.steps[k].goal===id)delete D.steps[k];});UI.editGoal=null;UI.delGoal=0;commit();
  toast(t("g_deleted"),t("undo"),()=>{D.goals.splice(i,0,g);D.steps=st;commit();});},
 msAdd:()=>{const x=(drafts["ms-txt"]||"").trim();if(!x){toast(t("ms_need"));return;}const mk=drafts["ms-month"]||monthKey().slice(5);D.milestones[uid("m")]={month:Y()+"-"+mk,text:x.slice(0,120),done:false,o:Date.now()};delete drafts["ms-txt"];commit();},
 msTog:id=>{const m=D.milestones[id];if(m){m.done=!m.done;commit();}},
 msRm:id=>{const m=D.milestones[id];if(!m)return;m.removed=true;commit();toast(t("remove")+": "+m.text,t("restore"),()=>{m.removed=false;commit();});},
 wmode:m=>{UI.wheelMode=m;render();},
 rate:a=>{const p=a.split(":"),k=Number(p[0]),v=Number(p[1]),f=UI.wheelMode==="now"?"now":"target",w=D.wheel[k];w[f]=w[f]===v?null:v;commit();},
 ident:()=>{saveIdent();toast(t("saved"));}, letter:()=>{saveLetter();toast(t("saved"));},
 habAdd:()=>{const v=(drafts["se-hab-new"]||"").trim();if(!v)return;if(habitList().length>=8){toast(t("se_hab_max"));return;}let o=0;D.habits.forEach(h=>{o=Math.max(o,h.o||0);});D.habits.push({id:uid("h"),label:v.slice(0,60),o:o+1});delete drafts["se-hab-new"];commit();},
 habRm:id=>{const h=D.habits.find(x=>x.id===id);if(!h)return;h.removed=true;commit();toast(t("remove")+": "+h.label,t("restore"),()=>{h.removed=false;commit();});},
 metAdd:()=>{const v=(drafts["se-num-new"]||"").trim();if(!v)return;if(D.metrics.length>=4){toast(t("se_num_max"));return;}D.metrics.push({id:uid("n"),label:v.slice(0,40),unit:"",kind:"level",start:0,target:100,vals:{}});delete drafts["se-num-new"];UI.metric=D.metrics.length-1;commit();},
 metRm:id=>{const i=D.metrics.findIndex(m=>m.id===id);if(i<0)return;const m=D.metrics[i];D.metrics.splice(i,1);UI.metric=0;commit();toast(t("remove")+": "+m.label,t("restore"),()=>{D.metrics.splice(i,0,m);commit();});},
 bkDl:()=>downloadBackup(), bkCopy:()=>copyBackup(),
 bkPaste:()=>{const d=readBackup(drafts["bk-paste"]||"");if(!d){toast(t("bk_bad"));return;}UI.pendingImport=d;render();},
 bkYes:()=>{if(UI.pendingImport){delete drafts["bk-paste"];applyImport(UI.pendingImport);}}, bkNo:()=>{UI.pendingImport=null;render();},
 reset:()=>{if(BUILD.demoOnly)return;if(!UI.reset){UI.reset=1;render();return;}try{localStorage.removeItem(KEY);}catch(e){}DEMO=false;DEMO_DATE=null;D=null;UI.reset=0;UI.modal=false;UI.screen="welcome";stopTimer();applyLook();render();window.scrollTo(0,0);toast(t("reset_ok"));}
};
Object.assign(ACT,DREAM_ACT);
function flushBingo(){let ch=false;for(let i=0;i<16;i++){const v=drafts["b-"+i];if(v!=null){D.bingo[i].text=v.trim().slice(0,60);delete drafts["b-"+i];ch=true;}}if(ch)persist();}
function saveIdent(){let ch=false;[0,1,2].forEach(k=>{const v=drafts["id-"+k];if(v!=null){D.identity[k]=v.trim().slice(0,140);delete drafts["id-"+k];ch=true;}});if(ch)commit();}
function saveLetter(){const v=drafts.letter;if(v==null)return;D.letter=v.slice(0,6000);D.letterSaved=todayStr();delete drafts.letter;commit();}

/* ---------- events ---------- */
document.addEventListener("click",e=>{if(UI.selDay&&!e.target.closest(".daybox,.d[data-act=day]")){UI.selDay=null;render();}const b=e.target.closest("[data-act]");if(!b)return;const f=ACT[b.dataset.act];if(f){if(b.tagName==="A")e.preventDefault();f(b.dataset.id,b,e);}});
document.addEventListener("focusin",e=>{if(e.target.dataset&&e.target.dataset.sel!=null&&e.target.select)e.target.select();});
document.addEventListener("input",e=>{const k=e.target.dataset&&e.target.dataset.draft;if(k)drafts[k]=e.target.value;});
document.addEventListener("change",e=>{const el=e.target,ds=el.dataset||{};
 if(ds.draft){drafts[ds.draft]=el.value;if(ds.draft.indexOf("nm-")===0)render();}
 if(ds.set){setSetting(ds.set,el.value);}
 if(ds.hab){const h=D.habits.find(x=>x.id===ds.hab);if(h&&el.value.trim()){h.label=el.value.trim().slice(0,60);commit();}}
 if(ds.met){const p=ds.met.split(":"),m=D.metrics.find(x=>x.id===p[0]);if(!m)return;const f=p[1];
  if(f==="label"){if(el.value.trim())m.label=el.value.trim().slice(0,40);}else if(f==="unit")m.unit=el.value.trim().slice(0,8);else if(f==="kind")m.kind=el.value==="total"?"total":"level";
  else{const v=numParse(el.value);if(v!=null)m[f]=v;}commit();}});
document.addEventListener("focusout",e=>{const ds=e.target.dataset||{};if(!D||UI.screen!=="app")return;
 if(ds.bingo!=null){const i=Number(ds.bingo),v=drafts["b-"+i];if(v!=null){D.bingo[i].text=v.trim().slice(0,60);delete drafts["b-"+i];persist();}}
 if(e.target.id==="note"&&drafts.note!=null&&drafts.note.trim()!==(day(todayStr()).note||""))saveNote(true);
 if(ds.auto==="ident"&&e.relatedTarget&&e.relatedTarget.dataset&&e.relatedTarget.dataset.act==="ident")return;
 if(ds.auto==="ident")saveIdent();
 if(ds.auto&&DREAM_AUTO[ds.auto]&&!(e.relatedTarget&&e.relatedTarget.dataset&&/^(storySave|ikSave)$/.test(e.relatedTarget.dataset.act||"")))DREAM_AUTO[ds.auto]();
 if(ds.auto==="letter"&&!(e.relatedTarget&&e.relatedTarget.dataset&&e.relatedTarget.dataset.act==="letter"))saveLetter();});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&UI.modal){UI.modal=false;UI.pendingImport=null;render();return;}
 if(e.key==="Escape"&&UI.selDay){UI.focusDot=UI.selDay;UI.selDay=null;render();return;}
 if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&e.target.closest&&e.target.closest(".walk-in")){e.preventDefault();wkMove(e.key==="ArrowLeft"?-1:1);return;}
 const en=e.target.dataset&&e.target.dataset.enter;if(e.key==="Enter"&&en&&e.target.tagName==="INPUT"){e.preventDefault();const p=en.split(":");const f=ACT[p[0]];if(f)f(p[1],e.target,e);}});
$("#file").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{const d=readBackup(String(r.result||""));if(!d){toast(t("bk_bad"));return;}if(UI.screen!=="app"||!D||DEMO&&!loadData())applyImport(d);else{UI.pendingImport=d;UI.modal=true;render();}};
 r.onerror=()=>toast(t("bk_bad"));r.readAsText(f);});
window.addEventListener("hashchange",()=>{if(location.hash==="#demo"){startDemo();return;}if(UI.screen==="app"){render();window.scrollTo(0,0);}});
window.addEventListener("storage",e=>{if(e.key===KEY&&!DEMO&&UI.screen==="app"){const d=loadData();if(d){D=d;applyLook();render();}}});
window.addEventListener("resize",()=>placeDay());
window.addEventListener("pagehide",()=>{if(saveT)persistNow();});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&saveT)persistNow();});
try{const mq=matchMedia("(prefers-color-scheme: dark)");mq.addEventListener("change",()=>applyLook());}catch(e){}
try{new MutationObserver(()=>{if(!D||D.settings.theme==="auto")applyLook();}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});}catch(e){}

/* ---------- boot ---------- */
(function boot(){CAN_STORE=storageOK();const saved=loadData();
 IN_CLAUDE=!!(window.claude&&typeof window.claude.use==="function");
 if(IN_CLAUDE&&!BUILD.demoOnly){try{window.claude.use("downloads").then(x=>{DL=x||null;}).catch(()=>{});}catch(e){}
  try{window.claude.use("desktop").then(x=>{DESK=x||null;deskInit();}).catch(()=>{});}catch(e){}}
 if(saved){D=saved;UI.screen="app";}
 applyLook();
 if(BUILD.demoOnly||location.hash==="#demo"){startDemo();}else render();
 let dayNow=todayStr();setInterval(()=>{if(todayStr()!==dayNow){dayNow=todayStr();render();}},60000);
 window.__dbd={missing:()=>Array.from(MISSING),state:()=>D,ui:UI};})();

/* ---------- desktop app ---------- */
// Inside the installed app's own window the namespace carries app/window modules: give the app its icon.
// Anywhere else (the Claude desktop app's main window) it holds only `install`: offer Install / Open.
function deskInit(){if(!DESK)return;if(DESK.app&&DESK.app.dock){UI.inApp=true;deskIcon();return;}deskState();}
function deskState(){if(!DESK||!DESK.install||UI.inApp)return;try{Promise.resolve(DESK.install.state()).then(s=>{if(s!==UI.desk){UI.desk=s;render();}}).catch(()=>{});}catch(e){}}
function deskIcon(){if(!UI.inApp||!DESK||!DESK.app||!DESK.app.dock)return;const u=appIcon();if(u){try{Promise.resolve(DESK.app.dock.setIcon(u)).catch(()=>{});}catch(e){}}}
