/* ---------- year ---------- */
function monthGrid(yy,m,from){const first=new Date(yy,m,1),dim=new Date(yy,m+1,0).getDate(),td=todayStr(),L=L_();let c="";
 for(let i=0;i<wdOf(first);i++)c+='<span class="d b"></span>';
 for(let dd=1;dd<=dim;dd++){const ds=yy+"-"+pad(m+1)+"-"+pad(dd);if(from&&ds<from){c+='<span class="d b"></span>';continue;}
  const n=nOf(ds),ev=calOn(ds),fut=ds>td,cls="d l"+lvl(n)+(fut?" fu":"")+(ds===td?" td":"")+(UI.selDay===ds?" sel":"")+(ev.length?" ev":"");
  const lab=L.dDay(new Date(yy,m,dd))+": "+t("steps",n)+(ev.length?" · "+ev.map(e=>e.text).join("; "):"");
  c+=fut?`<span class="${cls}" title="${esc(lab)}"></span>`:`<button type="button" class="${cls}" data-act="day" data-id="${ds}" aria-label="${esc(lab)}" title="${esc(lab)}"></button>`;}
 return `<div class="month"><h4>${esc(L.months[m])}${yy!==Y()?" "+yy:""}</h4><div class="mgrid">${c}</div></div>`;}
function dayBox(){const ds=UI.selDay;if(!ds)return"";const its=(day(ds).items||[]),man=its.some(i=>i.m),labels=its.map(itemLabel).concat(habitsOn(ds).map(habitLabel)).filter(Boolean),note=day(ds).note;
 return `<div class="daybox" role="dialog" tabindex="-1" aria-label="${esc(L_().dLong(parse(ds)))}"><b>${esc(L_().dLong(parse(ds)))}</b>`+calOn(ds).map(e=>`<span class="note">${esc(t("db_imp",e.text))}</span>`).join("")+
  (labels.length?`<ul class="done-list" style="margin:0">${labels.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<span class="note">${esc(t("db_none"))}</span>`)+
  (note?`<p class="qt" style="font-size:17px;margin:0">“${esc(note)}”</p>`:"")+
  `<div class="inline">${nOf(ds)>0?(man?`<button type="button" class="btn sm" data-act="unmark" data-id="${ds}">${esc(t("db_unmark"))}</button>`:""):`<button type="button" class="btn sm acc" data-act="mark" data-id="${ds}">${esc(t("db_mark"))}</button>`}<button type="button" class="btn sm" data-act="day" data-id="${ds}">${esc(t("close"))}</button></div></div>`;}
function metricCard(){const ms=D.metrics;
 if(!ms.length)return `<div class="card"><p class="lbl">${esc(t("num_lbl"))}</p><p class="sub">${esc(t("num_none"))}</p><div style="margin-top:12px"><button type="button" class="btn sm" data-act="openSettings" data-id="numbers">${esc(t("num_add"))}</button></div></div>`;
 const idx=clamp(UI.metric,0,ms.length-1),m=ms[idx],s=series(m),L=L_();
 let h=`<div class="card"><div class="card-h"><div><p class="lbl">${esc(t("num_lbl"))}</p><h2 class="ct">${esc(m.label)}</h2><p class="sub" style="margin-top:2px">${esc(m.kind==="total"?t("num_total"):t("num_level"))}</p></div>`+
  (ms.length>1?`<div class="seg" role="group" aria-label="${esc(t("num_lbl"))}">`+ms.map((x,i)=>`<button type="button" aria-pressed="${i===idx}" data-act="metric" data-id="${i}">${esc(x.label)}</button>`).join("")+`</div>`:"")+`</div>`;
 h+=s.latest!=null?`<div class="kline"><b>${esc(fmtU(s.latest,m.unit))}</b><span class="note">${esc(t("of"))} ${esc(fmtU(m.target,m.unit))}${s.pct!=null?" · "+s.pct+" %":""}</span></div>`:`<p class="note" style="margin:10px 0 0">${esc(t("num_empty"))}</p>`;
 h+=`<div class="fig" data-k="metric" data-i="${idx}" role="img" aria-label="${esc(m.label)}"></div>`+
  `<div class="legend"><span class="key"><i class="bx"></i>${esc(t("leg_act"))}</span><span class="key"><i class="ln"></i>${esc(t("leg_path"))}</span></div>`+
  `<details class="more"><summary>${esc(t("num_table"))}</summary><div style="overflow-x:auto"><table class="tbl num" style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th style="text-align:left">${esc(t("th_month"))}</th><th style="text-align:right">${esc(t("th_val"))}</th>${m.kind==="total"?`<th style="text-align:right">${esc(t("th_tot"))}</th>`:""}<th style="text-align:right">${esc(t("th_tgt"))}</th></tr></thead><tbody>`+
  s.vals.map((v,i)=>{const raw=m.vals[pad(i+1)];return `<tr><td>${esc(L.months[i])}</td><td style="text-align:right">${typeof raw==="number"?esc(fmtU(raw,m.unit)):"–"}</td>${m.kind==="total"?`<td style="text-align:right">${v!=null?esc(fmtU(v,m.unit)):"–"}</td>`:""}<td style="text-align:right">${esc(fmtU(Math.round(s.tp[i]),m.unit))}</td></tr>`;}).join("")+`</tbody></table></div></details>`;
 const mk=drafts["nm-"+m.id]||monthKey().slice(5);let opts="";for(let i=1;i<=12;i++)opts+=`<option value="${pad(i)}"${pad(i)===mk?" selected":""}>${esc(L.months[i-1])}</option>`;
 const cur=m.vals[mk];
 h+=`<div class="inline" style="margin-top:12px"><label class="f" for="nm-${esc(m.id)}">${esc(t("num_month"))}<select id="nm-${esc(m.id)}" data-draft="nm-${esc(m.id)}">${opts}</select></label>`+
  `<label class="f" for="nv-${esc(m.id)}">${esc(t("num_val"))}${m.unit?", "+esc(m.unit):""}<input id="nv-${esc(m.id)}" type="text" inputmode="decimal" data-draft="nv-${esc(m.id)}" data-enter="numSave:${esc(m.id)}" placeholder="${typeof cur==="number"?esc(fmtN(cur)):"250"}" value="${esc(drafts["nv-"+m.id]||"")}"></label>`+
  `<button type="button" class="btn acc" data-act="numSave" data-id="${esc(m.id)}">${esc(t("save"))}</button></div></div>`;
 return h;}
