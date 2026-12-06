# Dreamwalk 2027: pardavimo rinkinys

Svajingas, pastelinis interaktyvus metų planuoklis anglų kalba, viename HTML faile: kasdienis kelias kaip mažas žaidimas, afirmacijų kortelės, vizijų lenta su savo nuotraukomis, tikslai, įpročiai ir 365 taškų metai. Pirkėjas jį atsidaro naršyklėje ir naudoja be paskyros, be prenumeratos ir be interneto. Tas pats planuoklis veikia ir Claude: iš tavo bendrinamos nuorodos pirkėjas gali jį įsidiegti kaip atskirą programėlę per Claude darbalaukio programą. Sukurtas pagal „Mano 2027“, bet be asmeninių duomenų, be AI trenerio ir be autorių teisių saugomų citatų.

## 1. Kas paruošta

| Failas | Kam |
|---|---|
| `dist/Dreamwalk-2027.zip` | **Tai ir parduodi.** Planuoklis + `START-HERE.txt` (instrukcija) + `LICENSE.txt` |
| `dist/dreamwalk-2027.html` | Tas pats planuoklis, be ZIP (savo bandymams) |
| `dist/dreamwalk-2027-demo.html` | Vieša demonstracija: tik pavyzdiniai duomenys, nėra kaip susikurti savo metų ar atkurti kopijos, mygtukas „Get your own copy“ |
| `listing/01…10.png` | 10 skelbimo nuotraukų, 2400×1800 px (4:3) |
| `buyer/` | Pirkėjo instrukcijos ir licencijos šaltiniai |
| `build.sh` | Perkuria `dist/` iš `src/` |
| `tools/` | Skelbimo nuotraukų ir ZIP kūrimo įrankiai |

**Claude artefaktai** (abu kol kas privatūs, matai tik tu):
- Pilna versija: https://claude.ai/artifact/59ozBr7kQRDoioNAMwJNBE (tai būtų pirkėjams skirta Claude nuoroda, žr. 3 skyrių)
- Demonstracija: https://claude.ai/artifact/6WdsCVA1g7d9jL6RUov2Au (šią galima viešinti skelbime kaip „Try the live demo“)

## 2. Prieš pradedant pardavinėti

- [ ] **Parduotuvės pavadinimas licencijoje.** ZIP'e esančiame `LICENSE.txt` dabar parašyta `YOUR SHOP NAME`. Parašyk man pavadinimą ir perkursiu (arba `SHOP_NAME="Tavo parduotuvė" ./build.sh`).
- [ ] **Parduotuvės nuoroda demonstracijoje.** Kai turėsi skelbimo nuorodą, perkursiu demonstraciją su `SHOP_URL`, ir joje atsiras mygtukas „Get your own copy“.
- [ ] **Claude nuoroda (jei renkiesi 3 skyriaus B būdą).** Pasidalink pilna versija viešai ir atsiųsk man nuorodą: įrašysiu ją į pirkėjo instrukciją ZIP'e (`CLAUDE_URL`).
- [ ] **Išbandyk kaip pirkėjas:** atsisiųsk ZIP, išarchyvuok, atidaryk Chrome → susikurk metus → Settings → „Download backup“ → „Start over“ → atkurk iš kopijos.
- [ ] **Pavadinimas.** „Dreamwalk 2027“ pasirinktas pavadinimas. Prieš skelbdama (-as) paieškok Etsy, Google ir EUIPO / USPTO prekių ženklų bazėse „Dreamwalk“: jei yra registruotas panašus ženklas planuoklių, programėlių ar skaitmeninių produktų klasėse, pasakyk, ir pervadinsiu (atsarginiai variantai: „Lemon Moon Planner“, „Open Door Year“).
- [ ] **AI naudojimo atskleidimas.** Etsy ir kai kurios kitos platformos prašo nurodyti, jei produktas kurtas su AI pagalba. Pasitikrink galiojančias taisykles ir, jei reikia, pridėk sakinį aprašyme.
- [ ] **Mokesčiai.** Etsy ir Gumroad paprastai patys surenka ES PVM už skaitmenines prekes, bet pasitikrink savo platformos taisykles. Parduodant per savo svetainę ES PVM (OSS) tenka tau. Lietuvoje pajamoms reikės individualios veiklos ar verslo liudijimo: geriausia pasitarti su buhalteriu ar VMI.

## 3. Kaip pirkėjas gaus planuoklį: du būdai

### A. Failas (pagrindinis, veikia visada)

Pirkėjas atsisiunčia ZIP, dukart spusteli HTML failą, ir planuoklis atsidaro naršyklėje. Nereikia nei Claude, nei jokios paskyros ar mokamo plano, veikia ir be interneto. Duomenys lieka toje naršyklėje.

