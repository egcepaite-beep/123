/* ---------- Firstlight: minutes per step, dream walk, affirmation deck, vision board, ikigai ---------- */
// All art below is drawn in code for this planner (no image files, no third-party art).

/* ---------- minutes per step ---------- */
const MINS=[5,10,15,20,30];
function stepMin(s){const m=Math.round(Number(s&&s.min));return m>=1&&m<=120?m:5;}
// "Call the bank - 10 min", "Sketch ideas (15 min)", "Tidy desk · 5m" set the minutes; "Run for 20 minutes" stays as text.
function parseMin(line){const m=String(line).match(/^(.*?\S)\s*(?:[-–—·,|/]\s*\(?|\()\s*(\d{1,3})\s*(?:m|min|mins|minutes)\.?\)?\s*$/i);
 if(m){const n=Number(m[2]);if(n>=1&&n<=120)return[m[1].trim(),n];}return[String(line),5];}
function nextMin(m){const n=MINS.find(x=>x>m);return n||MINS[0];}

/* ---------- shared drawings ---------- */
const LEMON='<path d="M-24 0c2-9 12-15 24-15s22 6 24 15c-2 9-12 15-24 15S-22 9-24 0z" fill="#F7D046"/><path d="M-24 0l-5-2v4zM24 0l5-2v4z" fill="#E3AE25"/><path d="M-12-8c6-3 14-3 20-1" stroke="#FFF4B5" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14-12c4-8 12-9 17-7-3 6-10 9-17 7z" fill="#86C383"/>';
const PAWN='<path d="M-15 0h30l-2-6h-26z"/><path d="M-11-6c1-9 5-14 7-21h8c2 7 6 12 7 21z"/><path d="M-9-27h18l-2-4H-7z"/><circle cy="-38" r="8"/>';
const KING='<path d="M-16 0h32l-2-6h-28z"/><path d="M-12-6c1-12 5-20 7-30h10c2 10 6 18 7 30z"/><path d="M-10-36h20l-3-6h-14z"/><path d="M-2.5-42v-6h-5v-5h5v-5h5v5h5v5h-5v6z"/>';
const MOON='<path d="M0-30A30 30 0 0 0 0 30A38 38 0 0 1 0-30Z"/>';
const STAR4="M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z";
const FISH='<path d="M17 0L36-14Q30 0 36 14Z" fill="#F7A65E"/><ellipse rx="22" ry="13" fill="#F2873A"/><path d="M-5-11q8-13 17-3z" fill="#F7A65E"/><path d="M-2 11q6 8 12 1z" fill="#F7A65E"/><path d="M-14 4q8 6 18 2" stroke="#FFD2A8" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="-12" cy="-3" r="2.6" fill="#2E2547"/>';
const CLOUD='<ellipse rx="42" ry="13"/><ellipse cx="-17" cy="-8" rx="20" ry="13"/><ellipse cx="12" cy="-13" rx="25" ry="17"/>';
function parasol(fill){return `<path d="M0 0v-34" stroke="#7A5C8E" stroke-width="2.4" stroke-linecap="round"/><path d="M-30-34C-26-50-12-58 0-58S26-50 30-34Q22.5-39 15-34Q7.5-39 0-34Q-7.5-39-15-34Q-22.5-39-30-34Z" fill="${fill}"/><path d="M0-58v-5" stroke="#7A5C8E" stroke-width="2.4" stroke-linecap="round"/>`;}
const grp=(x,y,s,inner,extra)=>`<g transform="translate(${x} ${y})${s!==1?" scale("+s+")":""}"${extra||""}>${inner}</g>`;

/* ---------- the dream walk ---------- */
const wkY=x=>322+12*Math.sin((x-40)/100);
const WK_DOOR={x:918,y:140};
const WALK={at:null,t:null};
function walkStations(td){const out=[],seen=new Set(),main=pickMain(td),more=pickMore(td,main),on=habitsOn(td);
 (day(td).items||[]).forEach(i=>{const s=i.s&&D.steps[i.s];if(!s||s.removed||seen.has(i.s)||!goalById(s.goal))return;seen.add(i.s);
  out.push({k:"s:"+i.s,type:"step",id:i.s,text:s.text,goal:s.goal,done:true,min:stepMin(s),main:false});});
 habitList().forEach(h=>{if(on.indexOf(h.id)>=0)out.push({k:"h:"+h.id,type:"habit",id:h.id,text:h.label,done:true});});
 // one open piece per goal: a goal that already had a step today is done for the path (bonus steps stay on the card below)
 const gDone=new Set(out.map(x=>x.goal));
 [main].concat(more).filter(Boolean).forEach(s=>{if(seen.has(s.id)||gDone.has(s.goal))return;gDone.add(s.goal);seen.add(s.id);
  out.push({k:"s:"+s.id,type:"step",id:s.id,text:s.text,goal:s.goal,done:false,min:stepMin(s),main:!!main&&s.id===main.id,cnt:s.total?[s.count||0,s.total]:null});});
 habitList().forEach(h=>{if(on.indexOf(h.id)<0)out.push({k:"h:"+h.id,type:"habit",id:h.id,text:h.label,done:false});});
 return out;}
function walkCur(L){if(UI.walkAt){const s=L.find(x=>x.k===UI.walkAt);if(s)return s;}return L.find(x=>!x.done)||null;}
function walkPos(L,i){const n=L.length,x=80+690*(i+.5)/n;return{x,y:wkY(x)};}
function pieceSVG(s){const body=s.type==="habit"?grp(0,-16,.78,LEMON):`<g class="pc">${s.main?KING:PAWN}</g>`;
 return `<svg viewBox="-24 -62 48 66" aria-hidden="true" focusable="false"><ellipse cx="0" cy="1" rx="17" ry="4" class="sh"/>${body}`+
  (s.done?`<g class="ok"><circle cx="13" cy="-50" r="8"/><path d="M9-50l3 3 5-6" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`:"")+`</svg>`;}
function walkerSVG(){return `<svg viewBox="-20 -74 40 76" aria-hidden="true" focusable="false"><g class="bd">`+
 `<path class="lg lg1" d="M-5-16h4v13h-5z" fill="#5B4B7E"/><path class="lg lg2" d="M1-16h4l1 13h-5z" fill="#4B3D6E"/>`+
 `<ellipse cx="-4.5" cy="-2" rx="4" ry="2.2" fill="#2E2547"/><ellipse cx="4.5" cy="-2" rx="4" ry="2.2" fill="#2E2547"/>`+
 `<path d="M-7-46h14l9 31c-8 3-24 3-32 0z" fill="#A996DE"/><path d="M-12-19c7 2 17 2 24 0l1 4c-8 3-18 3-26 0z" fill="#F4A7C0"/>`+
 `<path d="M-7-46c3 4 11 4 14 0l-1 5c-3 2-9 2-12 0z" fill="#FFFFFF"/>`+
 `<path d="M7-43l8 14" stroke="#E9C2A6" stroke-width="3.4" stroke-linecap="round"/><path d="M-7-43l-6 13" stroke="#E9C2A6" stroke-width="3.4" stroke-linecap="round"/>`+
 `<path d="M15-29l6-13" stroke="#B49B6A" stroke-width="1.6" stroke-linecap="round"/><path class="wst" d="${STAR4}" transform="translate(21 -45) scale(.75)" fill="#F7D046"/>`+
 `<path d="M-11-56c0-10 5-16 11-16s11 6 11 16c0 5-2 9-4 11h-14c-2-2-4-6-4-11z" fill="#3B2A4A"/>`+
 `<circle cx="0" cy="-57" r="8" fill="#E9C2A6"/><path d="M-8.5-58c1-8 6-11 10-11s8 4 7 10c-4-2-9-6-10-9-1 4-4 8-7 10z" fill="#3B2A4A"/>`+
 `<circle cx="3" cy="-57" r="1.1" fill="#2E2547"/><path d="M-3-53.5q2 1.4 4 0" stroke="#B5677F" stroke-width="1" fill="none" stroke-linecap="round"/><circle cx="-3" cy="-55" r="1.6" fill="#F4A7C0" opacity=".7"/>`+
 `<path d="M-7-66a4.5 4.5 0 1 0 5 5a3.6 3.6 0 1 1-5-5z" fill="#F7D046"/></g></svg>`;}
function sceneArt(all){let tiles="";
 for(let x=40,i=0;x<800;x+=20,i++){const a=wkY(x),b=wkY(x+20),f=(i%2?"var(--wkt1)":"var(--wkt2)"),h=(i%2?"var(--wkt2)":"var(--wkt1)");
  tiles+=`<path d="M${x} ${(a-11).toFixed(1)}L${x+20} ${(b-11).toFixed(1)}L${x+20} ${b.toFixed(1)}L${x} ${a.toFixed(1)}Z" fill="${f}"/><path d="M${x} ${a.toFixed(1)}L${x+20} ${b.toFixed(1)}L${x+20} ${(b+11).toFixed(1)}L${x} ${(a+11).toFixed(1)}Z" fill="${h}"/>`;}
 let stairs="";const sx=800,sy=wkY(800)-6;
 for(let i=0;i<9;i++){const x=sx+i*12,y=sy-i*22;stairs+=`<rect x="${x}" y="${(y-12).toFixed(1)}" width="44" height="12" rx="2" fill="var(--wkt2)"/><rect x="${x}" y="${y.toFixed(1)}" width="44" height="10" fill="var(--wkrs)"/>`;}
 const rnd=mulberry(77);let stars="";for(let i=0;i<46;i++)stars+=`<circle cx="${(rnd()*1000).toFixed(0)}" cy="${(rnd()*200).toFixed(0)}" r="${(.6+rnd()*1.4).toFixed(1)}"/>`;
 const far="0,236 60,192 120,214 200,160 270,208 340,178 420,222 500,184 590,226 680,172 760,214 840,190 930,222 1000,198 1000,236";
 return `<svg class="wk-art" viewBox="0 0 1000 400" aria-hidden="true" focusable="false"><defs>`+
  `<linearGradient id="wk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--wk1)"/><stop offset=".6" style="stop-color:var(--wk2)"/><stop offset="1" style="stop-color:var(--wk3)"/></linearGradient>`+
  `<linearGradient id="wk-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--wk4)"/><stop offset="1" style="stop-color:var(--wk5)"/></linearGradient>`+
  `<radialGradient id="wk-glow"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFF6C8" stop-opacity="0"/></radialGradient></defs>`+
  `<rect width="1000" height="400" fill="url(#wk-sky)"/><g class="wk-stars" fill="#FFFFFF">${stars}</g>`+
  grp(170,78,1,MOON,' fill="var(--wkmoon)"')+
  `<g class="wk-cl" fill="var(--wkc)" opacity=".92">`+grp(330,70,1,CLOUD)+grp(720,48,.8,CLOUD)+grp(560,150,.6,CLOUD)+`</g>`+
  `<g class="wk-cl2" fill="var(--wkc)" opacity=".95">`+grp(885,150,1.05,CLOUD)+grp(960,96,.7,CLOUD)+`</g>`+
  `<polygon points="${far}" fill="var(--wkm1)"/><polygon points="0,236 90,206 150,226 240,198 330,236" fill="var(--wkm2)"/><polygon points="540,236 640,200 720,224 790,206 860,236" fill="var(--wkm2)"/>`+
  `<rect y="236" width="1000" height="164" fill="url(#wk-gr)"/>`+
  `<polygon points="${far}" fill="var(--wkm1)" opacity=".28" transform="matrix(1 0 0 -.35 0 318.6)"/>`+
  `<g fill="var(--wkw)" opacity=".5"><ellipse cx="300" cy="262" rx="170" ry="9"/><ellipse cx="660" cy="258" rx="120" ry="6"/><ellipse cx="560" cy="378" rx="260" ry="12"/><ellipse cx="110" cy="372" rx="120" ry="8"/></g>`+
  `<ellipse cx="170" cy="252" rx="20" ry="4" fill="var(--wkmoon)" opacity=".5"/>`+
  grp(250,262,.62,parasol("var(--wkp)"))+grp(285,266,.5,parasol("var(--wkp2)"))+grp(640,258,.55,parasol("var(--wkp)"))+
  grp(470,262,1.7,LEMON)+grp(380,256,.45,`<g fill="#FFFDF8" stroke="#4B3D6E" stroke-width="3">${PAWN}</g>`)+grp(752,262,1.15,`<g fill="#2E2547">${KING}</g>`)+
  `<g class="wk-fish">`+grp(560,104,1,FISH)+`<circle cx="526" cy="94" r="3" fill="none" stroke="var(--wkc)" stroke-width="1.5"/><circle cx="516" cy="82" r="2" fill="none" stroke="var(--wkc)" stroke-width="1.5"/></g>`+
  `<g>${tiles}</g><g>${stairs}</g>`+
  `<g class="wk-door${all?" open":""}"><circle cx="918" cy="104" r="${all?70:0}" fill="url(#wk-glow)" class="gl"/>`+
  `<path d="M894 140v-50a24 24 0 0 1 48 0v50z" fill="#FFFFFF"/><path class="lt" d="M899 140v-48a19 19 0 0 1 38 0v48z" fill="#FFF3C4"/>`+
  `<path class="dp" d="M899 140v-48a19 19 0 0 1 38 0v48z" fill="var(--wkdoor)"/><circle class="dk" cx="930" cy="114" r="2.4" fill="#F7D046"/>`+
  (all?[[880,80],[956,70],[900,48],[948,128],[870,120]].map((p,i)=>`<path class="spk" style="animation-delay:${i*.3}s" d="${STAR4}" transform="translate(${p[0]} ${p[1]})" fill="#FFF6C8"/>`).join(""):"")+`</g></svg>`;}
function dreamScene(td){const L=walkStations(td),done=L.filter(s=>s.done).length,all=L.length>0&&done===L.length,cur=all?(UI.walkAt&&L.find(x=>x.k===UI.walkAt))||null:walkCur(L);
 let st="",wx,wy;
 L.forEach((s,i)=>{const p=walkPos(L,i),here=cur&&cur.k===s.k,kind=t(s.type==="habit"?"wk_habit":"wk_step");
  st+=`<button type="button" class="st ${s.type}${s.done?" done":""}${here?" here":""}" style="left:${(p.x/10).toFixed(2)}%;top:${(p.y/4).toFixed(2)}%" data-act="wk" data-id="${esc(s.k)}"${here?' aria-current="step"':""} aria-label="${esc(t(s.done?"wk_st_done":"wk_st_open",kind,s.text))}" title="${esc(s.text)}">${pieceSVG(s)}</button>`;
  if(here){wx=p.x-24;wy=p.y-5;}});
 if(all&&!cur){wx=WK_DOOR.x-28;wy=WK_DOOR.y;}else if(wx==null){wx=52;wy=wkY(52)-4;}
 st+=`<div class="walker" id="walker" data-x="${(wx/10).toFixed(2)}" data-y="${(wy/4).toFixed(2)}" style="left:${(wx/10).toFixed(2)}%;top:${(wy/4).toFixed(2)}%" aria-hidden="true">${walkerSVG()}</div>`;
 let info;
 if(!L.length)info=`<div><p class="lbl">${esc(t("wk_lbl"))}</p><p class="wi-t">${esc(t("wk_empty_t"))}</p><p class="note">${esc(t("wk_empty_s"))}</p></div><div class="acts"><a class="btn pri sm" href="#goals">${esc(t("go_goals"))}</a></div>`;
 else if(all&&!cur)info=`<div><p class="lbl">${esc(t("wk_lbl"))} · ${esc(t("wk_prog",done,L.length))}</p><p class="wi-t">${esc(t("wk_door_t"))}</p><p class="note">${esc(t("wk_door_s"))}</p></div>`;
 else{const kind=cur.type==="habit"?t("wk_habit"):cur.main?t("wk_main"):t("wk_step"),gl=cur.goal&&goalById(cur.goal);
  const chips=[kind];if(gl)chips.push(gl.title);if(cur.type==="step")chips.push(t("wk_min",cur.min));if(cur.cnt)chips.push(t("chip_of",cur.cnt[0],cur.cnt[1]));
  let acts="";
  if(!cur.done)acts+=`<button type="button" class="btn pri sm" data-act="wkDone" data-id="${esc(cur.k)}">${esc(t(cur.type==="habit"?"wk_tick":"wk_done_b"))}</button>`;
  else if(cur.type==="habit")acts+=`<button type="button" class="btn sm" data-act="wkUntick" data-id="${esc(cur.k)}">${esc(t("wk_untick"))}</button>`;
  else acts+=`<span class="pill ok">${esc(t("wk_done_already"))}</span>`;
  if(cur.main&&!cur.done)acts+=`<button type="button" class="btn sm" data-act="wkTimer" data-id="${esc(cur.id)}">${esc(t("wk_timer",cur.min))}</button>`;
  info=`<div><p class="lbl">${esc(t("wk_lbl"))} · ${esc(t("wk_prog",done,L.length))}</p><p class="wi-t">${esc(cur.text)}</p><p class="note">${chips.map(esc).join(" · ")}</p></div><div class="acts">${acts}</div>`;}
 return `<section class="card walk${all?" all":""}" aria-label="${esc(t("wk_lbl"))}"><div class="walk-vp"><div class="walk-in">${sceneArt(all)}${st}`+
  (all?`<span class="sr">${esc(t("wk_door_l"))}</span>`:"")+`</div></div><div class="walk-info">${info}</div>`+
  (L.length&&!all?`<p class="walk-hint note">${esc(t("wk_hint"))}</p>`:"")+`</section>`;}
const reduced=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}};
function placeWalker(){const w=document.getElementById("walker");if(!w){return;}const x=Number(w.dataset.x),y=Number(w.dataset.y),p=WALK.at;
 if(p&&(p.x!==x||p.y!==y)&&!reduced()){w.style.transition="none";w.style.left=p.x+"%";w.style.top=p.y+"%";void w.offsetWidth;
  const dur=Math.min(2,.45+Math.hypot(x-p.x,(y-p.y)*.4)*.028);w.style.transition=`left ${dur}s ease-in-out,top ${dur}s ease-in-out`;
  w.classList.add("walking");w.classList.toggle("left",x<p.x);w.style.left=x+"%";w.style.top=y+"%";
  clearTimeout(WALK.t);WALK.t=setTimeout(()=>{const v=document.getElementById("walker");if(v)v.classList.remove("walking");},dur*1000);}
 WALK.at={x,y};
 const vp=w.closest(".walk-vp");if(vp&&vp.scrollWidth>vp.clientWidth+2){const left=x/100*vp.scrollWidth-vp.clientWidth/2;try{vp.scrollTo({left,behavior:p&&!reduced()?"smooth":"auto"});}catch(e){vp.scrollLeft=left;}}
 if(UI.focusWalk){UI.focusWalk=false;const b=document.querySelector(".st.here")||document.querySelector(".st");if(b)b.focus({preventScroll:true});}}