function goalUnits(g){let d=0,tt=0;stepList().filter(s=>s.goal===g.id).forEach(s=>{if(s.total){tt+=s.total;d+=Math.min(s.count||0,s.total);}else{tt++;if(s.done)d++;}});return[d,tt];}
function glanceCard(){const ms=msList();
 let h=`<div class="card"><p class="lbl">${esc(t("gp_h"))}</p><div class="glist">`;
 if(!D.goals.length)h+=`<p class="note" style="margin:0">${esc(t("gp_none"))}</p>`;
 D.goals.forEach(g=>{const u=goalUnits(g),p=u[1]?Math.round(u[0]/u[1]*100):0;h+=`<div><div class="top"><b>${esc(g.title)}</b><span>${esc(u[1]?t("gp_steps",u[0],u[1]):t("gp_nosteps"))}</span></div><div class="meter" role="img" aria-label="${p}%"><i style="width:${p}%"></i></div></div>`;});
 if(ms.length)h+=`<p class="note" style="margin:0">${esc(t("gp_ms",ms.filter(m=>m.done).length,ms.length))}</p>`;
 return h+`</div></div>`;}
function habit30(){const hs=habitList();if(!hs.length)return"";const td=todayStr();const days=[];for(let i=0;i<30;i++)days.push(iso(addDays(parse(td),-i)));
 return `<div class="card"><p class="lbl">${esc(t("hb_h"))}</p><div class="glist">`+hs.map(hb=>{const n=days.filter(k=>habitsOn(k).indexOf(hb.id)>=0).length,p=Math.round(n/30*100);
  return `<div><div class="top"><span style="color:var(--ink);font-size:15px;white-space:normal">${esc(hb.label)}</span><span>${n}/30</span></div><div class="meter" role="img" aria-label="${p}%"><i style="width:${p}%"></i></div></div>`;}).join("")+`</div></div>`;}
function calCard(){const td=todayStr(),all=calList(),up=all.filter(e=>e.date>=td),past=all.filter(e=>e.date<td),L=L_();
 let h=`<div class="card"><p class="lbl">${esc(t("cal_h"))}</p><p class="sub">${esc(t("cal_sub"))}</p>`+
  `<div class="inline" style="margin-top:12px"><label class="f" for="cal-date" style="flex:0 1 170px">${esc(t("f_date"))}<input id="cal-date" type="date" data-draft="cal-date" min="${Y()-1}-01-01" max="${Y()}-12-31" value="${esc(drafts["cal-date"]||"")}"></label>`+
  `<label class="f" for="cal-txt" style="flex:1 1 200px">${esc(t("f_what"))}<input id="cal-txt" type="text" maxlength="160" data-draft="cal-txt" data-enter="calAdd" placeholder="${esc(t("ph_what"))}" value="${esc(drafts["cal-txt"]||"")}"></label><button type="button" class="btn acc" data-act="calAdd">${esc(t("add"))}</button></div>`;
 if(!up.length)h+=`<p class="note" style="margin:12px 0 0">${esc(t("cal_empty"))}</p>`;
 let lm=null;h+=`<div class="road">`;
 up.forEach(e=>{const d=parse(e.date),mk=e.date.slice(0,7);if(mk!==lm){lm=mk;h+=`<div class="mh">${esc(L.months[d.getMonth()])}${d.getFullYear()!==Y()?" "+d.getFullYear():""}</div>`;}
  const n=dayDiff(td,e.date);h+=`<div class="ev-row${n===0?" now":""}"><span class="w">${esc(L.dShort(d))}</span><span>${esc(e.text)}${n<7?` <span class="note">· ${esc(relLabel(e.date))}</span>`:""}</span><button type="button" class="x" aria-label="${esc(t("remove"))}: ${esc(e.text)}" data-act="calRm" data-id="${esc(e.id)}">×</button></div>`;});
 h+=`</div>`;
 if(past.length)h+=`<details class="more"><summary>${esc(t("cal_past",past.length))}</summary><div class="road">`+past.slice().reverse().map(e=>`<div class="ev-row"><span class="w">${esc(L.dShort(parse(e.date)))}</span><span class="note">${esc(e.text)}</span><button type="button" class="x" aria-label="${esc(t("remove"))}: ${esc(e.text)}" data-act="calRm" data-id="${esc(e.id)}">×</button></div>`).join("")+`</div></details>`;
 return h+`</div>`;}
