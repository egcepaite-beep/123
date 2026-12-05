// Renders the marketplace images in ../listing from the real app in demo mode.
// Usage: node tools/listing-images.js   (needs Playwright with Chromium; run build.sh first)
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'..');
const APP='file://'+path.join(ROOT,'dist','firstlight-2027.html');
const OUT=path.join(ROOT,'listing');
const RAW=fs.mkdtempSync(path.join(os.tmpdir(),'fl-raw-'));
fs.mkdirSync(OUT,{recursive:true});
const FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600..700;1,9..144,600..700&family=Hanken+Grotesk:wght@400..700&display=swap">';
const WASH='linear-gradient(170deg,#CFE2F7 0%,#E5DBF5 40%,#F8DDE8 75%,#FBE6EE 100%)';
const NIGHT='linear-gradient(160deg,#2B2152 0%,#4B3878 55%,#8E5E92 100%)';

async function settle(p){await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);}
async function openDemo(ctx,{palette='dream',theme='light',view='today'}={}){
 const p=await ctx.newPage();await p.goto(APP+'#demo');await settle(p);
 await p.click('#setbtn');
 await p.click(`[data-act=set][data-id="palette:${palette}"]`);await p.click(`[data-act=set][data-id="theme:${theme}"]`);
 await p.click('[data-act=closeModal]');
 await p.addStyleTag({content:'#top{display:none!important}.toast{display:none!important}'}); // hide the "sample data" banner and toasts
 await p.evaluate(v=>location.hash=v,view);await p.waitForTimeout(600);await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(300);return p;}
async function shot(ctx,file,opts,prep){const p=await openDemo(ctx,opts);if(prep)await prep(p);await p.screenshot({path:path.join(RAW,file)});await p.close();}
const openCard=async p=>{await p.click('[data-act=affOpen]');await p.waitForTimeout(1300);
 await p.evaluate(()=>{const a=document.querySelector('.aff');window.scrollTo(0,a.getBoundingClientRect().top+scrollY-90);});await p.waitForTimeout(300);};

function page(body,bg,ink){return `<!DOCTYPE html><html><head><meta charset="utf-8">${FONTS}<style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:900px;overflow:hidden;position:relative;background:${bg};color:${ink||'#2E2547'};font-family:"Hanken Grotesk",system-ui,sans-serif}
h1{font:700 54px/1.04 Fraunces,Georgia,serif;letter-spacing:-.02em;margin:14px 0 24px}
h1 em{font-style:italic;font-weight:650}
.k{font-size:17px;font-weight:600;margin:0;opacity:.8}
ul{list-style:none;padding:0;margin:0;display:grid;gap:13px;font-size:20px;line-height:1.35}
li{display:grid;grid-template-columns:16px 1fr;gap:14px;align-items:start}li::before{content:"";width:14px;height:14px;border-radius:50%;background:#F6D04D;margin-top:6px}
.small{font-size:16px;opacity:.8;margin:24px 0 0}
.browser{position:absolute;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 30px 70px rgba(40,20,70,.35)}
.browser .bar{height:30px;background:#ECE6F4;display:flex;gap:7px;align-items:center;padding:0 12px}.browser .bar i{width:11px;height:11px;border-radius:50%;background:#CFC4DE}
.browser img,.phone img{display:block;width:100%}
.phone{position:absolute;border:9px solid #1C1730;border-radius:40px;overflow:hidden;background:#1C1730;box-shadow:0 30px 60px rgba(40,20,70,.4)}
.cap{font:700 40px/1.1 Fraunces,Georgia,serif;letter-spacing:-.015em;margin:0}
.sub{font-size:19px;margin:10px 0 0;opacity:.8}
</style></head><body>${body}</body></html>`;}
const browser=(img,style)=>`<div class="browser" style="${style}"><div class="bar"><i></i><i></i><i></i></div><img src="${img}"></div>`;
function head(cap,sub){return `<div style="position:absolute;left:0;right:0;top:46px;text-align:center"><p class="cap">${cap}</p><p class="sub">${sub}</p></div>`;}