function wkMove(d){const L=walkStations(todayStr());if(!L.length)return;const c=walkCur(L);let i=c?L.indexOf(c):L.length-1;i=clamp(i+d,0,L.length-1);UI.walkAt=L[i].k;UI.focusWalk=true;render();}
function wkTick(s){UI.walkAt=null;if(s.type==="habit"){if(!s.done)toggleHabit(s.id);}else if(!s.done)markDone(s.id);}

/* ---------- affirmation deck ---------- */
function affPick(td){return affFor(td);}
function affMonthInfo(td){const m=Number(td.slice(5,7))-1,dim=new Date(Number(td.slice(0,4)),m+1,0).getDate(),pre=td.slice(0,8);let n=0;
 for(let d=1;d<=dim;d++)if(D.aff.log[pre+pad(d)]!=null)n++;return{m,dim,n,pre,name:AFF_DECKS[m][0],theme:AFF_DECKS[m][1]};}
function affArt(i,k){const st=i%5,r=mulberry(i*97+13);let s=`<svg class="af-art" viewBox="0 0 300 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">`;
 // sparkles stay in the top and bottom bands so they never cross the text
 const sp=(n,col,max)=>{let o="";for(let j=0;j<n;j++){const y=r()<.6?10+r()*48:182+r()*40;o+=`<path d="${STAR4}" fill="${col}" transform="translate(${(8+r()*284).toFixed(0)} ${y.toFixed(0)}) scale(${(.35+r()*max).toFixed(2)})"/>`;}return o;};
 if(st===0){const cs=["#EDC3D6","#D8CBF0","#F7E2C6","#FFFFFF","#E5B4CC"];s+=`<defs><filter id="afb${k}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="300" height="240" fill="#F8EEF2"/><g filter="url(#afb${k})" fill="none" stroke-linecap="round">`;
  for(let j=0;j<8;j++){const y=r()*240,a=r()*140-70;s+=`<path d="M-30 ${y.toFixed(0)}C80 ${(y+a).toFixed(0)} 170 ${(y-a).toFixed(0)} 330 ${(y+a*.4).toFixed(0)}" stroke="${cs[j%5]}" stroke-width="${(12+r()*30).toFixed(0)}" opacity=".85"/>`;}
  s+=`</g><g fill="none" stroke="#C9A26B" stroke-width="1.2" opacity=".55"><path d="M-10 ${(60+r()*40).toFixed(0)}C90 ${(20+r()*80).toFixed(0)} 200 ${(120+r()*60).toFixed(0)} 310 ${(70+r()*60).toFixed(0)}"/><path d="M-10 ${(170+r()*40).toFixed(0)}C100 ${(130+r()*60).toFixed(0)} 190 ${(200+r()*30).toFixed(0)} 310 ${(150+r()*50).toFixed(0)}"/></g>`;}
 else if(st===1){s+=`<defs><linearGradient id="afg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4D9F7"/><stop offset="1" stop-color="#FAD7E5"/></linearGradient></defs><rect width="300" height="240" fill="url(#afg${k})"/>`;
  [[40,215,1.3],[150,230,1.6],[262,212,1.2],[70,30,.9],[240,22,1]].forEach(c=>{s+=grp(c[0],c[1],c[2],CLOUD,' fill="#F7C3D8" opacity=".85"');s+=grp(c[0]+14,c[1]+6,c[2]*.7,CLOUD,' fill="#FCE6EF"');});s+=sp(16,"#FFFFFF",1.1);}
 else if(st===2){s+=`<defs><linearGradient id="afg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16184A"/><stop offset="1" stop-color="#4A3374"/></linearGradient></defs><rect width="300" height="240" fill="url(#afg${k})"/><g fill="#FFFFFF">`;
  for(let j=0;j<55;j++)s+=`<circle cx="${(r()*300).toFixed(0)}" cy="${(r()*240).toFixed(0)}" r="${(.5+r()*1.3).toFixed(1)}" opacity="${(.4+r()*.6).toFixed(2)}"/>`;
  s+=`</g>`+grp(250,48,.75,MOON,' fill="#FFF1B8"')+sp(4,"#FFF1B8",.6)+grp(60,236,1.8,CLOUD,' fill="#6E5A9E" opacity=".55"')+grp(230,240,1.5,CLOUD,' fill="#6E5A9E" opacity=".45"');}
 else if(st===3){s+=`<defs><pattern id="afp${k}" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 .5h4M.5 0v4" stroke="#D9CBB4" stroke-width=".6" opacity=".7"/></pattern></defs><rect width="300" height="240" fill="#F3ECE1"/><rect width="300" height="240" fill="url(#afp${k})"/>`+
  `<g fill="none" stroke="#D69A55" stroke-width="2" stroke-linecap="round"><circle cx="150" cy="40" r="12"/>`+[0,1,2,3,4,5,6,7].map(j=>{const a=j*Math.PI/4;return `<path d="M${(150+Math.cos(a)*18).toFixed(1)} ${(40+Math.sin(a)*18).toFixed(1)}L${(150+Math.cos(a)*25).toFixed(1)} ${(40+Math.sin(a)*25).toFixed(1)}"/>`;}).join("")+`</g><path d="M95 205q55-14 110 0" stroke="#D69A55" stroke-width="2" fill="none" stroke-linecap="round"/>`;}
 else{s+=`<defs><linearGradient id="afg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7D6EA"/><stop offset="1" stop-color="#FFD9B8"/></linearGradient></defs><rect width="300" height="240" fill="url(#afg${k})"/>`+
  `<circle cx="150" cy="240" r="70" fill="#FFF0C4" opacity=".95"/><polygon points="0,240 0,200 60,172 120,210 170,186 230,214 300,180 300,240" fill="#D9B8EA" opacity=".8"/><g stroke="#FFFFFF" stroke-width="1.5" opacity=".7"><path d="M20 226h70M210 230h70M110 236h80"/></g>`+sp(3,"#FFFFFF",.6);}
 return s+`</svg>`;}