const LINES=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[3,6,9,12]];
function bingoCard(){const cells=D.bingo,inL=new Set();let lines=0;LINES.forEach(l=>{if(l.every(i=>cells[i].done)){lines++;l.forEach(i=>inL.add(i));}});const dn=cells.filter(c=>c.done).length;
 const empty=!UI.bingoEdit&&!cells.some(c=>c.text);
 let h=`<div class="card"><div class="card-h"><div><p class="lbl">${esc(t("bingo_lbl",Y()))}</p><h2 class="ct">${esc(empty?t("bingo_empty_h"):lines?t("bingo_lines",lines):t("bingo_n",dn))}</h2></div>${empty?"":`<button type="button" class="btn sm" data-act="bingoEdit">${esc(UI.bingoEdit?t("bingo_fin"):t("bingo_edit"))}</button>`}</div>`;
 if(empty)return h+`<p class="sub">${esc(t("bingo_empty"))}</p><button type="button" class="btn acc" data-act="bingoEdit">${esc(t("bingo_start"))}</button></div>`;
 h+=`<p class="sub">${esc(t("bingo_sub"))}</p><div class="bingo">`;
 cells.forEach((c,i)=>{h+=UI.bingoEdit?`<textarea class="bc" id="b-${i}" data-draft="b-${i}" data-bingo="${i}" aria-label="${esc(t("bingo_cell",i+1))}" placeholder="${esc(BINGO_IDEAS[i])}" maxlength="60">${esc(drafts["b-"+i]!=null?drafts["b-"+i]:c.text)}</textarea>`
  :`<button type="button" class="bc${c.done?" on":""}${inL.has(i)?" line":""}" role="checkbox" aria-checked="${c.done}" data-act="bingo" data-id="${i}">${esc(c.text||"…")}</button>`;});
 return h+`</div></div>`;}
function vYear(){const st=stats(),td=st.td,y=Y(),pre=td<yStart();
 const title=pre?t("y_title_pre",dayDiff(td,yStart()),y):td>yEnd()?t("y_title_after",st.inY,y):t("y_title",st.inY,st.elapsed);
 const pct=st.elapsed?Math.round(st.inY/st.elapsed*100):0,open=stepList().filter(s=>!s.done).length,hs=habitList();
 let ticks=0;for(let i=0;i<30;i++){const k=iso(addDays(parse(td),-i));ticks+=habitsOn(k).filter(id=>hs.some(h=>h.id===id)).length;}
 const hp=hs.length?Math.round(ticks/(hs.length*30)*100):null;
 let h=`<div><h1 class="yt">${esc(title)}</h1><p class="sub">${esc(t("y_sub"))}</p></div><div class="kpis">`+
  `<div class="kpi"><span>${esc(t("k_days"))}</span><b>${pre?st.list.length:st.inY}</b><span>${esc(pre?t("warm"):t("k_days_s",pct))}</span></div>`+
  `<div class="kpi"><span>${esc(t("k_streak"))}</span><b>${st.cur}</b><span>${esc(t("k_streak_s",st.best))}</span></div>`+
  `<div class="kpi"><span>${esc(t("k_steps"))}</span><b>${st.stepsDone}</b><span>${esc(t("k_steps_s",open))}</span></div>`+
  `<div class="kpi"><span>${esc(t("k_hab"))}</span><b>${hp==null?"–":hp+"%"}</b><span>${esc(hp==null?t("k_hab_none"):t("k_hab_s",ticks))}</span></div></div>`;
 let dots=`<div class="card dcard"><p class="lbl">${esc(t("dots_h"))}</p>`;
 const from=D.settings.start>(y-1)+"-10-01"?D.settings.start:(y-1)+"-10-01";
 if(from<yStart()&&(pre||st.list.some(k=>k<yStart()))){const fd=parse(from);dots+=`<div class="ylab"><b>${esc(t("warm"))}</b><span class="note">${esc(t("warm_s",L_().dDay(fd)))}</span></div><div class="months">`;
  for(let m=fd.getMonth();m<12;m++)dots+=monthGrid(y-1,m,from);dots+=`</div>`;}
 dots+=`<div class="ylab"><b>${y}</b></div><div class="months">`;for(let m=0;m<12;m++)dots+=monthGrid(y,m,null);
 dots+=`</div><div class="legend">${esc(t("leg_less"))} <i style="background:var(--empty)"></i><i style="background:var(--g1)"></i><i style="background:var(--g2)"></i><i style="background:var(--g3)"></i> ${esc(t("leg_more"))}<span class="key"><i style="background:var(--sun);width:8px;height:8px"></i>${esc(t("leg_ev"))}</span></div>`+dayBox()+`</div>`;
 return h+`<div class="cols"><div class="stack">${dots}${metricCard()}</div><div class="stack">${glanceCard()}${habit30()}${calCard()}${bingoCard()}</div></div>`;}

/* ---------- goals ---------- */
const STAR='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>';
function goalForm(g,slot){const v=k=>drafts["eg-"+k]!=null?drafts["eg-"+k]:(g?g[k]||"":"");
 return `<article class="card"><p class="lbl">${esc(t("g_lbl",slot+1))}</p><div class="form">`+
  `<label class="f" for="eg-title">${esc(t("g_title_f"))}<input id="eg-title" type="text" maxlength="120" data-draft="eg-title" placeholder="${esc(t("ph_goal")[slot]||"")}" value="${esc(v("title"))}"></label>`+
  `<label class="f" for="eg-success">${esc(t("g_success"))}<input id="eg-success" type="text" maxlength="240" data-draft="eg-success" placeholder="${esc(t("ph_success"))}" value="${esc(v("success"))}"></label>`+
  `<label class="f" for="eg-why">${esc(t("g_why"))}<input id="eg-why" type="text" maxlength="240" data-draft="eg-why" placeholder="${esc(t("ph_why"))}" value="${esc(v("why"))}"></label>`+
  `<label class="f" for="eg-ifthen">${esc(t("g_ifthen"))}<input id="eg-ifthen" type="text" maxlength="240" data-draft="eg-ifthen" placeholder="${esc(t("ph_ifthen"))}" value="${esc(v("ifthen"))}"></label>`+
  `<div class="inline"><button type="button" class="btn acc" data-act="goalSave" data-id="${esc(g?g.id:"new")}">${esc(t("save"))}</button><button type="button" class="btn" data-act="goalCancel">${esc(t("cancel"))}</button>`+
  (g?`<button type="button" class="btn${UI.delGoal===g.id?" warn":""}" data-act="goalDel" data-id="${esc(g.id)}">${esc(UI.delGoal===g.id?t("g_del2"):t("g_del"))}</button>`:"")+`</div></div></article>`;}
