/* ---------- content ---------- */
// Quotes: public-domain authors only. Lines marked tr:1 are translations written for this planner.
const AU={
 lao:{by:"Lao Tzu",src:"Tao Te Ching",tr:1},
 ma:{by:"Marcus Aurelius",src:"Meditations",tr:1},
 senL:{by:"Seneca",src:"Letters to Lucilius",tr:1},
 senB:{by:"Seneca",src:"On the Shortness of Life",tr:1},
 senI:{by:"Seneca",src:"On Anger",tr:1},
 epD:{by:"Epictetus",src:"Discourses",tr:1},
 epE:{by:"Epictetus",src:"Enchiridion",tr:1},
 jam:{by:"William James",src:"The Principles of Psychology",tr:0},
 ben:{by:"Arnold Bennett",src:"How to Live on 24 Hours a Day",tr:0},
 tho:{by:"Henry David Thoreau",src:"Walden",tr:0},
 fra:{by:"Benjamin Franklin",src:"Poor Richard's Almanack",tr:0},
 eme:{by:"Ralph Waldo Emerson",src:"Society and Solitude",tr:0},
 joh:{by:"Samuel Johnson",src:"The Vision of Theodore",tr:0}
};
const QUOTES={
 am:[
  ["lao","A journey of a thousand miles begins with a single step."],
  ["lao","Do the difficult while it is still easy; do the great while it is still small."],
  ["ma","At dawn, when you are slow to rise, keep this thought ready: I am rising to do the work of a human being."],
  ["ma","What stands in the way becomes the way."],
  ["ma","Stop arguing about what a good person should be. Be one."],
  ["senL","Everything else belongs to others; time alone is ours."],
  ["senL","While we put things off, life runs past."],
  ["senL","Begin to live at once, and count each day as a separate life."],
  ["senB","It is not that we have a short time to live, but that we waste much of it."],
  ["epD","No great thing comes into being all at once; not even a bunch of grapes or a fig."],
  ["jam","Seize the very first possible opportunity to act on every resolution you make."],
  ["ben","You wake up in the morning, and lo! your purse is magically filled with twenty-four hours."],
  ["tho","If you have built castles in the air, your work need not be lost; that is where they should be. Now put the foundations under them."],
  ["fra","Well done is better than well said."],
  ["eme","Write it on your heart that every day is the best day in the year."]
 ],
 pm:[
  ["ma","Don't trouble yourself by picturing your whole life at once. Ask of each thing as it comes: what here is actually unbearable?"],
  ["senI","When the lamp is taken away and all is quiet, I examine my whole day and go back over what I did and said."],
  ["fra","Lost time is never found again."],
  ["joh","The chains of habit are generally too small to be felt till they are too strong to be broken."],
  ["jam","Never suffer an exception to occur till the new habit is securely rooted in your life."],
  ["ma","The universe is change; life is how you see it."],
  ["epE","Some things are up to us, and some are not."],
  ["tho","I went to the woods because I wished to live deliberately."],
  ["lao","Knowing others is wisdom; knowing yourself is enlightenment."],
  ["senL","Take hold of every hour. Grasp today's work and you will depend less on tomorrow."],
  ["ma","Perfection of character: to live each day as if it were the last, without agitation, without sluggishness, without pretence."]
 ]};