(async()=>{const px=process.env.HTTPS_PROXY||process.env.https_proxy;
 const b=await chromium.launch(px?{proxy:{server:px}}:{});
 const desk=await b.newContext({viewport:{width:1280,height:800},deviceScaleFactor:2});
 const phone=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true});
 for(const v of ['today','vision','year','goals','me'])await shot(desk,`desk-${v}.png`,{view:v});
 await shot(desk,'desk-aff.png',{view:'today'},openCard);
 await shot(desk,'th-dream-dark.png',{theme:'dark'});await shot(desk,'th-dream-vision.png',{view:'vision',theme:'dark'});
 await shot(desk,'th-forest.png',{palette:'forest',view:'year'});await shot(desk,'th-ocean-dark.png',{palette:'ocean',theme:'dark',view:'me'});
 for(const v of ['today','vision','me'])await shot(phone,`ph-${v}.png`,{view:v});
 const comp={
  '01-cover.png':page(`<div style="position:absolute;left:60px;top:0;bottom:0;width:430px;display:flex;flex-direction:column;justify-content:center">
   <p class="k">Firstlight · interactive planner for 2027</p><h1>Walk into 2027, <em>one small step at a time.</em></h1>
   <ul><li>A dreamy path you walk each day, like a little game</li><li>Affirmation cards you can choose to open</li><li>Vision board with your own photos</li><li>Goals, habits, 365-dot year, ikigai</li></ul>
   <p class="small">No account · no AI subscription needed · works offline</p></div>
   ${browser('desk-today.png','left:520px;top:90px;width:640px')}<div class="phone" style="left:940px;top:380px;width:230px"><img src="ph-today.png"></div>`,WASH),
  '04-affirmations.png':page(head('366 affirmation cards, one for each day','A new themed deck every month. Each day it asks: open today’s card? Say yes, or “not today”.')+
   browser('desk-aff.png','left:120px;top:170px;width:960px'),WASH),
  '06-phone.png':page(head('On your phone, tablet or computer','The same planner adapts to any screen, and works offline.')+
   ['ph-today.png','ph-vision.png','ph-me.png'].map((f,i)=>`<div class="phone" style="left:${150+i*320}px;top:190px;width:262px"><img src="${f}"></div>`).join(''),WASH),
  '07-themes.png':page(`<div style="position:absolute;left:0;right:0;top:40px;text-align:center"><p class="cap">Dreamy by day, starry by night</p><p class="sub">Dream look in light and dark, plus four calm colour themes for the plain-planner people.</p></div>`+
   [['desk-today.png','Dream · light'],['th-dream-dark.png','Dream · dark'],['th-forest.png','Forest'],['th-ocean-dark.png','Ocean · dark']].map((x,i)=>`<div style="position:absolute;left:${100+(i%2)*530}px;top:${150+Math.floor(i/2)*370}px">
    <div class="browser" style="position:relative;width:470px"><div class="bar"><i></i><i></i><i></i></div><img src="${x[0]}"></div><p style="margin:10px 0 0;font-weight:600;font-size:17px">${x[1]}</p></div>`).join(''),WASH)};
 const cctx=await b.newContext({viewport:{width:1200,height:900},deviceScaleFactor:2});
 for(const [name,html] of Object.entries(comp)){const f=path.join(RAW,'c-'+name+'.html');fs.writeFileSync(f,html);const p=await cctx.newPage();
  await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:path.join(OUT,name)});await p.close();}
 const copy=[['desk-today.png','02-today.png'],['desk-vision.png','03-vision.png'],['desk-year.png','05-year.png'],['desk-goals.png','08-goals.png'],['desk-me.png','09-me.png'],['th-dream-vision.png','10-night.png']];
 for(const [a,c] of copy)fs.copyFileSync(path.join(RAW,a),path.join(OUT,c));
 await b.close();fs.rmSync(RAW,{recursive:true,force:true});
 console.log('listing images written to',OUT);})();