function goalCard(g,i){if(UI.editGoal===g.id)return goalForm(g,i);const steps=stepList().filter(s=>s.goal===g.id),open=steps.filter(s=>!s.done),done=steps.filter(s=>s.done);
 let h=`<article class="card"><div class="card-h"><div><p class="lbl">${esc(t("g_lbl",i+1))}</p><h2 class="ct" style="font-size:24px">${esc(g.title)}</h2></div><button type="button" class="btn sm" data-act="goalEdit" data-id="${esc(g.id)}">${esc(t("edit"))}</button></div><dl class="facts">`+
  [["g_success",g.success],["g_why",g.why],["g_ifthen",g.ifthen]].filter(x=>x[1]).map(x=>`<div><dt>${esc(t(x[0]))}</dt><dd>${esc(x[1])}</dd></div>`).join("")+`</dl>`;
 h+=`<section class="proj"><div class="proj-h"><h3>${esc(t("st_h"))}</h3><span class="note">${esc(t("st_wait",open.length))}</span></div><ul class="steps">`+
  open.map(s=>`<li><button type="button" class="ck" role="checkbox" aria-checked="false" aria-label="${esc(t("st_mark",s.text))}" data-act="done" data-id="${esc(s.id)}"></button><span>${esc(s.text)}${s.star?`<span class="tagstar">${esc(t("chip_star"))}</span>`:""}</span><span class="meta"><button type="button" class="mn" data-act="stepMin" data-id="${esc(s.id)}" aria-label="${esc(t("st_min_l",stepMin(s)))}" title="${esc(t("st_min_l",stepMin(s)))}">${esc(t("st_min",stepMin(s)))}</button>${s.total?`<span class="cnt">${s.count||0}/${s.total}</span>`:""}<button type="button" class="star" aria-pressed="${!!s.star}" aria-label="${esc(t("st_star"))}" title="${esc(t("st_star"))}" data-act="star" data-id="${esc(s.id)}">${STAR}</button><button type="button" class="x" aria-label="${esc(t("st_rm"))}" title="${esc(t("st_rm"))}" data-act="stepRm" data-id="${esc(s.id)}">×</button></span></li>`).join("")+`</ul>`+
  (done.length?`<details class="more"><summary>${esc(t("st_done",done.length))}</summary><ul class="steps">`+done.map(s=>`<li><button type="button" class="ck" role="checkbox" aria-checked="true" aria-label="${esc(t("st_reopen",s.text))}" data-act="reopen" data-id="${esc(s.id)}"></button><span class="t">${esc(s.text)}</span><span class="note">${esc(s.doneAt?L_().dShort(parse(s.doneAt)):"")}</span></li>`).join("")+`</ul></details>`:"")+
  `<div class="inline" style="margin-top:10px"><label class="f" for="add-${esc(g.id)}" style="flex:1 1 240px">${esc(t("st_add_l"))}<textarea id="add-${esc(g.id)}" rows="2" style="min-height:0" data-draft="add-${esc(g.id)}" placeholder="${esc(t("st_ph"))}">${esc(drafts["add-"+g.id]||"")}</textarea></label>`+
  `<label class="f" for="rep-${esc(g.id)}" style="flex:0 1 110px">${esc(t("st_rep"))}<input id="rep-${esc(g.id)}" type="number" min="1" max="365" inputmode="numeric" data-draft="rep-${esc(g.id)}" value="${esc(drafts["rep-"+g.id]||"1")}"></label><button type="button" class="btn acc" data-act="stepsAdd" data-id="${esc(g.id)}">${esc(t("add"))}</button></div><p class="note" style="margin:8px 0 0">${esc(t("st_min_h"))}</p></section></article>`;
 return h;}
