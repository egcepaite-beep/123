/* ---------- welcome ---------- */
function yearPicture(y){const rnd=mulberry(y*13+5),start=parse(y+"-01-01"),todayI=dayDiff(y+"-01-01",y+"-06-16");let k=0;
 const half=(a,b)=>{let h="";const first=parse(a);for(let i=0;i<wdIso(first);i++)h+='<i class="o"></i>';
  for(let d=first;iso(d)<=b;d=addDays(d,1)){const i=dayDiff(iso(start),iso(d));let c="";
   if(i===todayI)c="td a";else if(i<todayI){const r=rnd();c=r<.14?"":r<.42?"l1 a":r<.78?"l2 a":"l3 a";}
   const dl=c.indexOf("a")>=0?' style="animation-delay:'+(k++*3)+'ms"':"";h+='<i class="'+c+'"'+dl+"></i>";}
  return '<div class="half">'+h+"</div>";};
 return half(y+"-01-01",y+"-06-30")+half(y+"-07-01",y+"-12-31");}
function vWelcome(){const y=defYear();
 const top=`<section class="wband"><div class="wrap"><div class="card-h" style="align-items:center"><p class="lbl">${esc(t("w_kicker",y))}</p></div>`+
  `<h1 class="wt">${esc(t("w_title",y))}</h1><div class="wscene" aria-hidden="true">${welcomeScene()}</div>`+
  `<div class="wrow"><p class="wlead">${esc(t("w_lead"))}</p><div class="wbtns"><button type="button" class="btn pri" data-act="startSetup">${esc(t("w_start"))}</button><button type="button" class="btn ghost" data-act="startDemo">${esc(t("w_demo"))}</button></div></div>`+deskLine()+`</div></section>`;
 const main=`<div class="wpts">`+["w_p1","w_p2","w_p3"].map(k=>`<div><i></i><p>${esc(t(k))}</p></div>`).join("")+`</div>`+
  `<div class="wfoot"><span>${esc(t("w_private"))}</span><button type="button" class="btn link" data-act="importFile">${esc(t("w_import"))}</button></div>`;
 return{top,main};}

/* ---------- setup ---------- */
function vSetup(){const y=drafts["s-year"]||defYear(),pre=HABIT_PRESETS;
 let h=`<div class="setup"><div class="card-h"><div><h1 class="yt">${esc(t("s_title"))}</h1><p class="sub">${esc(t("s_lead"))}</p></div><button type="button" class="btn sm" data-act="backWelcome">${esc(t("s_back"))}</button></div>`+
  `<div class="card"><div class="inline"><label class="f" for="s-year">${esc(t("f_year"))}<input id="s-year" type="number" inputmode="numeric" min="2000" max="2100" data-draft="s-year" value="${esc(y)}"></label>`+
  `<label class="f" for="s-week">${esc(t("se_week"))}<select id="s-week" data-draft="s-week"><option value="1"${drafts["s-week"]==="0"?"":" selected"}>${esc(t("se_mon"))}</option><option value="0"${drafts["s-week"]==="0"?" selected":""}>${esc(t("se_sun"))}</option></select></label></div></div>`+
  `<div class="card"><h2 class="ct">${esc(t("s_goals"))}</h2><p class="sub">${esc(t("s_goals_sub"))}</p>`;
 for(let i=0;i<3;i++){h+=`<div class="form${i?" proj":""}"><label class="f" for="sg-title-${i}">${esc(t("f_goal",i+1))}<input id="sg-title-${i}" type="text" maxlength="120" data-draft="sg-title-${i}" placeholder="${esc(t("ph_goal")[i])}" value="${esc(drafts["sg-title-"+i]||"")}"></label>`+
  `<label class="f" for="sg-why-${i}">${esc(t("f_why"))}<input id="sg-why-${i}" type="text" maxlength="240" data-draft="sg-why-${i}" placeholder="${esc(t("ph_why"))}" value="${esc(drafts["sg-why-"+i]||"")}"></label>`+
  `<label class="f" for="sg-steps-${i}">${esc(t("f_steps"))}<textarea id="sg-steps-${i}" rows="3" data-draft="sg-steps-${i}" placeholder="${esc(t("ph_steps"))}">${esc(drafts["sg-steps-"+i]||"")}</textarea></label></div>`;}
 h+=`</div><div class="card"><h2 class="ct">${esc(t("s_habits"))}</h2><p class="sub">${esc(t("s_habits_sub"))}</p><div class="chipset">`+
  pre.map((p,i)=>`<button type="button" aria-pressed="${UI.setupHabits.indexOf(i)>=0}" data-act="sHabit" data-id="${i}">${esc(p)}</button>`).join("")+
  UI.setupOwn.map((p,i)=>`<button type="button" aria-pressed="true" data-act="sOwn" data-id="${i}">${esc(p)}</button>`).join("")+`</div>`+
  `<div class="inline" style="margin-top:12px"><label class="f" for="s-own">${esc(t("f_own"))}<input id="s-own" type="text" maxlength="60" data-draft="s-own" data-enter="sOwnAdd" placeholder="${esc(t("ph_own"))}" value="${esc(drafts["s-own"]||"")}"></label><button type="button" class="btn" data-act="sOwnAdd">${esc(t("add"))}</button></div></div>`+
  `<div class="inline" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn pri" data-act="finishSetup">${esc(t("s_go"))}</button></div></div>`;
 return h;}