### B. Programėlė per Claude (priedas prie failo)

1. claude.ai atsidaryk pilnos versijos artefaktą → **Share** → bendrinimas su visais, kas turi nuorodą. (Naujiems artefaktams nuorodos bendrinimas veikia mokamuose Claude planuose, pvz. Pro; tavo planas jį turi.)
2. Patikrink nuorodą kitame naršyklės profilyje ar su kita paskyra: ji turi atsidaryti.
3. Atsiųsk man nuorodą: perkursiu ZIP, ir pirkėjo instrukcijoje atsiras eilutė „Your Claude link: …“.
4. Pirkėjas atsidaro nuorodą **Claude darbalaukio programoje** (Mac, Windows, Linux; užtenka nemokamos Claude paskyros) ir paspaudžia **„Install as app“**. Šis mygtukas yra pačiame planuoklyje (pradžios ekrane ir nustatymuose), o Claude jį rodo ir puslapio meniu. Planuoklis gauna savo langą ir ikoną.

Ką svarbu žinoti apie B būdą:
- **„Install as app“ yra Claude beta funkcija.** Programėlei reikia interneto ir prisijungimo prie Claude. Telefone ir naršyklėje diegimo mygtukas nerodomas.
- **Duomenys lieka pirkėjo kompiuteryje,** ne Claude debesyje, ir tu jų nematai. Sinchronizavimo tarp įrenginių nėra, todėl atsarginės kopijos reikalingos ir čia.
- **Nuorodą gali naudoti bet kas, kas ją turi:** apriboti tik pirkėjams neišeina. Taip pat yra ir su failu, tačiau nuorodą persiųsti dar lengviau. Alternatyva: kviesti kiekvieną pirkėją el. paštu (Claude kvietimai, beta, iki 50 žmonių vienam artefaktui), bet tai rankinis darbas.
- **Nuoroda turi likti gyva.** Jei artefaktą ištrinsi ar nustosi bendrinti, pirkėjų Claude versija nustos veikti (failas veiks toliau). Privalumas: kai paskelbsi atnaujinimą, jis iškart pasieks visus.
- **Personalizuotos Claude kopijos kiekvienam pirkėjui nėra.** Iš kito žmogaus artefakto pirkėjas negali išsaugoti duomenų Claude saugykloje, todėl planuoklis duomenis laiko pačiame įrenginyje.

**Rekomendacija:** parduok ZIP (A), o Claude nuorodą (B) įdėk kaip priedą į instrukciją. Taip planuoklis veiks kiekvienam, o Claude naudotojai gaus programėlę.

## 4. Kur parduoti

- **Etsy**: didžiausia skaitmeninių planuoklių rinka. Įkelk `Dreamwalk-2027.zip` kaip „Digital file“. 10 nuotraukų tinka tiesiai (Etsy leidžia iki 10).
- **Gumroad / Payhip / Lemon Squeezy**: paprasčiau, mažesni mokesčiai, gali įdėti demonstracijos nuorodą.
- **Savo socialiniuose tinkluose**: Payhip ar Gumroad nuoroda + demonstracijos nuoroda.

**Telefonams (nebūtina):** vietinį HTML failą telefone atidaryti nepatogu. Jei nori, kad pirkėjai naudotų telefone, gali patalpinti pilną failą nemokamame statiniame hostinge (pvz., Netlify, Cloudflare Pages, GitHub Pages) ir nuorodą siųsti tik pirkėjams. Kiekvieno pirkėjo duomenys vis tiek liks jo naršyklėje, bet nuoroda gali būti perduota kitiems. `START-HERE.txt` jau turi punktą apie tokią nuorodą.

## 5. Kaina (orientacinė)

Skaitmeniniai planuokliai (PDF, Notion, Google Sheets) dažniausiai kainuoja apie 5–20 €. Interaktyvus, veikiantis be prenumeratos planuoklis su žaidimo elementu, vizijų lenta ir afirmacijų kortelėmis yra aukštesnio lygio nei PDF ar „vision board“ šablonas, todėl:
- **Starto kaina: 12 €** (pirmos 2–4 savaitės, kad atsirastų pirmi atsiliepimai)
- **Įprasta kaina: 19 €**

Prieš nustatydama (-as) kainą peržiūrėk 5–10 artimiausių konkurentų toje pačioje platformoje.

## 6. Skelbimo nuotraukų tvarka