function msCard(){const ms=msList(),cm=monthKey(),L=L_(),y=Y();const mk=drafts["ms-month"]||cm.slice(5);
 let opts="";for(let i=1;i<=12;i++)opts+=`<option value="${pad(i)}"${pad(i)===mk?" selected":""}>${esc(L.months[i-1])}</option>`;
 let h=`<div class="card"><p class="lbl">${esc(t("ms_lbl"))}</p><h2 class="ct">${esc(t("ms_h"))}</h2><p class="sub">${esc(t("ms_sub"))}</p>`+
  `<div class="inline" style="margin-top:12px"><label class="f" for="ms-month" style="flex:0 1 150px">${esc(t("num_month"))}<select id="ms-month" data-draft="ms-month">${opts}</select></label><label class="f" for="ms-txt" style="flex:1 1 200px">${esc(t("f_what"))}<input id="ms-txt" type="text" maxlength="120" data-draft="ms-txt" data-enter="msAdd" placeholder="${esc(t("ms_ph"))}" value="${esc(drafts["ms-txt"]||"")}"></label><button type="button" class="btn acc" data-act="msAdd">${esc(t("add"))}</button></div><div class="road">`;
 if(!ms.length)h+=`<p class="note" style="margin:12px 0 0">${esc(t("ms_empty"))}</p>`;
 let lm=null;ms.forEach(m=>{if(m.month!==lm){lm=m.month;const mi=Number(m.month.slice(5))-1,yy=Number(m.month.slice(0,4));h+=`<div class="mh${m.month===cm?" now":""}" data-now="${esc(t("ms_now"))}">${esc(L.months[mi])}${yy!==y?" "+yy:""}</div>`;}
  h+=`<div class="ms${m.done?" done":""}"><button type="button" class="ck" role="checkbox" aria-checked="${!!m.done}" aria-label="${esc(m.text)}" data-act="msTog" data-id="${esc(m.id)}"></button><span class="t">${esc(m.text)}</span><button type="button" class="x" aria-label="${esc(t("remove"))}: ${esc(m.text)}" data-act="msRm" data-id="${esc(m.id)}">×</button></div>`;});
 return h+`</div></div>`;}
function vGoals(){let left=`<div class="stack">`;D.goals.forEach((g,i)=>{left+=goalCard(g,i);});
 for(let i=D.goals.length;i<3;i++){if(UI.editGoal==="new"&&i===D.goals.length){left+=goalForm(null,i);continue;}
  left+=`<article class="card empty-goal"><p class="lbl">${esc(t("g_empty_lbl",i+1))}</p><h2 class="ct">${esc(t("g_empty"))}</h2><p class="sub">${esc(t("g_empty_s"))}</p>`+(i===D.goals.length?`<div style="margin-top:12px"><button type="button" class="btn acc" data-act="goalNew">${esc(t("g_add"))}</button></div>`:"")+`</article>`;}
 left+=`</div>`;
 const how=`<div class="card"><p class="lbl">${esc(t("how_lbl"))}</p><h2 class="ct">${esc(t("how_h"))}</h2><ol class="how">`+t("how").map(x=>`<li><span>${esc(x)}</span></li>`).join("")+`</ol></div>`;
 return `<div class="cols">${left}<div class="stack">${msCard()}${how}</div></div>`;}

/* ---------- me ---------- */
function vMe(){const mode=UI.wheelMode,wh=D.wheel,rated=wh.filter(a=>a.now!=null).length;
 let wheel=`<div class="card"><div class="card-h"><div><p class="lbl">${esc(t("wh_lbl"))}</p><h2 class="ct">${esc(t("wh_h"))}</h2></div><div class="seg" role="group" aria-label="${esc(t("wh_lbl"))}"><button type="button" aria-pressed="${mode==="now"}" data-act="wmode" data-id="now">${esc(t("wh_now"))}</button><button type="button" aria-pressed="${mode==="target"}" data-act="wmode" data-id="target">${esc(t("wh_tgt"))}</button></div></div>`+
  `<p class="sub">${esc(t("wh_sub",rated))} ${esc(t("wh_scale"))}</p><div class="fig rfig" data-k="radar" role="img" aria-label="${esc(t("wh_lbl"))}"></div>`+
  `<div class="legend" style="justify-content:center"><span class="key"><i style="background:var(--g3);opacity:.5"></i>${esc(t("wh_leg_now"))}</span><span class="key"><i class="ln"></i>${esc(t("wh_leg_tgt"))}</span></div><div class="areas">`+
  wh.map((a,k)=>{let b="";for(let v=1;v<=10;v++){const c=[];if(a.now!=null&&v<a.now)c.push("fill");if(a.now===v)c.push("cur");if(a.target===v)c.push("tg");b+=`<button type="button" class="${c.join(" ")}" data-act="rate" data-id="${k}:${v}" aria-label="${esc(AREAS[k][0])}: ${v}" aria-pressed="${(mode==="now"?a.now:a.target)===v}">${v}</button>`;}
   return `<div class="area"><span class="nm">${esc(AREAS[k][0])}<small>${esc(t("wh_row",a.now!=null?a.now:"–",a.target!=null?a.target:"–"))}</small></span><div class="scale">${b}</div></div>`;}).join("")+`</div></div>`;
 const idc=`<div class="card"><p class="lbl">${esc(t("id_lbl"))}</p><h2 class="ct">${esc(t("id_h"))}</h2><p class="sub">${esc(t("id_sub"))}</p><div class="form">`+
  [0,1,2].map(k=>`<label class="f" for="id-${k}"><span>${k+1}.</span><textarea id="id-${k}" rows="2" style="min-height:0" maxlength="140" data-draft="id-${k}" data-auto="ident">${esc(drafts["id-"+k]!=null?drafts["id-"+k]:D.identity[k])}</textarea></label>`).join("")+
  `<div><button type="button" class="btn acc" data-act="ident">${esc(t("save"))}</button></div></div></div>`;
 const letter=`<div class="card"><p class="lbl">${esc(t("lt_lbl"))}</p><h2 class="ct">${esc(t("lt_h",Y()))}</h2><p class="sub">${esc(t("lt_sub"))}</p><div class="form">`+
  `<label class="f" for="letter"><textarea id="letter" rows="9" data-draft="letter" data-auto="letter">${esc(drafts.letter!=null?drafts.letter:D.letter)}</textarea></label>`+
  `<div class="inline" style="align-items:center"><button type="button" class="btn acc" data-act="letter">${esc(t("lt_save"))}</button>${D.letterSaved?`<span class="note">${esc(t("lt_last",L_().dDay(parse(D.letterSaved))))}</span>`:""}</div></div></div>`;
 const keys=Object.keys(D.reviews).sort().reverse();
 let rvs=`<div class="card"><div class="card-h"><div><p class="lbl">${esc(t("rvs_lbl"))}</p><h2 class="ct">${esc(t("rvs_h"))}</h2></div>${UI.reviewOpen?"":`<button type="button" class="btn sm" data-act="reviewOpen">${esc(t("rvs_write"))}</button>`}</div>`;
 if(UI.reviewOpen)rvs+=reviewForm({key:iso(weekStartOf(now(),WS())),last:false}).replace(/^<div class="card">/,'<div style="margin-top:8px">');
 rvs+=keys.length?keys.slice(0,12).map(k=>{const r=D.reviews[k];return `<div class="rv"><b>${esc(t("rvs_week",L_().dDay(parse(k))))}</b>`+[["rv_good",r.good],["rv_hard",r.hard],["rv_change",r.change]].filter(x=>x[1]).map(x=>`<p><b>${esc(t(x[0]))}</b> ${esc(x[1])}</p>`).join("")+`</div>`;}).join(""):`<p class="note" style="margin:10px 0 0">${esc(t("rvs_empty"))}</p>`;
 rvs+=`</div>`;
 const sc=`<div class="card"><p class="lbl">${esc(t("sc_lbl"))}</p><h2 class="ct">${esc(t("sc_h"))}</h2><p class="sub">${esc(t("sc_sub"))}</p><div class="play">`+
  SCIENCE.map(s=>`<article><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p><p class="here">${esc(t("sc_here"))} ${esc(s[2])}</p><span class="src">${esc(s[3])}</span></article>`).join("")+`</div></div>`;
 return `<div class="cols"><div class="stack">${wheel}${rvs}</div><div class="stack">${ikigaiCard()}${idc}${letter}</div></div>${sc}`;}