/* ---------- today ---------- */
function nudge(td,dn,st){let b=null,s=null;const d=parse(td),y=day(iso(addDays(d,-1)));
 if(dn)return"";
 if(isFresh(td)){b=t("nb_fresh_b");s=t("nb_fresh");}
 else if(td<yStart()){b=t("nb_pre_b",dayDiff(td,yStart()),Y());s=t("nb_pre");}
 else if(d.getDate()===1){b=t("nb_month_b");s=t("nb_month");}
 else if(wdOf(d)===0){b=t("nb_monday_b");s=t("nb_monday");}
 else if((y.items||[]).some(i=>i.s)){const it=y.items.filter(i=>i.s).pop();b=t("nb_yest_b",itemLabel(it));s=t("nb_yest");}
 return b?`<div class="banner" role="note"><div><b>${esc(b)}</b><span>${esc(s)}</span></div></div>`:"";}
function hero(main,dn){
 if(!main)return `<article class="hero"><div><p class="lbl">${esc(t("hero_lbl"))}</p><p class="hero-t">${esc(dn?t("hero_none_done"):t("hero_empty"))}</p><p class="foot" style="margin:0">${esc(dn?t("hero_none_done_s"):t("hero_empty_s"))}</p></div>`+
  (dn?"":`<div class="acts"><a class="btn pri" href="#goals">${esc(t("go_goals"))}</a></div>`)+`</article>`;
 const run=TM.id===main.id&&!TM.finished,g=goalById(main.goal);
 return `<article class="hero"><div class="hh"><p class="lbl">${esc(dn?t("hero_bonus"):t("hero_lbl"))}</p><p class="hero-t">${esc(main.text)}</p></div><div class="chips"><span class="chip">${esc(g?g.title:"")}</span><span class="chip">${esc(t("st_min",stepMin(main)))}</span>`+
  (main.total?`<span class="chip">${esc(t("chip_of",main.count||0,main.total))}</span>`:"")+(main.star?`<span class="chip star">${esc(t("chip_star"))}</span>`:"")+`</div>`+
  `<div class="timer" id="timer" data-id="${esc(main.id)}" aria-hidden="true"><svg viewBox="0 0 120 120"><circle class="tb" cx="60" cy="60" r="52"/><circle class="tr" cx="60" cy="60" r="52" stroke-dasharray="${CIRC.toFixed(2)}" stroke-dashoffset="0"/></svg><div class="tm"><span class="tn">${stepMin(main)}:00</span><span class="tl">${esc(t("t_min"))}</span></div></div>`+
  `<div class="acts"><button type="button" class="btn pri" data-act="timer" data-id="${esc(main.id)}">${esc(run?t("b_stop"):t("b_start",stepMin(main)))}</button><button type="button" class="btn ghost" data-act="done" data-id="${esc(main.id)}">${esc(t("done"))}</button><button type="button" class="btn ghost" data-act="skip" data-id="${esc(main.id)}">${esc(t("b_skip"))}</button></div>`+
  `<p class="foot">${esc(t("hero_foot"))}</p></article>`;}
function moreCard(more){if(!more.length)return"";
 return `<div class="card"><p class="lbl">${esc(t("more_h"))}</p><div class="rows">`+more.map(s=>{const g=goalById(s.goal);
  return `<div class="row"><div>${esc(s.text)}<small>${esc(g?g.title:"")} · ${esc(t("st_min",stepMin(s)))}${s.total?" · "+esc(t("chip_of",s.count||0,s.total)):""}</small></div><button type="button" class="btn sm" data-act="done" data-id="${esc(s.id)}">${esc(t("done"))}</button></div>`;}).join("")+`</div></div>`;}