const PRACTICE=[
 "Count ten slow exhales. If you lose count, start again at one, without judging.",
 "Do one ordinary thing slowly and fully: coffee, brushing your teeth, making the bed.",
 "Move your attention from your feet to the top of your head and simply notice where you are tense.",
 "Write three specific things you are grateful for, with one sentence on why for each.",
 "Picture today's hardest moment and see yourself handling it calmly.",
 "Two minutes by a window, with no phone and no music.",
 "Name what you feel in three precise words. Begin with “I notice I feel…”",
 "Write by hand for five minutes without stopping or correcting. No one will read it.",
 "Decide where today's best hour goes, and what it will not go to.",
 "Cross out or postpone one thing on today's list that does not really need doing.",
 "Breathe in for four, hold for four, breathe out for six. Repeat five times.",
 "Look at one familiar object as if for the first time and find five details you never noticed.",
 "Silently wish three people well: someone close, someone you barely know, and someone difficult.",
 "For two minutes, move at half your usual speed: walk, drink, get dressed."
];
const EVENING=[
 "Write tomorrow's first step on paper, then put your phone in another room.",
 "Name one thing that went well today and why it happened.",
 "Empty your head onto paper: every open loop, one per line.",
 "What did today teach you? One sentence is enough.",
 "Dim the lights an hour before bed and choose something slow: a book, a stretch, a shower.",
 "Forgive yourself one thing from today, the way you would forgive a friend.",
 "Set out what tomorrow's first five minutes need: shoes, notebook, the open file."
];
// [title, finding, how the planner uses it, source]
const SCIENCE=[
 ["If–then plans","Deciding in advance “if X happens, I will do Y” makes people much more likely to follow through.","Every goal has its own if–then plan.","Gollwitzer & Sheeran, 2006: a review of 94 studies"],
 ["Five minutes is enough","Starting is the hardest part. A step too small to put off gets started more often, and once started it often continues.","Every step starts at five minutes (you can give it more), and that is enough for the day to count.","Habit research, e.g. B. J. Fogg, Tiny Habits, 2019"],
 ["Fresh starts","People take up goals more often after time landmarks: a Monday, the first of the month, a birthday.","Mondays and new months greet you as a clean slate.","Dai, Milkman & Riis, 2014"],
 ["One missed day changes nothing","In a study of habit formation, missing a single opportunity barely affected the habit. Long breaks were the risk.","After a break you get a welcome back, not a backlog.","Lally et al., 2010"],
 ["About 66 days","In the same study, a new behaviour became automatic after about 66 days for a typical participant, anywhere from 18 to 254.","The streak carries you through the first two months, the hardest part.","Lally et al., 2010"],
 ["Small wins","Of everything that lifts motivation at work, the strongest is the sense of making progress, even in small steps.","Every step fills a dot, and you watch the year grow.","Amabile & Kramer, The Progress Principle, 2011"],
 ["Who you become","Habits last longer when they become part of who you are, not just a task on a list.","The “I am someone who…” sentences on the Me page.","James Clear, Atomic Habits, 2018"],
 ["Your future self","People who feel close to their future selves make more choices that pay off in the long run.","The letter from December 31.","Hershfield, 2011"],
 ["Write it down, let it go","People who spent five minutes before bed writing tomorrow's to-do list fell asleep faster than those who wrote about tasks already done.","The evening prompt: put tomorrow's first step on paper.","Scullin et al., 2018"]
];
// [full name, short label for the chart]
const AREAS=[["Money","Money"],["Work and business","Work"],["Health and body","Health"],["Family and partner","Family"],["Friends","Friends"],["Home","Home"],["Learning","Learning"],["Rest and joy","Rest"]];
const HABIT_PRESETS=["Move 30 minutes","Read 10 pages","In bed by 23:00","Drink 2 litres of water","5 minutes of quiet","Practise a language for 10 minutes","No phone in the first hour","Stretch for 5 minutes"];
const PALETTES=[["dream",["#3A2E5C","#E89AB4","#F6D04D"]],["forest",["#123D2A","#5FB487","#F4B400"]],["ocean",["#0E2E52","#5B9BD5","#FF7A59"]],["berry",["#4A1239","#C76AA3","#E9B949"]],["mono",["#1B1B1B","#7D7D78","#D23A3F"]]];