function affFace(i,k,big){const m=affMonth(i);return `<div class="afc s${i%5}${big?" big":""}">${affArt(i,k)}<p class="aft">${esc(AFFS[i]||"")}</p><span class="afl">${esc(AFF_DECKS[m][0])} · ${i-AFF_OFF[m]+1}</span></div>`;}
const AFBACK=`<svg viewBox="0 0 300 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="300" height="240" fill="#3A2E5C"/><rect x="10" y="10" width="280" height="220" rx="14" fill="none" stroke="#F7D046" stroke-width="1.5" stroke-dasharray="2 5" opacity=".8"/>`+
 grp(150,120,1.3,MOON,' fill="#F7D046"')+[[110,80],[196,82],[100,170],[200,160],[150,58]].map(p=>`<path d="${STAR4}" fill="#F4A7C0" transform="translate(${p[0]} ${p[1]}) scale(.7)"/>`).join("")+`</svg>`;
function affCard(td){const a=D.aff,i=a.log[td],mi=affMonthInfo(td);
 if(i!=null){const flip=UI.affFlip===td;if(flip)UI.affFlip=null;
  return `<div class="card aff"><p class="lbl">${esc(t("af_lbl"))} · ${esc(t("af_deck",mi.name,mi.theme))}</p><div class="afwrap${flip?" flip":""}">${affFace(i,"t",true)}</div><p class="note" style="margin:10px 0 0">${esc(t("af_n",mi.n,mi.dim))} · <a href="#vision">${esc(t("af_see"))}</a></p></div>`;}
 if(a.skip[td])return `<div class="card aff mini"><p class="note" style="margin:0">${esc(t("af_skipped"))} <button type="button" class="btn link" data-act="affOpen">${esc(t("af_after"))}</button></p></div>`;
 return `<div class="card aff"><p class="lbl">${esc(t("af_lbl"))} · ${esc(t("af_deck",mi.name,mi.theme))}</p><div class="afask"><div class="deck" role="img" aria-label="${esc(t("af_back"))}"><div class="afc back">${AFBACK}</div><div class="afc back">${AFBACK}</div><div class="afc back">${AFBACK}</div><span class="afday">${esc(t("af_day",Number(td.slice(8,10)),mi.dim))}</span></div>`+
  `<div><h2 class="ct">${esc(t("af_q"))}</h2><p class="sub">${esc(t("af_s"))}</p><div class="acts" style="margin-top:12px"><button type="button" class="btn pri" data-act="affOpen">${esc(t("af_yes"))}</button><button type="button" class="btn" data-act="affSkip">${esc(t("af_no"))}</button></div></div></div></div>`;}
