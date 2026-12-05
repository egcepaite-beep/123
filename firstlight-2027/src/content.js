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
 ["05-20","05-27","06-01","06-02","06-03","06-05","06-06","06-08","06-09","06-10","06-12","06-13","06-14","06-15"].forEach(k=>{d.aff.log[D(k)]=affFor(D(k));});d.aff.skip[D("06-11")]=1;
 return d;}

/* ---------- affirmation decks: one deck per month, one different card for each day (original lines written for this planner) ---------- */
// [deck name, theme, cards]: card n is the card for day n of that month.
const AFF_DECKS=[
 ["First Light","new beginnings",["I begin again, gently and on purpose.","This year has room for the person I am becoming.","I start small, and small is enough.","My first step today counts more than a perfect plan.","I am allowed to want more for my life.","I trust myself to learn as I go.","Every morning gives me a fresh page.","I choose one thing and I do it well.","I keep the promises I make to myself.","I don't need to feel ready to begin.","My future self is cheering for me.","My goals are clear and my steps are kind.","I am building a life that fits me.","Today I show up, even for five minutes.","I have what I need for the next step.","My pace is my own, and it is working.","I welcome new habits like new friends.","I am proud of myself for starting.","I make space for what matters most.","I am more capable than I was last year.","Each small yes builds a bigger yes.","I release last year and keep its lessons.","I can change my plan and still keep going.","I am consistent, not perfect.","My days are shaped by what I repeat.","I am becoming someone I admire.","I give my dreams a time and a place.","I notice my progress, however quiet.","I am exactly where the path begins.","I carry today's light into tomorrow.","A whole month of small steps stands behind me."]],
 ["Open Heart","love and self-kindness",["I speak to myself the way I speak to someone I love.","My heart is open and my boundaries are clear.","I am worthy of care, including my own.","Love comes to me easily and stays gently.","I forgive myself for what I didn't know.","I let people see the real me.","I am a warm place for the people I love.","I receive kindness without explaining it away.","My body deserves tenderness today.","I choose relationships that feel like home.","I give freely and keep enough for myself.","I am lovable on my slow days too.","I listen to understand, not to answer.","Today I celebrate every kind of love in my life.","I let small moments of joy count.","I am patient with my heart while it grows.","I say what I need, kindly and clearly.","My softness is a strength.","I draw in people who are good for me.","I let old hurts become old news.","I am a good friend to myself.","I make room for laughter today.","My love makes ordinary days brighter.","I trust the people who have earned it.","I am allowed to rest in someone's care.","I meet myself with curiosity, not judgement.","My heart knows the way, and I listen.","I am grateful for the love already here.","Love grows wherever I water it."]],
 ["Small Shoots","growth and patience",["I grow a little every day, even when I can't see it.","Slow progress is still progress.","I am patient with what is still growing.","My roots are getting stronger.","I water my goals with small actions.","I am learning, and learning takes time.","I let myself be a beginner.","Mistakes are part of how I grow.","Asking for help is a wise move.","I make room for new ideas.","Every step I take shapes what comes next.","I am stretching toward the light.","I trust the season I am in.","I celebrate the tiny green shoots.","I bounce back a little faster each time.","I choose growth over comfort today.","I pull out one weed of worry at a time.","I feed my mind with good things.","My habits are quietly changing my life.","I welcome the change that is coming.","I bloom in my own time.","I can do hard things slowly.","I am open to becoming more.","I keep going when it feels ordinary.","Every season teaches me something.","My effort today is a gift to my future.","I give myself room to try again.","I notice how far I have already come.","Growth looks good on me.","I trust small beginnings.","I am planted where I can grow."]],
 ["Light Rain","renewal and letting go",["I let go of what no longer fits.","Yesterday's worries wash away.","I can release and still remember.","Every rain brings something new to life.","My feelings pass through like weather.","I let fresh air into my mind.","I put down one thing I don't need to carry.","Clearer skies are on their way.","I am allowed to start over at any time.","I give myself a gentle reset today.","I am lighter when I stop holding on.","I welcome change as a friend.","I clear space for what I truly want.","My mind is calm like still water after rain.","I let others be who they are.","I choose peace over being right.","I tidy one small corner of my life.","I forgive, and I move on.","I listen to the quiet after the storm.","Endings make room for new things.","I am refreshed and ready.","I let go of needing to control everything.","I find something new in a familiar day.","I welcome softness into my routine.","I breathe out what I don't need.","I can rest and still move forward.","A fresh start is always open to me.","Simple things renew me.","I am at peace with what I cannot change.","I carry only what helps me grow."]],
 ["In Bloom","confidence and joy",["I let myself shine without shrinking.","I am confident in who I am becoming.","Joy is on my to-do list.","I take up space with kindness.","My ideas are worth sharing.","I say yes to what lights me up.","I am proud of my progress, out loud.","I deserve to enjoy my own life.","I bring colour to ordinary days.","I trust my voice.","I let beauty find me today.","I am comfortable being seen.","I celebrate small wins with real joy.","My presence makes a difference.","I am blooming in my own way.","I choose delight on purpose.","I am brave enough to be myself.","I accept compliments and believe them.","Good things are growing in my life.","I am open to fun, play and surprise.","I wear my confidence like sunlight.","I let my strengths lead today.","I make something just because I love it.","I notice beauty in small details.","I give off calm and warmth.","My happiness matters.","I am glad to be exactly me.","I invite more lightness into my day.","I trust my creative spark.","I open one petal at a time.","I let today be lovely."]],
 ["Golden Hour","gratitude and presence",["I am grateful for this ordinary, lovely day.","I slow down and notice what is good.","This moment is enough.","I savour the small pleasures.","I am present with the people I love.","I find gold in simple hours.","I thank my body for all it does.","The evening light reminds me to rest.","I am grateful for how far I have come.","I live today, not someday.","I notice three good things before bed.","I put my phone down and look around.","I appreciate what I already have.","My life is full of quiet gifts.","I take a breath before I rush.","I enjoy the journey as much as the goal.","I am content and still curious.","I say thank you more often.","I let warmth fill my day.","I make memories, not just plans.","I am rich in moments.","I am here, and here is good.","I treasure the people who make me laugh.","Gratitude softens my worries.","I celebrate how much is going right.","I find calm in the middle of my day.","I am grateful for my own effort.","I rest in what is already beautiful.","Today I choose to notice the light.","Half the year is lived, and I am thankful for it."]],
 ["Salt & Sun","adventure and rest",["I say yes to a little adventure.","I give myself permission to rest.","I am free to choose my own way.","I explore with an open heart.","New places bring out new parts of me.","I let summer slow me down.","I make time for play.","I trust myself in the unknown.","I welcome new places, new people and new chances.","Rest is part of my plan, not a break from it.","I follow my curiosity today.","I feel the sun and let go of the rush.","I am brave in small, real ways.","My life has room for the unplanned.","I collect moments, not things.","I am at home wherever I am kind to myself.","Sometimes I take the scenic route.","I recharge without guilt.","I am open to surprises even better than my plans.","I let myself be refreshed.","I travel light in body and mind.","I say yes to joy and no to overload.","I swim in the present moment.","Adventures can be small and still count.","I give my mind a holiday.","I find freedom in simple days.","I let the waves carry my worries away.","I am rested and ready.","I bring the holiday feeling into my week.","I see the world with fresh eyes.","I come back to my goals with new energy."]],
 ["Ripe Lemons","plenty and money",["Plenty is already on its way to me.","Money comes to me with ease and stays with care.","I make the most of what I have.","I turn sour moments into something sweet.","I take good care of what I have.","I deserve to feel safe with money.","I spend in line with what I value.","My savings grow a little every month.","I welcome chances to earn.","I am resourceful and creative.","There is enough for me and for others.","I am proud of my wise choices.","I look at my numbers calmly.","I invest in things that last.","My work has value, and I charge for it.","I give generously from a full cup.","I see chances where others see problems.","My future self thanks me for today's choices.","I am open to receiving.","I build security one small step at a time.","I set down money worries I can't act on today.","I celebrate every bit of progress.","I am harvesting what I planted.","I have more than I notice.","I make thoughtful choices with joy.","Plenty shows up in many forms in my life.","I trust myself with bigger goals.","I make room for good things to arrive.","My efforts are bearing fruit.","I enjoy what I have earned.","I am thankful for this season of plenty."]],
 ["Clear Desk","focus and learning",["I start this season with a clear mind.","I focus on one thing at a time.","I love learning new things.","My work is meaningful, and it is seen.","I finish what I start, one piece at a time.","I plan my day around what matters.","I am a calm and capable learner.","I protect my best hours for my best work.","Curiosity leads me well.","I trust my skills and keep sharpening them.","I ask good questions.","My desk is clear and so is my mind.","I make steady progress on big things.","I am focused, present and productive.","I welcome feedback as a gift.","I take breaks that make me sharper.","I give this task my full attention.","I get a little more skilled every day.","My ideas get clearer when I write them down.","I set boundaries that protect my focus.","I am proud of my effort and my rest.","I learn something new every week.","I meet deadlines with calm.","Every lesson moves me forward.","I enjoy the satisfaction of done.","I am someone who follows through.","I trust the system I have built.","I make my work a little better each day.","I am ready for new responsibilities.","I end the month with clear priorities."]],
 ["Lantern Glow","courage and inner strength",["A quiet strength carries me.","I am braver than I feel.","I carry my own light into dark places.","I face what is hard, one step at a time.","I trust myself to handle what comes.","Fear can come along, but it doesn't drive.","I do the brave thing before I feel ready.","I stay steady when the wind picks up.","I have come through hard days before, and I will again.","I stand up for what matters to me.","My courage grows each time I use it.","I choose action over worry.","I am resilient and resourceful.","I speak up kindly and clearly.","My light helps others find their way.","I take one brave step today.","I keep going when no one is watching.","I am stronger than my doubts.","I trust my inner compass.","I can be scared and still succeed.","I meet challenges with patience.","I protect my peace.","I believe in my ability to grow.","I am calm in the middle of change.","I celebrate my courage, big and small.","I am the steady one in my own story.","I let go of other people's doubts.","I am proud of the hard things I did.","No one can dim my light.","I trust the path, even in the fog.","I glow from the inside out."]],
 ["Warm Hands","rest, home and people",["My home feels calm, warm and mine.","I rest without needing to earn it.","I slow down and gather my energy.","I am surrounded by people who want good things for me.","I make my space cosy and kind.","I let the evenings be quiet.","I nourish my body with warm, good food.","I reach out to someone I care about.","I belong, and I help others belong.","I give thanks for my people.","I let my body recover.","I make room for gentle routines.","I say no when I need to protect my rest.","I share what I have.","Small kindnesses fill my week.","I let myself be looked after.","I am a good neighbour and a good friend.","I find joy in simple comforts.","I keep my energy for what matters.","I sleep well and wake rested.","I help without losing myself.","I am grateful for the hands that help me.","I am at home in my own skin.","I bring warmth wherever I go.","I honour my need for quiet.","I spend time with people who lift me up.","I am thankful for shelter, food and love.","I let gentleness lead the day.","I rest so I can shine again.","I am held by a circle of care."]],
 ["Open Door","celebration and looking back",["I celebrate how far I have walked this year.","I am proud of who I became this year.","I honour the small steps that got me here.","I let go of what didn't happen, kindly.","I give myself credit for showing up.","I make space for joy and rest.","I enjoy the glow of the season.","I look back with gratitude, not judgement.","I share my light with the people I love.","I am ready for what comes next.","I close this year with a full heart.","I celebrate other people's wins too.","I let this month be gentle.","I keep the lessons and leave the weight.","I am excited about the door that is opening.","I trust the year I am walking into.","I give and receive with joy.","I rest because I worked hard.","I find magic in small rituals.","I am thankful for every step, even the missed ones.","The longest night reminds me the light returns.","I dream boldly about next year.","I reflect, then I let it be.","I am surrounded by warmth.","I let today be full of wonder.","I savour slow days.","I write down what I want to remember.","I wrote a year I am proud of.","I choose the feeling I want to carry forward.","I am grateful for the person I am today.","I step through the open door with hope."]]];