/* ---------- sample year (demo) ---------- */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const BINGO_IDEAS=["Run 10 km","Watch a sunrise","Read 12 books","Swim in a lake","Try a new sport","A weekend without a phone","Learn a new recipe","Write a letter by hand","Visit a new city","Go to a concert","Plant something","Fix something with my own hands","Volunteer for a day","Call an old friend","Sleep under the stars","€3,000 saved"];
function buildSample(year,keep){
 const Y=String(year),P=String(year-1),D=m=>Y+"-"+m;
 const d=defaults(year);
 Object.assign(d.settings,{start:P+"-12-01",palette:keep.palette,theme:keep.theme,weekStart:keep.weekStart,scene:keep.scene==="off"?"off":"on"});
 d.goals=[
  {id:"g1",title:"Run a 10 km race by October",success:"I cross the finish line of an official 10 km race.",why:"To feel strong and have energy for the people I love.",ifthen:"If it rains, I do 20 minutes of strength exercises at home."},
  {id:"g2",title:"Save a €3,000 safety cushion",success:"€3,000 sits in a separate savings account on December 31.",why:"So an unexpected bill is an inconvenience, not a crisis.",ifthen:"If I want to buy something over €50, I wait 48 hours."},
  {id:"g3",title:"Finish an online UX design course",success:"All 24 lessons done and one case study published.",why:"I want work that feels creative, and this is the first door.",ifthen:"If I'm too tired after work, I watch only the first 5 minutes of the next lesson."}];
 const st=[
  ["a1","g1","Put running shoes by the door",0,D("01-03")],
  ["a2","g1","Download a beginner 10 km plan",0,D("01-05")],
  ["a3","g1","Walk and run for 20 minutes",24,17],
  ["a4","g1","Find a 10 km race in October",0,D("02-09")],
  ["a5","g1","Register for the race",0,null],
  ["a6","g1","Buy proper running socks",0,null],
  ["b1","g2","Open a separate savings account",0,D("01-04")],
  ["b2","g2","Set up an automatic €250 transfer on payday",0,D("01-11")],
  ["b3","g2","List every subscription I pay for",0,D("02-02")],
  ["b4","g2","Cancel one unused subscription",0,D("02-03")],
  ["b5","g2","List one unused thing for sale",6,2],
  ["b6","g2","Compare two electricity offers",0,null],
  ["c4","g3","Install Figma and create an account",0,D("01-06")],
  ["c1","g3","Watch the next lesson",24,11],
  ["c2","g3","Sketch three ideas for the case study",0,null],
  ["c3","g3","Ask a designer friend for feedback",0,null]];
 const rep={},once={};
 st.forEach((s,i)=>{const o={goal:s[1],text:s[2],o:i+1};if(s[3]){o.total=s[3];o.count=0;rep[s[0]]=s[4];}else if(s[4]){o.done=true;o.doneAt=s[4];once[s[4]]=(once[s[4]]||[]).concat(s[0]);}d.steps[s[0]]=o;});
 d.habits=[["h1","Move 30 minutes"],["h2","Read 10 pages"],["h3","In bed by 23:00"],["h4","5 minutes of quiet"]].map((h,i)=>({id:h[0],label:h[1],o:i+1}));
 const rnd=mulberry(year*7+3),today=Y+"-06-16",pr=[.55,.5,.4,.35];
 const brk=k=>k>=D("03-08")&&k<=D("03-12");
 for(let x=parse(P+"-12-01");iso(x)<today;x=addDays(x,1)){const k=iso(x);if(brk(k))continue;
  const late=k>=D("06-07"),warm=k<Y;const r=rnd();
  if(!late&&!once[k]&&r<(warm?.4:.17))continue;
  const items=[],h={};
  (once[k]||[]).forEach(id=>items.push({t:d.steps[id].text,s:id}));
  d.habits.forEach((hb,i)=>{if(rnd()<pr[i]*(warm?.6:1))h[hb.id]=1;});
  if(!warm){["a3","c1","b5"].forEach(id=>{const s=d.steps[id];if(s.count<rep[id]-(id==="b5"?0:1)&&rnd()<(id==="b5"?.03:.16)){s.count++;items.push({t:s.text,s:id,c:s.count});}});}
  if(!items.length&&!Object.keys(h).length)h.h1=1;
  if(items.length)d.days[k]={items};if(Object.keys(h).length)d.hlog[k]=h;}
 [["06-14","c1"],["06-15","a3"]].forEach(f=>{const k=D(f[0]),s=d.steps[f[1]],day=d.days[k]||(d.days[k]={items:[]});s.count++;day.items.push({t:s.text,s:f[1],c:s.count});});
 ["a3","c1","b5"].forEach(id=>{const s=d.steps[id];let k=D("06-11");while(s.count<rep[id]){const day=d.days[k]||(d.days[k]={items:[]});if(!day.items.some(i=>i.s===id)){s.count++;day.items.push({t:s.text,s:id,c:s.count});}k=iso(addDays(parse(k),-3));}});
 {const n={};Object.keys(d.days).sort().forEach(k=>(d.days[k].items||[]).forEach(it=>{if(it.c!=null)it.c=n[it.s]=(n[it.s]||0)+1;}));}
 const note=(k,v)=>{(d.days[k]||(d.days[k]={items:[]})).note=v;};
 note(D("06-15"),"Ran in the rain and loved it.");
 note(D("06-14"),"Lesson 11 done. Figma finally makes sense.");
 note(D("06-12"),"Picnic with friends, four hours without a phone.");
 note(D("05-29"),"Sold the old bike for €120.");
 note(D("03-20"),"First 5 km without stopping!");
 d.metrics=[{id:"m1",label:"Savings",unit:"€",kind:"level",start:0,target:3000,vals:{"01":250,"02":540,"03":790,"04":1060,"05":1320}},
  {id:"m2",label:"Kilometres run",unit:"km",kind:"total",start:0,target:500,vals:{"01":14,"02":22,"03":19,"04":38,"05":47}}];
 [["01","Running plan chosen",1],["01","Savings account open",1],["03","First 5 km without stopping",1],["03","€750 saved",1],
  ["06","Course halfway: lesson 12",0],["06","€1,500 saved",0],["09","10 km in training",0],["09","Case study draft",0],
  ["10","Race day",0],["12","€3,000 saved",0],["12","Case study published",0]]
  .forEach((m,i)=>{d.milestones["ms"+i]={month:Y+"-"+m[0],text:m[1],done:!!m[2],o:i};});
 [["02-14","Course module 1 deadline"],["06-18","Race registration closes"],["06-21","Mum's birthday"],["07-05","Holiday by the sea"],["10-10","10 km race day"]]
  .forEach((e,i)=>{d.dates["e"+i]={date:D(e[0]),text:e[1],o:i};});
 const B=BINGO_IDEAS;
 const on=[1,4,5,6,7,10];d.bingo=B.map((b,i)=>({text:b,done:on.indexOf(i)>=0}));
 d.wheel=[[4,7],[6,7],[5,8],[7,8],[5,7],[6,7],[4,8],[3,6]].map(w=>({now:w[0],target:w[1]}));
 d.identity=["keeps small promises to myself","moves every day, even if only for 10 minutes","chooses the long run over right now"];
 d.letter="Hi,\n\nIt's December 31 and I'm writing from the other side of the year. I ran the 10 km in October: slowly, smiling, with my sister waiting at the finish. The savings account says €3,000, and I check it without fear now.\n\nThe course was the hardest part. Some weeks I only managed five minutes a day. It still counted.\n\nWhat I'm proudest of isn't one big day. It's the dots: far more filled than empty.\n\nSee you next year.";
 d.letterSaved=Y+"-01-03";
 const ws=k=>iso(weekStartOf(parse(k),d.settings.weekStart));
 d.reviews[ws(D("06-07"))]={good:"Ran three times, once in the rain.",hard:"Late evenings on my phone.",change:"The phone charges in the kitchen from 22:30.",at:D("06-13")};
 d.reviews[ws(D("05-31"))]={good:"Finished lesson 10 and actually enjoyed it.",hard:"Two days off sick.",change:"Smaller steps when energy is low.",at:D("06-06")};
 d.reviews[ws(D("05-24"))]={good:"Sold the old bike.",hard:"A busy week at work.",change:"Run before work on Tuesday and Thursday.",at:D("05-30")};
 [["a3",20],["c1",15],["c2",10],["b6",15],["a5",10]].forEach(m=>{d.steps[m[0]].min=m[1];});
 d.self="In "+Y+" I am calm, strong and curious. I keep small promises to myself, and my days have room for running, learning and the people I love.";
 d.vision=[
  {id:"v1",cat:0,text:"I have the energy to run 10 km and still dance at the after-party.",goal:"g1",img:""},
  {id:"v2",cat:4,text:"I have €3,000 set aside, and money feels calm instead of scary.",goal:"g2",img:""},
  {id:"v3",cat:3,text:"I do creative design work that people thank me for.",goal:"g3",img:""},
  {id:"v4",cat:6,text:"I swim in the sea on a slow summer morning.",goal:"",img:""},
  {id:"v5",cat:2,text:"I have a bright home with plants on every windowsill.",goal:"",img:""},
  {id:"v6",cat:8,text:"I end most days with ten quiet minutes and a clear head.",goal:"",img:""}];
 d.story="I wake up a few minutes before the alarm and the kitchen is full of light. Coffee by the window, ten quiet minutes, then a short run along the river. "+
  "At work I'm sketching screens for a small studio, and someone says my case study is the reason they called me. "+
  "After work I meet my sister for dinner and I pay without checking my balance first, because the cushion is there. I'm in bed by eleven, tired in a good way.";
 d.ikigai=["Making things look lovely, long walks, deep talks","Explaining things simply, noticing details","Calm, clear help with everyday money","Design, teaching, writing","Help people feel calm about money through clear, friendly design"];
 [["06-03",7],["06-05",37],["06-08",13],["06-10",0],["06-12",44],["06-15",24]].forEach(a=>{d.aff.log[D(a[0])]=a[1];});d.aff.skip[D("06-11")]=1;
 return d;}

