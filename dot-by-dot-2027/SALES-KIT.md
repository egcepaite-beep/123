# Dot by Dot 2027: pardavimo rinkinys

Interaktyvus metų planuoklis anglų kalba, viename HTML faile. Pirkėjas jį atsidaro naršyklėje ir naudoja be paskyros, be prenumeratos ir be interneto. Tas pats planuoklis veikia ir Claude: iš tavo bendrinamos nuorodos pirkėjas gali jį įsidiegti kaip atskirą programėlę per Claude darbalaukio programą. Sukurtas pagal „Mano 2027“, bet be asmeninių duomenų, be AI trenerio ir be autorių teisių saugomų citatų.

## 1. Kas paruošta

| Failas | Kam |
|---|---|
| `dist/Dot-by-Dot-2027.zip` | **Tai ir parduodi.** Planuoklis + `START-HERE.txt` (instrukcija) + `LICENSE.txt` |
| `dist/dot-by-dot-2027.html` | Tas pats planuoklis, be ZIP (savo bandymams) |
| `dist/dot-by-dot-2027-demo.html` | Vieša demonstracija: tik pavyzdiniai duomenys, nėra kaip susikurti savo metų ar atkurti kopijos, mygtukas „Get your own copy“ |
| `listing/01…07.png` | 7 skelbimo nuotraukos, 2400×1800 px (4:3) |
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
- [ ] **Pavadinimas.** Paieškok Etsy ir Google „Dot by Dot planner“: jei yra panašus prekės ženklas, rinkis kitą pavadinimą.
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

- **Etsy**: didžiausia skaitmeninių planuoklių rinka. Įkelk `Dot-by-Dot-2027.zip` kaip „Digital file“. 7 nuotraukos tinka tiesiai.
- **Gumroad / Payhip / Lemon Squeezy**: paprasčiau, mažesni mokesčiai, gali įdėti demonstracijos nuorodą.
- **Savo socialiniuose tinkluose**: Payhip ar Gumroad nuoroda + demonstracijos nuoroda.

**Telefonams (nebūtina):** vietinį HTML failą telefone atidaryti nepatogu. Jei nori, kad pirkėjai naudotų telefone, gali patalpinti pilną failą nemokamame statiniame hostinge (pvz., Netlify, Cloudflare Pages, GitHub Pages) ir nuorodą siųsti tik pirkėjams. Kiekvieno pirkėjo duomenys vis tiek liks jo naršyklėje, bet nuoroda gali būti perduota kitiems. `START-HERE.txt` jau turi punktą apie tokią nuorodą.

## 5. Kaina (orientacinė)

Skaitmeniniai planuokliai (PDF, Notion, Google Sheets) dažniausiai kainuoja apie 5–20 €. Interaktyvus, veikiantis be prenumeratos planuoklis su grafikais yra aukštesnio lygio, todėl:
- **Starto kaina: 9 €** (pirmos 2–4 savaitės, kad atsirastų pirmi atsiliepimai)
- **Įprasta kaina: 14 €**

Prieš nustatydama (-as) kainą peržiūrėk 5–10 artimiausių konkurentų toje pačioje platformoje.

## 6. Skelbimo nuotraukų tvarka

1. `01-cover.png`: viršelis (pagrindinė nuotrauka)
2. `02-today.png`: „Today“: 5 min. žingsnis su laikmačiu
3. `03-year.png`: „Year“: 365 taškai, KPI
4. `04-goals.png`: tikslai ir gairės
5. `05-me.png`: gyvenimo ratas, „I am someone who…“
6. `06-phone.png`: telefone
7. `07-themes.png`: 4 spalvų temos, tamsus režimas

Idėja vaizdo įrašui (Etsy leidžia 5–15 s): ekrano įrašas, kaip paspaudi „Done“ ir „Year“ puslapyje nusidažo taškas.

## 7. Skelbimo tekstas (Etsy / Gumroad)

**Pavadinimas (Etsy, iki 140 ženklų):**
Interactive 2027 Goal & Habit Planner, Digital Year Dashboard, Daily 5-Minute Steps, Habit Tracker, Works Offline in Your Browser

**Pavadinimas (Gumroad / Payhip):**
Dot by Dot 2027: the interactive year planner in one file

**Žymos (Etsy, 13 vnt.):**
`2027 planner`, `digital planner`, `goal planner`, `habit tracker`, `interactive planner`, `year planner`, `goal setting`, `new year goals`, `daily planner`, `productivity planner`, `self improvement`, `offline planner`, `life planner`

**Aprašymas:**