/* ---------- settings ---------- */
function vSettings(){const s=D.settings,hs=habitList();
 const seg=(key,opts)=>`<div class="seg" role="group">`+opts.map(o=>`<button type="button" aria-pressed="${String(s[key])===String(o[0])}" data-act="set" data-id="${key}:${o[0]}">${esc(o[1])}</button>`).join("")+`</div>`;
 let h=`<div class="mwrap" data-act="closeModalBg"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mtitle"><div class="card-h" style="align-items:center"><h2 id="mtitle">${esc(t("settings"))}</h2><button type="button" class="btn sm" data-act="closeModal">${esc(t("close"))}</button></div>`;
 if(DEMO)h+=`<p class="note" style="margin:6px 0 0">${esc(t("demo_nosave"))}</p>`;
 h+=`<section><h3>${esc(t("se_general"))}</h3><div class="form" style="margin-top:0"><div class="inline"><label class="f" for="se-year">${esc(t("se_year"))}<input id="se-year" type="number" min="2000" max="2100" inputmode="numeric" data-set="year" value="${esc(s.year)}"></label>`+
  `<label class="f">${esc(t("se_week"))}${seg("weekStart",[[1,t("se_mon")],[0,t("se_sun")]])}</label></div></div></section>`+deskSection();
 h+=`<section id="se-look"><h3>${esc(t("se_look"))}</h3><div class="form" style="margin-top:0"><label class="f">${esc(t("se_pal"))}<div class="pal">`+PALETTES.map(p=>`<button type="button" aria-pressed="${s.palette===p[0]}" data-act="set" data-id="palette:${p[0]}"><i>${p[1].map(c=>`<span style="background:${c}"></span>`).join("")}</i>${esc(t("pal_"+p[0]))}</button>`).join("")+`</div></label>`+
  `<label class="f">${esc(t("se_theme"))}${seg("theme",[["auto",t("th_auto")],["light",t("th_light")],["dark",t("th_dark")]])}</label>`+
  `<label class="f">${esc(t("wk_set"))}${seg("scene",[["on",t("wk_show")],["off",t("wk_hide")]])}</label></div></section>`;
 h+=`<section id="se-habits"><h3>${esc(t("se_hab"))}</h3><p class="note" style="margin:0">${esc(t("se_hab_s"))}</p>`+hs.map(hb=>`<div class="erow"><input type="text" maxlength="60" aria-label="${esc(t("se_hab"))}" data-hab="${esc(hb.id)}" value="${esc(hb.label)}"><button type="button" class="x" aria-label="${esc(t("remove"))}: ${esc(hb.label)}" data-act="habRm" data-id="${esc(hb.id)}">×</button></div>`).join("")+
  `<div class="inline" style="margin-top:10px"><label class="f" for="se-hab-new">${esc(t("se_hab_add"))}<input id="se-hab-new" type="text" maxlength="60" data-draft="se-hab-new" data-enter="habAdd" placeholder="${esc(t("ph_own"))}" value="${esc(drafts["se-hab-new"]||"")}"></label><button type="button" class="btn" data-act="habAdd">${esc(t("add"))}</button></div></section>`;
 h+=`<section id="se-numbers"><h3>${esc(t("se_num"))}</h3><p class="note" style="margin:0">${esc(t("se_num_s"))}</p>`+D.metrics.map(m=>`<div class="mrow"><div class="g">`+
  `<label class="f">${esc(t("f_label"))}<input type="text" maxlength="40" data-met="${esc(m.id)}:label" value="${esc(m.label)}"></label>`+
  `<label class="f">${esc(t("f_unit"))}<input type="text" maxlength="8" data-met="${esc(m.id)}:unit" value="${esc(m.unit||"")}"></label>`+
  `<label class="f">${esc(t("f_kind"))}<select data-met="${esc(m.id)}:kind"><option value="level"${m.kind==="level"?" selected":""}>${esc(t("k_level"))}</option><option value="total"${m.kind==="total"?" selected":""}>${esc(t("k_total"))}</option></select></label>`+
  (m.kind==="level"?`<label class="f">${esc(t("f_start"))}<input type="text" inputmode="decimal" data-met="${esc(m.id)}:start" value="${esc(m.start)}"></label>`:"")+
  `<label class="f">${esc(t("f_target"))}<input type="text" inputmode="decimal" data-met="${esc(m.id)}:target" value="${esc(m.target)}"></label></div>`+
  `<div><button type="button" class="btn sm" data-act="metRm" data-id="${esc(m.id)}">${esc(t("se_num_rm"))}</button></div></div>`).join("")+
  `<div class="inline" style="margin-top:10px"><label class="f" for="se-num-new">${esc(t("se_num_new"))}<input id="se-num-new" type="text" maxlength="40" data-draft="se-num-new" data-enter="metAdd" placeholder="${esc(t("ph_num"))}" value="${esc(drafts["se-num-new"]||"")}"></label><button type="button" class="btn" data-act="metAdd">${esc(t("add"))}</button></div></section>`;
 if(!BUILD.demoOnly)h+=`<section><h3>${esc(t("se_bk"))}</h3><p class="note" style="margin:0 0 10px">${esc(t("se_bk_s"))}</p><div class="inline"><button type="button" class="btn acc" data-act="bkDl">${esc(t("bk_dl"))}</button><button type="button" class="btn" data-act="bkCopy">${esc(t("bk_copy"))}</button><button type="button" class="btn" data-act="importFile">${esc(t("bk_file"))}</button></div>`+
  (UI.showBackup?`<textarea readonly rows="5" style="margin-top:10px;font-size:13px" aria-label="${esc(t("se_bk"))}" data-sel>${esc(backupText())}</textarea>`:"")+
  `<div class="form"><label class="f" for="bk-paste">${esc(t("bk_paste"))}<textarea id="bk-paste" rows="3" data-draft="bk-paste">${esc(drafts["bk-paste"]||"")}</textarea></label><div><button type="button" class="btn" data-act="bkPaste">${esc(t("bk_paste_go"))}</button></div></div>`+
  (UI.pendingImport?`<div class="banner" style="margin-top:12px"><span>${esc(t("bk_confirm"))}</span><div class="inline"><button type="button" class="btn pri" data-act="bkYes">${esc(t("bk_yes"))}</button><button type="button" class="btn" data-act="bkNo">${esc(t("cancel"))}</button></div></div>`:"")+`</section>`;
 if(!BUILD.demoOnly)h+=`<section><h3>${esc(t("se_reset"))}</h3><p class="note" style="margin:0 0 10px">${esc(t("se_reset_s"))}</p><button type="button" class="btn${UI.reset?" warn":""}" data-act="reset">${esc(UI.reset?t("reset_b2"):t("reset_b"))}</button></section>`;
 h+=`<p class="note" style="margin:18px 0 0">${esc(t("about",s.year))}</p></div></div>`;
 return h;}