/* ---------- affirmation deck (original lines written for this planner) ---------- */
const AFFS=[
 "I am allowed to begin small.","My future self is cheering for the step I take today.","I already have what I need to start.",
 "Good things find their way to me.","I keep the promises I make to myself.","I move gently, and I keep moving.",
 "My home feels calm, warm and mine.","I am becoming the person I picture.","Money comes to me with ease and stays with care.",
 "I trust the timing of my year.","I am proud of how far I have already come.","I give myself the kindness I give my friends.",
 "Rest is part of my plan, not a break from it.","I choose progress over perfect.","My body is strong, and I thank it every day.",
 "I am open to surprises even better than my plans.","Every small step opens a door.","I say yes to what lights me up.",
 "I let go of what was never mine to carry.","My ideas matter, and I share them.","I stay calm in the middle of busy days.",
 "Love is easy to give and easy to receive.","I learn quickly, and I enjoy learning.","I welcome new places, new people and new chances.",
 "I make something beautiful every week.","I am exactly where I need to be to begin.","My dreams can be big while my steps stay small.",
 "I have time for what matters to me.","I am the calm in my own story.","Today I choose one brave thing.",
 "I deserve the life I am building.","I speak to myself with warmth.","Plenty is already on its way to me.",
 "I finish what I start, one piece at a time.","I am surrounded by people who want good things for me.","My energy is precious, and I spend it well.",
 "I can do hard things slowly.","Every morning is a fresh first light.","I trust myself to figure it out.",
 "I celebrate small wins out loud.","Joy is on my to-do list.","I am growing lighter, freer and clearer.",
 "My work is meaningful, and it is seen.","A quiet strength carries me.","I am grateful for this ordinary, lovely day.",
 "I walk toward my dreams, and they walk toward me.","I keep my heart open and my boundaries clear.","Done today beats perfect someday.",
 "I am writing a year I will love to remember.","Small and steady is my superpower."];

/* ---------- vision board areas: [label, [sky, ground] colours, art motif] ---------- */
const VCATS=[
 ["Health & body",["#FDE9C9","#F6BACB"],"lemon"],["Love & family",["#F9D3E0","#E4C8F3"],"parasols"],
 ["Home",["#D9E8F8","#F6D8E5"],"door"],["Career & work",["#E2DBF7","#C7E0F5"],"stairs"],
 ["Money & security",["#FFF1C4","#F5D1BA"],"coins"],["Learning & growth",["#D9EFE5","#E2D8F5"],"chess"],
 ["Travel & adventure",["#CDE5F7","#F8DAE5"],"mountains"],["Creativity & play",["#FBDFC8","#E3CDF3"],"fish"],
 ["Inner peace",["#2B285A","#6A4E8E"],"moon"],["Friends & community",["#F6D6E3","#FCEAC2"],"balloons"]];