const AFF_LEN=[31,29,31,30,31,30,31,31,30,31,30,31];
const AFFS=[].concat(...AFF_DECKS.map(d=>d[2]));
const AFF_OFF=AFF_LEN.map((_,m)=>AFF_LEN.slice(0,m).reduce((a,b)=>a+b,0));
// the card for a date: day n of month m
function affFor(ds){const m=Number(ds.slice(5,7))-1,d=Number(ds.slice(8,10));return AFF_OFF[m]+Math.min(d,AFF_LEN[m])-1;}
function affMonth(i){let m=11;while(m>0&&AFF_OFF[m]>i)m--;return m;}

/* ---------- vision board areas: [label, [sky, ground] colours, art motif] ---------- */
const VCATS=[
 ["Health & body",["#FDE9C9","#F6BACB"],"lemon"],["Love & family",["#F9D3E0","#E4C8F3"],"parasols"],
 ["Home",["#D9E8F8","#F6D8E5"],"door"],["Career & work",["#E2DBF7","#C7E0F5"],"stairs"],
 ["Money & security",["#FFF1C4","#F5D1BA"],"coins"],["Learning & growth",["#D9EFE5","#E2D8F5"],"chess"],
 ["Travel & adventure",["#CDE5F7","#F8DAE5"],"mountains"],["Creativity & play",["#FBDFC8","#E3CDF3"],"fish"],
 ["Inner peace",["#2B285A","#6A4E8E"],"moon"],["Friends & community",["#F6D6E3","#FCEAC2"],"balloons"]];