function affCollection(){const a=D.aff.log,td=todayStr(),mi=affMonthInfo(td),keys=Object.keys(a).filter(k=>a[k]!=null&&k<=td).sort().reverse();
 let strip="";for(let d=1;d<=mi.dim;d++){const k=mi.pre+pad(d),o=a[k]!=null,c=o?"o":k===td?"td":k<td?"m":"f";
  strip+=`<i class="${c}" title="${esc(L_().dShort(parse(k)))}${o?": "+esc(AFFS[a[k]]):""}"></i>`;}
 return `<div class="card"><p class="lbl">${esc(t("af_lbl"))}</p><h2 class="ct">${esc(t("af_col_h"))}</h2><p class="sub">${esc(t("af_col_s",mi.name,mi.theme,mi.n,mi.dim))}</p>`+
  `<div class="afstrip" style="grid-template-columns:repeat(${Math.ceil(mi.dim/2)},minmax(0,1fr))" role="img" aria-label="${esc(t("af_n",mi.n,mi.dim))}">${strip}</div><div class="legend afleg"><span class="key"><i class="o"></i>${esc(t("af_leg_o"))}</span><span class="key"><i class="m"></i>${esc(t("af_leg_m"))}</span><span class="key"><i class="f"></i>${esc(t("af_leg_f"))}</span></div>`+
  (keys.length?`<div class="afgrid">`+keys.slice(0,12).map((k,j)=>`<figure>${affFace(a[k],"c"+j,false)}<figcaption class="note">${esc(L_().dShort(parse(k)))}</figcaption></figure>`).join("")+`</div>`:`<p class="sub">${esc(t("af_col_e"))}</p>`)+`</div>`;}