/* ---------- charts ---------- */
function niceStep(max){const raw=max/4,p=Math.pow(10,Math.floor(Math.log10(raw||1))),f=raw/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p;}
function compact(v){return Math.abs(v)>=10000?fmtN(Math.round(v/100)/10)+"K":fmtN(v);}
function drawMetric(fig){const m=D.metrics[Number(fig.dataset.i)];if(!m)return;const s=series(m),W=fig.clientWidth,H=fig.clientHeight,L=L_();if(!W||!H)return;
 const narrow=W<520,l=narrow?40:56,r=8,tp=18,b=26,iw=W-l-r,ih=H-tp-b,vals=s.vals.filter(v=>v!=null);
 const lo=Math.min(0,s.start,...vals,...s.tp),hi=Math.max(1,m.target,...vals,...s.tp)*1.06,step=niceStep(hi-lo),y0=Math.floor(lo/step)*step,y1=Math.ceil(hi/step)*step;
 const Yp=v=>tp+ih-(v-y0)/(y1-y0||1)*ih,bw=iw/12,bar=Math.min(24,bw*.58),X=i=>l+i*bw+bw/2,base=Yp(Math.max(0,y0));
 let g="";for(let v=y0;v<=y1+1e-9;v+=step){const yy=Yp(v).toFixed(1);g+=`<line class="gl" x1="${l}" x2="${W-r}" y1="${yy}" y2="${yy}"/><text class="ax" x="${l-8}" y="${(+yy+4).toFixed(1)}" text-anchor="end">${esc(compact(v))}</text>`;}
 let bars="",last=-1;s.vals.forEach((v,i)=>{if(v!=null)last=i;});
 s.vals.forEach((v,i)=>{if(v==null)return;const x=X(i)-bar/2,yv=Yp(v),top=Math.min(yv,base),hh=Math.max(1.5,Math.abs(base-yv)),rr=Math.min(4,hh,bar/2);
  const pth=v>=0?`M${x},${base}V${top+rr}Q${x},${top} ${x+rr},${top}H${x+bar-rr}Q${x+bar},${top} ${x+bar},${top+rr}V${base}Z`:`M${x},${base}H${x+bar}V${base+hh}H${x}Z`;
  bars+=`<path class="br" data-i="${i}" d="${pth}"/>`;});
 const path=s.tp.map((v,i)=>(i?"L":"M")+X(i).toFixed(1)+","+Yp(v).toFixed(1)).join("");
 let lab="";if(last>=0){const v=s.vals[last];lab=`<text class="vl" x="${X(last).toFixed(1)}" y="${(Math.min(Yp(v),base)-7).toFixed(1)}" text-anchor="middle">${esc(compact(v))}</text>`;}
 let ax="",hit="";for(let i=0;i<12;i++){ax+=`<text class="ax" x="${X(i).toFixed(1)}" y="${H-7}" text-anchor="middle">${esc(narrow?L.monS[i].charAt(0):L.monS[i])}</text>`;hit+=`<rect class="hit" data-i="${i}" x="${(l+i*bw).toFixed(1)}" y="${tp}" width="${bw.toFixed(1)}" height="${ih}"/>`;}
 fig.innerHTML=`<svg width="${W}" height="${H}" aria-hidden="true">${g}${bars}<path class="tg" d="${path}"/>${lab}${ax}${hit}</svg><div class="tip" hidden></div>`;
 const tip=fig.querySelector(".tip"),svg=fig.querySelector("svg");
 const show=i=>{const v=s.vals[i],raw=m.vals[pad(i+1)];svg.querySelectorAll(".br").forEach(e=>e.classList.toggle("on",Number(e.dataset.i)===i));
  tip.innerHTML=`<b>${v!=null?esc(fmtU(v,m.unit)):"–"}</b> · ${esc(L.months[i])}<br>${m.kind==="total"&&typeof raw==="number"?esc(t("th_val"))+": "+esc(fmtU(raw,m.unit))+"<br>":""}${esc(t("leg_path"))}: ${esc(fmtU(Math.round(s.tp[i]),m.unit))}`;
  tip.hidden=false;const tx=clamp(X(i),60,W-60);tip.style.left=tx+"px";tip.style.top=(Math.min(v!=null?Yp(v):Yp(s.tp[i]),Yp(s.tp[i]))-10)+"px";};
 svg.addEventListener("pointermove",e=>{const r0=svg.getBoundingClientRect(),i=clamp(Math.floor((e.clientX-r0.left-l)/bw),0,11);show(i);});
 svg.addEventListener("pointerleave",()=>{tip.hidden=true;svg.querySelectorAll(".br.on").forEach(e=>e.classList.remove("on"));});}