1. `01-cover.png`: viršelis (pagrindinė nuotrauka)
2. `02-today.png`: „Today“: svajonių kelias su keliautoja, šachmatų figūromis ir citrinomis
3. `03-vision.png`: vizijų lenta, „My 2027 self“, afirmacijų kolekcija
4. `04-affirmations.png`: atversta afirmacijų kortelė (kiekvieną mėnesį nauja 30–31 kortelių kaladė)
5. `05-year.png`: „Year“: 365 taškai, statistika
6. `06-phone.png`: telefone
7. `07-themes.png`: „Dream“ šviesus ir tamsus + kitos temos
8. `08-goals.png`: tikslai ir žingsniai su minutėmis
9. `09-me.png`: gyvenimo ratas, ikigai, laiškas
10. `10-night.png`: vizijų lenta naktiniu režimu

Idėja vaizdo įrašui (Etsy leidžia 5–15 s): ekrano įrašas, kaip paspaudi figūrą, keliautoja nueina iki jos, pažymi, ir galiausiai atsidaro durys laiptų viršuje.

## 7. Skelbimo tekstas (Etsy / Gumroad)

**Pavadinimas (Etsy, iki 140 ženklų):**
Interactive 2027 Vision Board & Goal Planner, Dreamy Pastel Digital Planner, Affirmation Cards, Habit Tracker, No Subscription

**Pavadinimas (Gumroad / Payhip):**
Dreamwalk 2027: a dreamy planner you walk through, one small step a day

**Žymos (Etsy, 13 vnt.):**
`2027 planner`, `vision board 2027`, `digital planner`, `goal planner`, `habit tracker`, `affirmation cards`, `365 affirmations`, `pastel planner`, `manifestation`, `new year goals`, `dream life planner`, `self care planner`, `ikigai`

**Aprašymas:**

```
Walk into 2027, one small step at a time.

Imagine opening your planner and stepping into a soft pastel dreamscape: pink salt flats, a crescent moon, a goldfish floating by, and a little wanderer on a checkered path. Every small step you planned for today is a piece on that path. Tick them off one by one and she walks to the top of the white stairs, where a door opens. That's your day, done.

Dreamwalk 2027 is an interactive planner, vision board and habit tracker that runs in your web browser. No AI subscription needed, no account, no app store.

Try the live demo: [your demo link]

HOW IT FEELS
• Calm, not pushy. Steps are small (5 to 30 minutes) and a missed day never piles up.
• Playful. Your day is a little walk, not a to-do list.
• Yours. Your photos, your words, your pace.

WHAT'S INSIDE
• Today: your dream path with steps and habits, a timer that matches each step, a morning or evening thought, a one-line journal.
• 366 affirmation cards: a new themed deck every month (First Light in January, Open Heart in February … Open Door in December), with a different card for every day. Each day it asks "Open an affirmation card today?" Say yes and the card flips over, or say "not today". Collect the whole month.
• Vision: "My 2027 self", a vision board of up to 10 "I am / I have" cards with your own photos or dreamy art, linked to your goals, plus "A day in my dream life".
• Year: 365 dots that fill in as you show up, streaks, goal progress, important dates and a 2027 bingo card.
• Goals: up to three goals with a why, an if-then plan, small timed steps and monthly milestones.
• Me: a life wheel, an ikigai map, "I am someone who…" sentences, weekly reviews and a letter from December 31.
• Optional: one button copies a ready-made prompt you can paste into any AI chat you already use (free ones work) to turn your vision into a 12-week plan. The planner itself needs no AI.

MADE FOR REAL LIFE
• Built on well-known habit research (if-then plans, fresh starts, small wins), explained inside with sources.
• Dream look in light and dark (starry night mode), plus 4 calm colour themes. The walking scene can be switched off.

PRIVATE BY DESIGN
• No account, no subscription, no ads.
• Your plans and photos stay in your browser on your device. Nothing is uploaded.
• One-click backup file you can restore on any computer.

WHAT YOU GET
A ZIP file with:
• Dreamwalk-2027.html: the planner (one file)
• START-HERE.txt: a short guide
• LICENSE.txt: personal-use licence

HOW IT WORKS
1. Download and unzip.
2. Double-click the file. It opens in Chrome, Edge, Firefox or Safari.
3. Set up your year in about five minutes.
Works best on a computer. Works offline.

PLEASE NOTE
• This is a digital download. Nothing will be shipped.
• Your plans are saved in the browser you use, so keep regular backups (one click in Settings).
• For personal use only. Please don't share the file.
```

**Papildomas blokas, jei duodi Claude nuorodą (B būdas)**, įdėk po „HOW IT WORKS“:

```
BONUS: USE IT AS A DESKTOP APP
Your guide includes a link to install Dreamwalk as an app through the Claude desktop app (Mac, Windows or Linux). A free Claude account is enough. Claude's "Install as app" is a beta feature and needs an internet connection.
```

## 8. Dažni pirkėjų klausimai (galima įdėti į skelbimą)