/* ---------- vision board ---------- */
function visionArt(cat,k){const c=VCATS[cat]||VCATS[0],m=c[2],night=m==="moon";
 let s=`<svg class="v-art" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="vg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1][0]}"/><stop offset="1" stop-color="${c[1][1]}"/></linearGradient></defs><rect width="200" height="140" fill="url(#vg${k})"/>`+
  `<rect y="104" width="200" height="36" fill="${night?"#3A2E66":"#FFFFFF"}" opacity="${night?.6:.35}"/><ellipse cx="100" cy="118" rx="80" ry="4" fill="#FFFFFF" opacity=".45"/>`;
 if(m==="lemon")s+=grp(100,86,1.7,LEMON)+grp(150,104,.7,LEMON);
 else if(m==="parasols")s+=grp(78,108,1,parasol("#F49AB8"))+grp(124,110,.85,parasol("#C9A7EE"));
 else if(m==="door")s+=`<circle cx="100" cy="74" r="44" fill="#FFF6C8" opacity=".7"/><path d="M78 110V62a22 22 0 0 1 44 0v48z" fill="#FFFFFF"/><path d="M83 110V63a17 17 0 0 1 34 0v47z" fill="#B9A6E6"/><circle cx="111" cy="88" r="2.2" fill="#F7D046"/>`;
 else if(m==="stairs"){for(let i=0;i<6;i++)s+=`<rect x="${50+i*14}" y="${104-i*13}" width="36" height="8" rx="1.5" fill="#FFFFFF"/><rect x="${50+i*14}" y="${112-i*13}" width="36" height="5" fill="#D9CDEF"/>`;s+=`<path d="${STAR4}" fill="#F7D046" transform="translate(150 22) scale(1.4)"/>`;}
 else if(m==="coins")s+=grp(150,40,.7,MOON,' fill="#F7D046"')+[[70,104],[92,100],[81,92],[112,106]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="13" ry="5" fill="#F7D046" stroke="#DBA92C" stroke-width="1.5"/>`).join("");
 else if(m==="chess"){for(let i=0;i<8;i++)s+=`<rect x="${36+i*16}" y="104" width="16" height="8" fill="${i%2?"#4B3D6E":"#FFFFFF"}"/><rect x="${36+i*16}" y="112" width="16" height="8" fill="${i%2?"#FFFFFF":"#4B3D6E"}"/>`;s+=grp(82,104,1,`<g fill="#FFFDF8" stroke="#4B3D6E" stroke-width="2.4">${PAWN}</g>`)+grp(122,104,1.1,`<g fill="#2E2547">${KING}</g>`);}
 else if(m==="mountains")s+=`<circle cx="148" cy="38" r="14" fill="#FFF3C4"/><polygon points="10,104 60,50 92,86 120,40 170,104" fill="#E7A9C6"/><polygon points="10,104 60,50 92,86 120,40 170,104" fill="#E7A9C6" opacity=".3" transform="matrix(1 0 0 -.4 0 145.6)"/>`;
 else if(m==="fish")s+=grp(104,64,1.6,FISH)+`<g fill="none" stroke="#FFFFFF" stroke-width="1.5"><circle cx="58" cy="50" r="4"/><circle cx="48" cy="34" r="3"/><circle cx="56" cy="20" r="2"/></g>`;
 else if(m==="moon"){const r=mulberry(cat*11+k.length);for(let i=0;i<24;i++)s+=`<circle cx="${(r()*200).toFixed(0)}" cy="${(r()*96).toFixed(0)}" r="${(.4+r()*1.1).toFixed(1)}" fill="#FFFFFF"/>`;s+=grp(100,56,1,MOON,' fill="#FFF1B8"')+`<ellipse cx="100" cy="116" rx="18" ry="3" fill="#FFF1B8" opacity=".6"/>`;}
 else s+=[[76,52,"#F4A7C0"],[104,40,"#C9A7EE"],[130,56,"#F7D046"]].map(b=>`<path d="M${b[0]} ${b[1]+20}q4 22-6 40" stroke="#7A5C8E" stroke-width="1.2" fill="none"/><ellipse cx="${b[0]}" cy="${b[1]}" rx="15" ry="19" fill="${b[2]}"/><ellipse cx="${b[0]-5}" cy="${b[1]-7}" rx="4" ry="6" fill="#FFFFFF" opacity=".5"/>`).join("");
 return s+`</svg>`;}
function visionCard(v,j){if(UI.editVision===v.id)return visionForm(v,j);const gl=v.goal&&goalById(v.goal),c=VCATS[v.cat]||VCATS[0];
 let prog="";if(gl){const u=goalUnits(gl);prog=`<div class="vprog"><span class="note">${esc(gl.title)} · ${esc(t("vi_prog",u[0],u[1]))}</span><span class="bar"><i style="width:${u[1]?Math.round(u[0]/u[1]*100):0}%"></i></span></div>`;}
 return `<article class="vc"><div class="vimg">${v.img?`<img src="${esc(v.img)}" alt="">`:visionArt(v.cat,"b"+j)}<span class="vcat">${esc(c[0])}</span></div><div class="vb"><p class="vt">${esc(v.text||t("vi_text_ph"))}</p>${prog}<div><button type="button" class="btn sm" data-act="vEdit" data-id="${esc(v.id)}">${esc(t("edit"))}</button></div></div></article>`;}
function visionForm(v,j){const dv=(k,d)=>drafts["vc-"+k]!=null?drafts["vc-"+k]:d;const cat=Number(dv("cat",v.cat)),gid=dv("goal",v.goal||"");
 return `<article class="vc edit"><div class="vimg">${v.img?`<img src="${esc(v.img)}" alt="">`:visionArt(cat,"e"+j)}</div><div class="vb form" style="margin-top:0">`+
  `<label class="f" for="vc-cat">${esc(t("vi_cat"))}<select id="vc-cat" data-draft="vc-cat">${VCATS.map((c,i)=>`<option value="${i}"${i===cat?" selected":""}>${esc(c[0])}</option>`).join("")}</select></label>`+
  `<label class="f" for="vc-text">${esc(t("vi_text"))}<textarea id="vc-text" rows="3" maxlength="200" data-draft="vc-text" placeholder="${esc(t("vi_text_ph"))}">${esc(dv("text",v.text||""))}</textarea></label>`+
  `<label class="f" for="vc-goal">${esc(t("vi_goal"))}<select id="vc-goal" data-draft="vc-goal"><option value="">${esc(t("vi_nogoal"))}</option>${D.goals.map(x=>`<option value="${esc(x.id)}"${x.id===gid?" selected":""}>${esc(x.title)}</option>`).join("")}</select></label>`+
  `<div class="inline" style="align-items:center"><button type="button" class="btn sm" data-act="vPhoto" data-id="${esc(v.id)}">${esc(t(v.img?"vi_photo_ch":"vi_photo"))}</button>${v.img?`<button type="button" class="btn sm" data-act="vPhotoRm" data-id="${esc(v.id)}">${esc(t("vi_photo_rm"))}</button>`:""}</div>`+
  `<div class="inline" style="align-items:center"><button type="button" class="btn acc" data-act="vSave" data-id="${esc(v.id)}">${esc(t("vi_save"))}</button><button type="button" class="btn" data-act="vCancel" data-id="${esc(v.id)}">${esc(t("cancel"))}</button>`+
  `<button type="button" class="btn link" data-act="vDel" data-id="${esc(v.id)}">${esc(UI.delVision===v.id?t("vi_del_sure"):t("vi_del"))}</button></div></div></article>`;}
function promptText(){const y=Y(),L=[];
 L.push(`I'm planning my year ${y} and I want help turning my vision into small steps I can actually do.`);
 if(D.self.trim())L.push("",`Who I'm becoming in ${y}: ${D.self.trim()}`);
 const vs=D.vision.filter(v=>v.text.trim());if(vs.length){L.push("","My vision board:");vs.forEach(v=>L.push(`- ${VCATS[v.cat][0]}: ${v.text.trim()}`));}
 if(D.goals.length){L.push("","My goals for the year:");D.goals.forEach((x,i)=>L.push(`${i+1}. ${x.title}`+(x.success?` (done when: ${x.success})`:"")+(x.why?` (why it matters: ${x.why})`:"")));}
 if(D.story.trim())L.push("","A day in my dream life:",D.story.trim());
 const ik=D.ikigai;if(ik.some(x=>x.trim())){L.push("","My ikigai notes:");[0,1,2,3,4].forEach(i=>{if(ik[i].trim())L.push(`- ${t("ik_"+i)}: ${ik[i].trim()}`);});}
 L.push("","Please:","1. Name the three themes you see in my vision, one sentence each.",
  "2. For each goal, suggest a 12-week plan with one milestone per week.",
  "3. For the first two weeks, list daily steps that take 5 to 15 minutes. Write each as a short action that starts with a verb, one per line, and add the minutes at the end like this: Call the bank - 10 min",
  "4. Give one if-then plan for the most likely obstacle of each goal.",
  "5. Keep it warm and practical. No hustle talk.");
 return L.join("\n");}
function ikigaiCard(){const ik=D.ikigai,v=i=>drafts["ik-"+i]!=null?drafts["ik-"+i]:ik[i];
 const circ=[[150,96,"#F4A7C0",0,150,34],[204,150,"#C9A7EE",1,262,154],[150,204,"#9CC8F0",2,150,276],[96,150,"#F7D046",3,38,154]];
 const svg=`<svg class="ik" viewBox="0 0 300 300" role="img" aria-label="${esc(t("ik_h"))}">`+circ.map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="80" fill="${c[2]}" class="ikc"/>`).join("")+
  circ.map(c=>`<text x="${c[4]}" y="${c[5]}" text-anchor="middle" class="ikl">${esc(t("ik_s"+c[3]))}</text>`).join("")+
  `<path d="${STAR4}" transform="translate(150 150) scale(${ik[4].trim()?2.2:1.6})" fill="${ik[4].trim()?"#FFFFFF":"rgba(255,255,255,.6)"}" stroke="#3A2E5C" stroke-width=".6"/></svg>`;
 return `<div class="card"><p class="lbl">${esc(t("ik_lbl"))}</p><h2 class="ct">${esc(t("ik_h"))}</h2><p class="sub">${esc(t("ik_sub"))}</p><div class="ikwrap">${svg}<div class="form" style="margin-top:0">`+
  [0,1,2,3,4].map(i=>`<label class="f" for="ik-${i}">${esc(t("ik_"+i))}<textarea id="ik-${i}" rows="2" style="min-height:0" maxlength="240" data-draft="ik-${i}" data-auto="ik" placeholder="${esc(t("ik_ph"+i))}">${esc(v(i))}</textarea></label>`).join("")+
  `<div><button type="button" class="btn acc" data-act="ikSave">${esc(t("save"))}</button></div></div></div></div>`;}
function vVision(){const y=Y(),self=drafts.self!=null?drafts.self:D.self,story=drafts.story!=null?drafts.story:D.story;
 const head=`<div class="card vhead"><p class="lbl">${esc(t("vi_lbl",y))}</p><label class="f" for="self"><span class="sr">${esc(t("vi_lbl",y))}</span><textarea id="self" rows="2" maxlength="300" data-draft="self" data-auto="self" placeholder="${esc(t("vi_self_ph",y))}">${esc(self)}</textarea></label><p class="note" style="margin:8px 0 0">${esc(t("vi_self_s"))}</p></div>`;
 const vs=D.vision;
 const board=`<div class="card"><div class="card-h"><div><p class="lbl">${esc(t("vi_board_l"))}</p><h2 class="ct">${esc(t("vi_board_h"))}</h2><p class="sub">${esc(t("vi_board_s"))}</p></div>`+
  (vs.length<10?`<button type="button" class="btn acc sm" data-act="vAdd">${esc(t("vi_add"))}</button>`:"")+`</div>`+
  (vs.length?`<div class="vgrid">${vs.map(visionCard).join("")}</div>`:`<p class="note" style="margin:12px 0 0">${esc(t("vi_empty"))}</p>`)+`</div>`;
 const st=`<div class="card"><p class="lbl">${esc(t("vi_story_l"))}</p><h2 class="ct">${esc(t("vi_story_h"))}</h2><p class="sub">${esc(t("vi_story_s",y))}</p><div class="form"><label class="f" for="story"><span class="sr">${esc(t("vi_story_l"))}</span><textarea id="story" rows="8" maxlength="4000" data-draft="story" data-auto="story" placeholder="${esc(t("vi_story_ph"))}">${esc(story)}</textarea></label><div><button type="button" class="btn acc" data-act="storySave">${esc(t("save"))}</button></div></div></div>`;
 const ai=`<div class="card"><p class="lbl">${esc(t("vi_ai_l"))}</p><h2 class="ct">${esc(t("vi_ai_h"))}</h2><p class="sub">${esc(t("vi_ai_s"))}</p><div class="inline" style="margin-top:12px;align-items:center"><button type="button" class="btn pri" data-act="vPrompt">${esc(t("vi_ai_copy"))}</button><button type="button" class="btn link" data-act="vPromptShow">${esc(t(UI.showPrompt?"vi_ai_hide":"vi_ai_show"))}</button></div>`+
  (UI.showPrompt?`<label class="f" for="ptext" style="margin-top:12px"><span class="sr">${esc(t("vi_ai_h"))}</span><textarea id="ptext" rows="12" readonly data-sel="1">${esc(promptText())}</textarea></label>`:"")+`</div>`;
 return head+board+`<div class="cols"><div class="stack">${st}${ai}</div><div class="stack">${affCollection()}</div></div>`;}
function visionInput(){let f=document.getElementById("vfile");if(f)return f;f=document.createElement("input");f.type="file";f.accept="image/*";f.id="vfile";f.hidden=true;document.body.appendChild(f);
 f.addEventListener("change",()=>{const file=f.files&&f.files[0],id=UI.photoFor;f.value="";if(!file||!id)return;
  const fail=()=>toast(t("vi_photo_bad"));const rd=new FileReader();rd.onerror=fail;
  rd.onload=()=>{const im=new Image();im.onerror=fail;im.onload=()=>{let side=720,q=.8,url="";
    for(let k=0;k<4;k++){const sc=Math.min(1,side/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.width*sc));c.height=Math.max(1,Math.round(im.height*sc));
     const x=c.getContext("2d");if(!x){fail();return;}x.fillStyle="#FFFFFF";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);url=c.toDataURL("image/jpeg",q);if(url.length<=200000)break;side=Math.round(side*.75);q=Math.max(.55,q-.08);}
    const v=D.vision.find(x=>x.id===id);if(!v)return;const size=JSON.stringify(D).length-(v.img||"").length+url.length;
    if(url.length>260000||size>4500000){toast(t("vi_photo_big"));return;}v.img=url;commit();toast(t("vi_photo_ok"));};im.src=String(rd.result||"");};
  rd.readAsDataURL(file);});return f;}
