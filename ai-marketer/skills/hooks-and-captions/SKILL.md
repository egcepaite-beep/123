---
name: hooks-and-captions
description: Rašo hook'us (pirmą eilutę) ir antraštes (caption) Instagram ir kitoms platformoms jo vartotojo balsu. Naudok, kai prašoma hook'o, caption, pirmos eilutės, viršelio teksto arba kvietimo veikti.
---

# Hook'ai ir caption'ai

Hook'as yra pirmoji eilutė, kurią mato žmogus (karuselės viršelis arba pirmieji reel'o žodžiai).
Caption'as yra tekstas po įrašu. Tikslas: nepažįstamas žmogus sustoja, supranta ir parašo vieną žodį komentaruose.

## 1. Pažink verslą (klausk vieną kartą)
Prieš pirmą hook'ą reikia keturių dalykų. Jei jų dar nežinai iš `brand/brief.md` ar pokalbio, paklausk vienoje žinutėje:
ką parduodi, kam, kokio vieno veiksmo nori, koks komentaro žodis. Tada prisimink ir nebeklausk.

## 2. Hook'ai
Parašyk **6 variantus** skirtingų formų, įvardyk, kurį rinktumeisi ir kodėl (viena eilute). **Renkasi žmogus, ne tu.**
Formos: klaida ir kodėl; „vidinis" teiginys; atotrūkis tarp situacijos ir rezultato; apvertimas; klausimas, kurį žmonės tikrai užduoda; „kaip" ir kam.

Taisyklės (patikrink kiekvieną):
- Pilni sakiniai, ne trumpų nuotrupų eilutė.
- Nepažįstamas supranta be konteksto (jokių vidinių žodžių).
- Įvardija klaidą arba teiginį ir pasako kodėl.
- Paprasti žodžiai.
- 3–10 žodžių.
- Šiltas, ne gąsdinantis.
- Jokių pažadų dėl pajamų, rezultatų ar laiko.

## 3. Caption'ai
Kai hook'as pasirinktas:
1. Hook'o eilutė.
2. Vienas „vidinis" punktas.
3. Pavyzdys, kurį galima įsivaizduoti (daiktas, akimirka, prieš ir po).
4. Posūkis („Ir štai kas svarbiausia:"), kuris paaiškina, ką tai reiškia žmogui.
5. Vienas kvietimas veikti su komentaro žodžiu DIDŽIOSIOMIS.

Trumpos eilutės su tuščia eilute tarp blokų, iki 500 ženklų, be hashtag sienų (0–5), 0–2 emoji ir ne hook'o eilutėje, be ilgų brūkšnių.

## Komentaro žodis ir automatinė žinutė (DM)
- Vienas žodis kiekvienam įrašui, trumpas ir lengvai rašomas. Naujam įrašui naujas žodis, kad matytum, kuris atnešė žmones.
- Nuoroda **ant mygtuko**, ne parašyta žinutės tekste.
- Failas: `content/captions/<vieneto id>.md`, DM dalis atskirta eilute `---dm---`, mygtukas eilute `mygtukas: Tekstas | https://...`.

## Prieš rodydamas
Paleisk `python3 marketer.py check`. Jei kas nors nepraeina, ištaisyk ir nerodyk nepavykusios versijos.

## Atsiliepimai
Keisk tik tai, ką žmogus paprašė. Jei jis sako „per daug pardavinėja" ar „skamba kaip dirbtinis intelektas", pasiūlyk tai išsaugoti kaip taisyklę (`python3 marketer.py rule "..."`).