```
One small step a day. A whole year of dots.

Dot by Dot 2027 is an interactive year planner that runs in your web browser. Pick up to three goals, break them into 5-minute steps and watch your year fill in, one dot per day.

Try the live demo: [your demo link]

WHAT'S INSIDE
• Today: one 5-minute step with a built-in timer, daily habits, a morning or evening thought and a one-line journal.
• Year: 365 dots that fill in as you show up, streaks, goal progress, a 30-day habit chart, important dates and a 2027 bingo card.
• Numbers: track savings, kilometres or books with a monthly chart against your target path.
• Goals: up to three goals, each with a "why" and an if–then plan, repeating steps and monthly milestones.
• Me: a life wheel (now vs. end of year), "I am someone who…" sentences, weekly reviews and a letter from December 31.

MADE FOR REAL LIFE
• Missed a day? No backlog. One step tomorrow is enough.
• Built on well-known habit research (if–then plans, fresh starts, small wins), explained inside with sources.
• 4 colour themes, light and dark mode.

PRIVATE BY DESIGN
• No account, no subscription, no ads.
• Your plans stay in your browser on your device. Nothing is uploaded.
• One-click backup file that you can restore on any computer.

WHAT YOU GET
A ZIP file with:
• Dot-by-Dot-2027.html: the planner (one file)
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
Your guide includes a link to install Dot by Dot as an app through the Claude desktop app (Mac, Windows or Linux). A free Claude account is enough. Claude's "Install as app" is a beta feature and needs an internet connection.
```

## 8. Dažni pirkėjų klausimai (galima įdėti į skelbimą)

- **Ar man reikia Claude?** Ne. Failas veikia bet kurioje naršyklėje. Claude reikia tik tam, kas nori programėlės (B būdas).
- **Ar veikia iPhone / Android?** Geriausiai kompiuteryje. Telefone vietinį failą atidaryti nepatogu; jei siūlai patalpintą versiją, nurodyk tai čia.
- **Ar mano duomenys privatūs?** Taip. Viskas lieka įrenginyje, niekas nesiunčiama, ir pardavėjas jų nemato.
- **Ar galiu naudoti keliuose kompiuteriuose?** Taip: atsisiųsk atsarginę kopiją ir atkurk ją kitame kompiuteryje. Automatinio sinchronizavimo nėra.
- **Ar tiks 2028 metams?** Taip: nustatymuose galima pakeisti metus (2000–2100).
- **Ką daryti, jei išvaliau naršyklę?** Atkurti iš atsarginės kopijos. Be kopijos duomenų atgauti nepavyks, todėl kopija būtina.

## 9. Teisiniai dalykai

- **Citatos**: tik viešosios nuosavybės autoriai (Lao Dzė, Markas Aurelijus, Seneka, Epiktetas, W. James, A. Bennett, H. D. Thoreau, B. Franklin, R. W. Emerson, S. Johnson). Vertimai į anglų kalbą parengti šiam planuokliui.
- **Tyrimų aprašymai** perpasakoti savais žodžiais, su šaltiniais (Gollwitzer & Sheeran 2006, Fogg 2019, Dai, Milkman & Riis 2014, Lally ir kt. 2010, Amabile & Kramer 2011, Clear 2018, Hershfield 2011, Scullin ir kt. 2018).
- **Šriftai**: Fraunces ir Hanken Grotesk (SIL Open Font License, leidžia komercinį naudojimą). Kraunami iš Google Fonts; be interneto naudojami sistemos šriftai.
- **Pavyzdiniai duomenys** išgalvoti (tikslai, datos, laiškas).
- **„Claude“** yra Anthropic prekės ženklas: skelbime minėk jį tik aprašomai („works with the Claude desktop app“), nenaudok jo logotipo ir nerašyk, kad produktą rekomenduoja Anthropic.
- Tai ne teisinė konsultacija: jei abejoji, pasitark su teisininku.

## 10. Kaip atnaujinti

- Kodas yra `src/`, visi programėlės tekstai yra `src/i18n.js`. Po pakeitimų paleisk `./build.sh`: perkuriami abu HTML ir ZIP (su `SHOP_NAME`, `SHOP_URL` ir `CLAUDE_URL`, jei juos naudoji).
- Naujos nuotraukos: `node tools/listing-images.js` (reikia Playwright su Chromium).
- Atnaujinus kodą, iš naujo paskelbk ir Claude artefaktą: B būdo pirkėjai gaus atnaujinimą automatiškai.
- **2028 m. leidimas:** pakeisk `2027` į `2028` `src/head.html` `<title>` eilutėje, ZIP ir failų pavadinimuose (`build.sh`, `tools/make_zip.py`) ir skelbimo tekstuose. Programėlė pati nuo spalio pasiūlo kitus metus.