function habitsCard(td){const hs=habitList();
 if(!hs.length)return `<div class="card"><p class="lbl">${esc(t("hab_h"))}</p><p class="sub">${esc(t("hab_empty"))}</p><div style="margin-top:10px"><button type="button" class="btn sm" data-act="openSettings" data-id="habits">${esc(t("hab_manage"))}</button></div></div>`;
 const on=habitsOn(td),wk=weekDays();
 return `<div class="card"><div class="card-h"><p class="lbl">${esc(t("hab_h"))}</p><button type="button" class="btn link" data-act="openSettings" data-id="habits">${esc(t("hab_manage"))}</button></div><div class="hl">`+
  hs.map(hb=>{const c=on.indexOf(hb.id)>=0,n=wk.filter(k=>habitsOn(k).indexOf(hb.id)>=0).length;
   return `<div class="hr"><button type="button" class="ck" role="checkbox" aria-checked="${c}" aria-label="${esc(hb.label)}" data-act="habit" data-id="${esc(hb.id)}"></button><span>${esc(hb.label)}<small>${esc(t("hab_week",n,wk.length))}</small></span><span class="cnt">${n}/${wk.length}</span></div>`;}).join("")+`</div></div>`;}
function doneCard(td){const its=(day(td).items||[]).map(itemLabel).concat(habitsOn(td).map(habitLabel)).filter(Boolean);if(!its.length)return"";
 return `<div class="card"><p class="lbl">${esc(t("done_h"))}</p><ul class="done-list">`+its.map(x=>`<li>${esc(x)}</li>`).join("")+`</ul></div>`;}
function reviewForm(rv){return `<div class="card"><p class="lbl">${esc(t("rv_lbl"))}</p><h2 class="ct">${esc(rv.last?t("rv_last"):t("rv_this"))}</h2><p class="sub">${esc(t("rv_sub"))}</p><div class="form">`+
  [["rv-good","rv_good"],["rv-hard","rv_hard"],["rv-change","rv_change"]].map(f=>`<label class="f" for="${f[0]}">${esc(t(f[1]))}<textarea id="${f[0]}" rows="2" data-draft="${f[0]}">${esc(drafts[f[0]]||"")}</textarea></label>`).join("")+
  `<div class="inline"><button type="button" class="btn acc" data-act="review" data-id="${esc(rv.key)}">${esc(t("rv_save"))}</button>${UI.reviewOpen?`<button type="button" class="btn" data-act="reviewClose">${esc(t("cancel"))}</button>`:""}</div></div></div>`;}
function dayNum(ds){return Math.round(Date.UTC(+ds.slice(0,4),+ds.slice(5,7)-1,+ds.slice(8,10))/864e5);}
function thoughtCard(n){const mode=UI.qMode||(n.getHours()>=4&&n.getHours()<17?"am":"pm"),L=QUOTES[mode],k=dayNum(iso(n)),q=L[k%L.length],a=AU[q[0]];
 const pr=mode==="am"?PRACTICE[(k+UI.mOff)%PRACTICE.length]:EVENING[(k+UI.mOff)%EVENING.length];
 return `<div class="card"><div class="card-h"><p class="lbl">${esc(mode==="am"?t("q_am"):t("q_pm"))}</p><div class="seg" role="group" aria-label="${esc(t("q_am"))} / ${esc(t("q_pm"))}"><button type="button" aria-pressed="${mode==="am"}" data-act="qmode" data-id="am">${esc(t("seg_am"))}</button><button type="button" aria-pressed="${mode==="pm"}" data-act="qmode" data-id="pm">${esc(t("seg_pm"))}</button></div></div>`+
  `<p class="qt">“${esc(q[1])}”</p><p class="qw">${esc(a.by)}, <i>${esc(a.src)}</i>${a.tr?" · "+esc(t("q_tr")):""}</p>`+
  `<p class="prac"><b>${esc(mode==="am"?t("prac_am"):t("prac_pm"))}:</b> ${esc(pr)}</p></div>`;}
function noteCard(td){const v=drafts.note!=null?drafts.note:(day(td).note||"");
 return `<div class="card"><label class="f" for="note"><span class="lbl" style="color:var(--muted)">${esc(t("note_h"))}</span><textarea id="note" rows="2" maxlength="280" data-draft="note" placeholder="${esc(t("note_ph"))}">${esc(v)}</textarea></label>`+
  `<div class="inline" style="margin-top:10px;align-items:center"><span class="note">${esc(t("note_s"))}</span><button type="button" class="btn sm" data-act="note">${esc(t("save"))}</button></div></div>`;}