function saveSelf(){const v=drafts.self;if(v==null)return;D.self=v.trim().slice(0,300);delete drafts.self;commit();}
function saveStory(){const v=drafts.story;if(v==null)return;D.story=v.slice(0,4000);delete drafts.story;commit();}
function saveIk(){let ch=false;[0,1,2,3,4].forEach(i=>{const v=drafts["ik-"+i];if(v!=null){D.ikigai[i]=v.trim().slice(0,240);delete drafts["ik-"+i];ch=true;}});if(ch)commit();}
const DREAM_AUTO={self:saveSelf,story:saveStory,ik:saveIk};
function clearVDrafts(){["cat","text","goal"].forEach(k=>delete drafts["vc-"+k]);}

/* ---------- actions ---------- */
const DREAM_ACT={
 wk:k=>{const L=walkStations(todayStr()),s=L.find(x=>x.k===k);if(!s)return;const c=walkCur(L);if(c&&c.k===k&&!s.done){wkTick(s);return;}UI.walkAt=k;render();},
 wkDone:k=>{const s=walkStations(todayStr()).find(x=>x.k===k);if(s)wkTick(s);},
 wkUntick:k=>{const s=walkStations(todayStr()).find(x=>x.k===k);if(s&&s.type==="habit"&&s.done){UI.walkAt=k;toggleHabit(s.id);}},
 wkTimer:id=>{startTimer(id);setTimeout(()=>{const h=document.querySelector(".hero");if(h)h.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"center"});},80);},
 affOpen:()=>{const td=todayStr();if(D.aff.log[td]==null)D.aff.log[td]=affPick(td);delete D.aff.skip[td];UI.affFlip=td;commit();},
 affSkip:()=>{D.aff.skip[todayStr()]=1;commit();},
 stepMin:id=>{const s=D.steps[id];if(!s)return;s.min=nextMin(stepMin(s));commit();},
 vAdd:()=>{if(D.vision.length>=10){toast(t("vi_max"));return;}const used=new Set(D.vision.map(v=>v.cat));let cat=VCATS.findIndex((_,i)=>!used.has(i));if(cat<0)cat=0;
  const v={id:uid("v"),cat,text:"",goal:"",img:"",fresh:1};D.vision.push(v);clearVDrafts();UI.editVision=v.id;UI.delVision=null;commit();setTimeout(()=>{const el=$("#vc-text");if(el)el.focus();},60);},
 vEdit:id=>{clearVDrafts();UI.editVision=id;UI.delVision=null;render();},
 vCancel:id=>{const v=D.vision.find(x=>x.id===id);clearVDrafts();UI.editVision=null;UI.delVision=null;if(v&&v.fresh&&!v.text&&!v.img){D.vision=D.vision.filter(x=>x!==v);commit();}else render();},
 vSave:id=>{const v=D.vision.find(x=>x.id===id);if(!v)return;const dv=(k,d)=>drafts["vc-"+k]!=null?drafts["vc-"+k]:d;
  v.cat=clamp(Number(dv("cat",v.cat))||0,0,VCATS.length-1);v.text=String(dv("text",v.text)).trim().slice(0,200);const gid=dv("goal",v.goal||"");v.goal=goalById(gid)?gid:"";delete v.fresh;
  clearVDrafts();UI.editVision=null;commit();toast(t("vi_saved"));},
 vDel:id=>{if(UI.delVision!==id){UI.delVision=id;render();return;}const i=D.vision.findIndex(x=>x.id===id);if(i<0)return;const v=D.vision[i];D.vision.splice(i,1);clearVDrafts();UI.editVision=null;UI.delVision=null;commit();
  toast(t("vi_deleted"),t("undo"),()=>{D.vision.splice(i,0,v);commit();});},
 vPhoto:id=>{UI.photoFor=id;const f=visionInput();f.click();},
 vPhotoRm:id=>{const v=D.vision.find(x=>x.id===id);if(!v)return;const old=v.img;v.img="";commit();toast(t("vi_photo_gone"),t("undo"),()=>{v.img=old;commit();});},
 vPrompt:()=>{const txt=promptText(),fb=()=>{UI.showPrompt=true;render();toast(t("vi_ai_sel"));setTimeout(()=>{const el=$("#ptext");if(el){el.focus();el.select();}},80);};
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(()=>toast(t("vi_ai_ok"))).catch(fb);else fb();}catch(e){fb();}},
 vPromptShow:()=>{UI.showPrompt=!UI.showPrompt;render();},
 storySave:()=>{if(drafts.story!=null)saveStory();toast(t("saved"));}, ikSave:()=>{saveIk();toast(t("saved"));}
};

/* ---------- welcome picture: the path with a few pieces ticked ---------- */
function welcomeScene(){const L=[["step",1,1],["habit",1,0],["step",1,0],["habit",0,0],["step",0,0],["habit",0,0]].map((x,i)=>({k:"w"+i,type:x[0],done:!!x[1],main:!!x[2]}));
 let h=`<div class="walk"><div class="walk-in">${sceneArt(false)}`;
 L.forEach((s,i)=>{const p=walkPos(L,i);h+=`<span class="st ${s.type}${s.done?" done":""}${i===3?" here":""}" style="left:${(p.x/10).toFixed(2)}%;top:${(p.y/4).toFixed(2)}%">${pieceSVG(s)}</span>`;
  if(i===3)h+=`<div class="walker" style="left:${((p.x-24)/10).toFixed(2)}%;top:${((p.y-5)/4).toFixed(2)}%">${walkerSVG()}</div>`;});
 return h+`</div></div>`;}