function drawRadar(fig){const W=fig.clientWidth,H=fig.clientHeight;if(!W||!H)return;const ar=D.wheel,n=8,narrow=W<460;
 const cx=W/2,cy=H/2,R=Math.max(40,Math.min(W/2-(narrow?62:96),H/2-34)),P=(k,v)=>{const a=-Math.PI/2+k*2*Math.PI/n,rr=R*v/10;return[cx+rr*Math.cos(a),cy+rr*Math.sin(a)];};
 const poly=f=>ar.map((a,k)=>P(k,f(a)).map(x=>x.toFixed(1)).join(",")).join(" ");
 let s=`<svg width="${W}" height="${H}" aria-hidden="true">`;
 [2,4,6,8,10].forEach(v=>{s+=`<polygon class="ring" points="${poly(()=>v)}"/>`;});
 ar.forEach((_,k)=>{const p=P(k,10);s+=`<line class="axis" x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}"/>`;});
 if(ar.every(a=>a.target!=null))s+=`<polygon class="tgt" points="${poly(a=>a.target)}"/>`;
 if(ar.every(a=>a.now!=null))s+=`<polygon class="now" points="${poly(a=>a.now)}"/>`;
 ar.forEach((a,k)=>{if(a.now!=null){const p=P(k,a.now);s+=`<circle class="pt" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5"/>`;}});
 ar.forEach((a,k)=>{const p=P(k,10),dx=p[0]-cx,dy=p[1]-cy,anc=Math.abs(dx)<8?"middle":dx>0?"start":"end",ox=anc==="start"?10:anc==="end"?-10:0,oy=Math.abs(dx)<8?(dy<0?-12:20):5;
  s+=`<text class="lab" x="${(p[0]+ox).toFixed(1)}" y="${(p[1]+oy).toFixed(1)}" text-anchor="${anc}">${esc(AREAS[k][1])}<tspan class="val" dx="5">${a.now!=null?a.now:"–"}/${a.target!=null?a.target:"–"}</tspan></text>`;});
 fig.innerHTML=s+`</svg>`;}
let FIGRO=null;
function drawFig(f){try{if(f.dataset.k==="metric")drawMetric(f);else if(f.dataset.k==="radar")drawRadar(f);}catch(e){}}
function drawFigs(){if(!FIGRO&&window.ResizeObserver)FIGRO=new ResizeObserver(es=>es.forEach(e=>drawFig(e.target)));if(FIGRO)FIGRO.disconnect();
 document.querySelectorAll(".fig").forEach(f=>{drawFig(f);if(FIGRO)FIGRO.observe(f);});}

function placeDay(){const box=document.querySelector(".dcard .daybox"),dot=document.querySelector(".dcard .d.sel");if(!box)return;if(!dot){box.style.position="static";return;}
 const card=box.parentElement,cr=card.getBoundingClientRect(),dr=dot.getBoundingClientRect(),bw=box.offsetWidth,bh=box.offsetHeight;
 let left=dr.left-cr.left+dr.width/2-bw/2;left=Math.max(12,Math.min(left,cr.width-bw-12));
 let top=dr.bottom-cr.top+8;if(top+bh>cr.height-8&&dr.top-cr.top-bh-8>8)top=dr.top-cr.top-bh-8;
 box.style.left=left+"px";box.style.top=top+"px";}