function relLabel(ds){const n=dayDiff(todayStr(),ds);return n===0?t("rel_today"):n===1?t("rel_tom"):t("rel_in",n);}
function soonCard(td){const s=calList().filter(e=>e.date>=td&&dayDiff(td,e.date)<7);if(!s.length)return"";
 return `<div class="card"><p class="lbl">${esc(t("soon_h"))}</p><div class="hl">`+s.map(e=>`<div class="hr" style="grid-template-columns:auto minmax(0,1fr)"><span class="cnt">${esc(relLabel(e.date))}</span><span>${esc(e.text)}<small>${esc(L_().dLong(parse(e.date)))}</small></span></div>`).join("")+`</div></div>`;}
function whyCard(){const g=D.goals.find(x=>x.why)||D.goals[0];
 return `<div class="card"><p class="lbl">${esc(t("why_h"))}</p><p class="qt" style="font-size:19px">${esc(g&&g.why?g.why:t("why_empty"))}</p>`+(g&&g.ifthen?`<p class="sub"><b>${esc(t("ifthen_l"))}</b> ${esc(g.ifthen)}</p>`:"")+`</div>`;}
function lvl(n){return n>=3?3:n;}
function stripCard(td,st){let h=`<div class="card"><p class="lbl">${esc(t("strip_h"))}</p><div class="strip">`;
 for(let i=13;i>=0;i--){const ds=iso(addDays(parse(td),-i)),n=nOf(ds),c=["var(--empty)","var(--g1)","var(--g2)","var(--g3)"][lvl(n)];
  h+=`<span title="${esc(L_().dDay(parse(ds))+": "+t("steps",n))}" style="background:${c}${ds===td?";box-shadow:0 0 0 2px var(--sun)":""}"></span>`;}
 return h+`</div><p class="note" style="margin:10px 0 0">${esc(t("strip_s",st.best))}</p></div>`;}
function vToday(){const n=now(),td=iso(n),st=stats(),dn=nOf(td),main=pickMain(td),more=pickMore(td,main),rv=reviewDue();
 let h=`<div class="dayline"><h1>${esc(L_().dLong(n))}</h1><div class="pills">`+(dn?`<span class="pill ok">${esc(t("pill_filled"))}</span>`:"")+
  `<span class="pill">${esc(t("pill_streak",st.cur))}</span><span class="pill">${esc(t("pill_week",weekCount()))}</span></div></div>`+nudge(td,dn,st)+(D.settings.scene==="off"?"":dreamScene(td));
 return h+`<div class="cols"><div class="stack">`+hero(main,dn)+moreCard(more)+habitsCard(td)+(rv?reviewForm(rv):"")+doneCard(td)+`</div><div class="stack">`+affCard(td)+thoughtCard(n)+noteCard(td)+soonCard(td)+whyCard()+stripCard(td,st)+`</div></div>`;}

/* ---------- desktop app (Claude desktop app only) ---------- */
function deskCanOpen(){return !!(DESK&&DESK.install&&typeof DESK.install.open==="function");}
function deskLine(){if(UI.desk==="available")return `<p class="wdesk"><span>${esc(t("desk_w"))}</span><button type="button" class="btn sm ghost" data-act="deskInstall">${esc(t("desk_inst"))}</button></p>`;
 if(UI.desk==="installed"&&deskCanOpen())return `<p class="wdesk"><span>${esc(t("desk_have"))}</span><button type="button" class="btn sm ghost" data-act="deskOpen">${esc(t("desk_open"))}</button></p>`;
 return "";}
function deskSection(){if(UI.desk==="available")return `<section id="se-desk"><h3>${esc(t("desk_h"))}</h3><p class="note" style="margin:0 0 10px">${esc(t("desk_s"))} ${esc(t("desk_move"))}</p><button type="button" class="btn acc" data-act="deskInstall">${esc(t("desk_inst"))}</button></section>`;
 if(UI.desk==="installed"&&deskCanOpen())return `<section id="se-desk"><h3>${esc(t("desk_h"))}</h3><p class="note" style="margin:0 0 10px">${esc(t("desk_have"))}</p><button type="button" class="btn" data-act="deskOpen">${esc(t("desk_open"))}</button></section>`;
 return "";}
