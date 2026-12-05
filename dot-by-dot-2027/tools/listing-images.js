// Renders the marketplace images in ../listing from the real app in demo mode.
// Usage: node tools/listing-images.js   (needs Playwright with Chromium; run build.sh first)
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'..');
const APP='file://'+path.join(ROOT,'dist','dot-by-dot-2027.html');
const OUT=path.join(ROOT,'listing');
const RAW=fs.mkdtempSync(path.join(os.tmpdir(),'dbd-raw-'));
fs.mkdirSync(OUT,{recursive:true});
const FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600..700&family=Hanken+Grotesk:wght@400..700&display=swap">';

async function settle(p){await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1400);}
async function openDemo(ctx,{palette='forest',theme='light',view='today'}={}){
 const p=await ctx.newPage();await p.goto(APP+'#demo');await settle(p);
 await p.click('#setbtn');
 await p.click(`[data-act=set][data-id="palette:${palette}"]`);await p.click(`[data-act=set][data-id="theme:${theme}"]`);
 await p.click('[data-act=closeModal]');
 await p.addStyleTag({content:'#top{display:none!important}'}); // hide the "sample data" banner
 await p.evaluate(v=>location.hash=v,view);await p.waitForTimeout(500);await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(200);return p;}
async function shot(ctx,file,opts){const p=await openDemo(ctx,opts);await p.screenshot({path:path.join(RAW,file)});await p.close();}

function page(body,bg){return `<!DOCTYPE html><html><head><meta charset="utf-8">${FONTS}<style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:900px;overflow:hidden;position:relative;background:${bg};font-family:"Hanken Grotesk",system-ui,sans-serif}
h1{font:700 56px/1.04 Fraunces,Georgia,serif;letter-spacing:-.02em;margin:14px 0 26px}
.k{font-size:17px;font-weight:600;margin:0;opacity:.8}
ul{list-style:none;padding:0;margin:0;display:grid;gap:14px;font-size:21px;line-height:1.35}
li{display:grid;grid-template-columns:16px 1fr;gap:14px;align-items:start}li::before{content:"";width:14px;height:14px;border-radius:50%;background:#5FB487;margin-top:6px}
.small{font-size:16px;opacity:.75;margin:26px 0 0}
.browser{position:absolute;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 30px 70px rgba(0,0,0,.35)}
.browser .bar{height:30px;background:#E7ECE8;display:flex;gap:7px;align-items:center;padding:0 12px}.browser .bar i{width:11px;height:11px;border-radius:50%;background:#C5CEC8}
.browser img,.phone img{display:block;width:100%}
.phone{position:absolute;border:9px solid #0D0F0E;border-radius:40px;overflow:hidden;background:#0D0F0E;box-shadow:0 30px 60px rgba(0,0,0,.4)}
.dots{display:grid;grid-template-columns:repeat(22,14px);gap:6px}.dots i{width:14px;height:14px;border-radius:50%}
.cap{font:700 40px/1.1 Fraunces,Georgia,serif;letter-spacing:-.015em;margin:0}
.sub{font-size:19px;margin:10px 0 0;opacity:.75}
</style></head><body>${body}</body></html>`;}
function dots(seed){let s=seed,h='';const r=()=>(s=(s*9301+49297)%233280)/233280;const c=['#2F6A4C','#4FA374','#9BE3B8','#3C6B53'];
 for(let i=0;i<66;i++){const x=r();h+=`<i style="background:${i===49?'#F4B400':i>49?'#2A5A42':x<.15?'#2A5A42':c[Math.floor(x*3)]}"></i>`;}return h;}
function cover(t,desk,phone){return page(`<div style="position:absolute;left:64px;top:0;bottom:0;width:440px;color:#EEF7F1;display:flex;flex-direction:column;justify-content:center">
 <p class="k">${t.k}</p><h1>${t.h}</h1><ul>${t.li.map(x=>`<li>${x}</li>`).join('')}</ul><p class="small">${t.s}</p>
 <div class="dots" style="position:static;margin-top:48px">${dots(7)}</div></div>
 <div class="browser" style="left:540px;top:84px;width:620px"><div class="bar"><i></i><i></i><i></i></div><img src="${desk}"></div>
 <div class="phone" style="left:930px;top:370px;width:236px"><img src="${phone}"></div>`,'#123D2A');}

(async()=>{const px=process.env.HTTPS_PROXY||process.env.https_proxy;
 const b=await chromium.launch(px?{proxy:{server:px}}:{});
 const desk=await b.newContext({viewport:{width:1280,height:800},deviceScaleFactor:2});
 const phone=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true});
 for(const v of ['today','year','goals','me'])await shot(desk,`desk-${v}.png`,{view:v});
 await shot(desk,'th-ocean.png',{palette:'ocean'});await shot(desk,'th-berry-dark.png',{palette:'berry',theme:'dark',view:'year'});
 await shot(desk,'th-forest-dark.png',{theme:'dark',view:'year'});await shot(desk,'th-mono.png',{palette:'mono',view:'me'});
 for(const v of ['today','year','me'])await shot(phone,`ph-${v}.png`,{view:v});
 // compose
 const comp={
  '01-cover.png':cover({k:'Interactive year planner · 2027',h:'One small step a day. A whole year of dots.',
   li:['Today: one 5-minute step with a timer','Year: 365 dots, streaks and charts','Goals, habits, life wheel and bingo','No account, no subscription, works offline'],
   s:'4 colour themes · light and dark · in English'},'desk-today.png','ph-today.png'),
  '06-phone.png':page(`<div style="position:absolute;left:0;right:0;top:56px;text-align:center;color:#14211A"><p class="cap">On your phone, tablet or computer</p><p class="sub">The same planner adapts to any screen.</p></div>
   ${['ph-today.png','ph-year.png','ph-me.png'].map((f,i)=>`<div class="phone" style="left:${150+i*320}px;top:200px;width:262px"><img src="${f}"></div>`).join('')}`,'#EEF2EE'),
  '07-themes.png':page(`<div style="position:absolute;left:0;right:0;top:44px;text-align:center;color:#14211A"><p class="cap">Four colour themes, light and dark</p><p class="sub">Forest, Ocean, Berry and Mono. Switch any time in Settings.</p></div>
   ${[['th-forest-dark.png','Forest · dark'],['th-ocean.png','Ocean'],['th-berry-dark.png','Berry · dark'],['th-mono.png','Mono']].map((x,i)=>`<div style="position:absolute;left:${100+(i%2)*530}px;top:${150+Math.floor(i/2)*380}px;width:470px">
    <div class="browser" style="position:relative;width:470px"><div class="bar"><i></i><i></i><i></i></div><img src="${x[0]}"></div><p style="margin:10px 0 0;font-weight:600;font-size:17px;color:#14211A">${x[1]}</p></div>`).join('')}`,'#EEF2EE')};
 const cctx=await b.newContext({viewport:{width:1200,height:900},deviceScaleFactor:2});
 for(const [name,html] of Object.entries(comp)){const f=path.join(RAW,'c-'+name+'.html');fs.writeFileSync(f,html);const p=await cctx.newPage();
  await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:path.join(OUT,name)});await p.close();}
 const copy=[['desk-today.png','02-today.png'],['desk-year.png','03-year.png'],['desk-goals.png','04-goals.png'],['desk-me.png','05-me.png']];
 for(const [a,c] of copy)fs.copyFileSync(path.join(RAW,a),path.join(OUT,c));
 await b.close();fs.rmSync(RAW,{recursive:true,force:true});
 console.log('listing images written to',OUT);})();