- **Ar man reikia Claude?** Ne. Failas veikia bet kurioje naršyklėje. Claude reikia tik tam, kas nori programėlės (B būdas).
- **Ar veikia iPhone / Android?** Geriausiai kompiuteryje. Telefone vietinį failą atidaryti nepatogu; jei siūlai patalpintą versiją, nurodyk tai čia.
- **Ar mano duomenys privatūs?** Taip. Viskas lieka įrenginyje (ir nuotraukos), niekas nesiunčiama, ir pardavėjas jų nemato.
- **Ar reikia ChatGPT ar kito AI?** Ne. Planuoklis veikia be jokio AI. Mygtukas „Copy the prompt“ tik nukopijuoja tekstą, jei pirkėjas pats nori jį įklijuoti į savo AI pokalbį.
- **Kiek nuotraukų galiu įkelti?** Iki 10 vizijų kortelių. Nuotraukos automatiškai sumažinamos, kad tilptų naršyklėje.
- **Ar galima išjungti žaidimo sceną?** Taip: Settings → Look → „Dream walk on Today“ → Hide.
- **Ar galiu naudoti keliuose kompiuteriuose?** Taip: atsisiųsk atsarginę kopiją ir atkurk ją kitame kompiuteryje. Automatinio sinchronizavimo nėra.
- **Ar tiks 2028 metams?** Taip: nustatymuose galima pakeisti metus (2000–2100).
- **Ką daryti, jei išvaliau naršyklę?** Atkurti iš atsarginės kopijos. Be kopijos duomenų atgauti nepavyks, todėl kopija būtina.

## 9. Teisiniai dalykai

- **Citatos**: tik viešosios nuosavybės autoriai (Lao Dzė, Markas Aurelijus, Seneka, Epiktetas, W. James, A. Bennett, H. D. Thoreau, B. Franklin, R. W. Emerson, S. Johnson). Vertimai į anglų kalbą parengti šiam planuokliui.
- **Tyrimų aprašymai** perpasakoti savais žodžiais, su šaltiniais (Gollwitzer & Sheeran 2006, Fogg 2019, Dai, Milkman & Riis 2014, Lally ir kt. 2010, Amabile & Kramer 2011, Clear 2018, Hershfield 2011, Scullin ir kt. 2018).
- **Šriftai**: Fraunces ir Hanken Grotesk (SIL Open Font License, leidžia komercinį naudojimą). Kraunami iš Google Fonts; be interneto naudojami sistemos šriftai.
- **Pavyzdiniai duomenys** išgalvoti (tikslai, datos, laiškas, vizijų kortelės).
- **Iliustracijos** (svajonių peizažas, keliautoja, figūros, citrinos, kortelių fonai, vizijų lentos piešiniai) nupieštos kodu specialiai šiam planuokliui: jokių svetimų paveikslėlių, jokių nuotraukų iš interneto. Keliautoja yra originalus personažas (ne Disney ar kitų studijų Alisa), skelbime nerašyk „Alice in Wonderland“ kaip prekės pavadinimo.
- **Afirmacijos** (366: 12 mėnesių kaladžių po 29–31 kortelę, kiekvienai dienai skirtinga) parašytos šiam planuokliui, ne nukopijuotos iš kitų produktų.
- **„Vision board“, „ikigai“** yra bendros sąvokos, jas naudoti galima; konkurentų tekstų ir dizaino nekopijuok.
- **„Claude“** yra Anthropic prekės ženklas: skelbime minėk jį tik aprašomai („works with the Claude desktop app“), nenaudok jo logotipo ir nerašyk, kad produktą rekomenduoja Anthropic.
- Tai ne teisinė konsultacija: jei abejoji, pasitark su teisininku.

## 10. Kaip atnaujinti

- Kodas yra `src/` (svajonių scena, kortelės ir vizijų lenta: `src/dream.js`), visi programėlės tekstai yra `src/i18n.js`, afirmacijos ir vizijų sritys: `src/content.js`. Po pakeitimų paleisk `./build.sh`: perkuriami abu HTML ir ZIP (su `SHOP_NAME`, `SHOP_URL` ir `CLAUDE_URL`, jei juos naudoji).
- Naujos nuotraukos: `node tools/listing-images.js` (reikia Playwright su Chromium).
- Atnaujinus kodą, iš naujo paskelbk ir Claude artefaktą: B būdo pirkėjai gaus atnaujinimą automatiškai.
- **2028 m. leidimas:** pakeisk `2027` į `2028` `src/head.html` `<title>` eilutėje, ZIP ir failų pavadinimuose (`build.sh`, `tools/make_zip.py`) ir skelbimo tekstuose. Programėlė pati nuo spalio pasiūlo kitus metus.
