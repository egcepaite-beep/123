# From 0 to Brand (prototipas)

Sistema asmeninio prekės ženklo turiniui: žmogus daro tai, ką myli, o strategija, planas, tekstai ir
savaitinė peržiūra kuriami automatiškai, o išleidžiama tik po jo „taip".

## Kaip veikia
```
brief + balsas + taisyklės  →  strategija  →  savaitės planas  →  gamyba  →  patvirtinimas  →  planavimas  →  analitika
                                      ↑___________________________ pamokos ___________________________________|
```

## Paprastas kelias (3 žingsniai)
```bash
cd ai-marketer
python3 marketer.py setup        # 13 klausimų, galima nutraukti ir tęsti vėliau
python3 marketer.py new-month    # tušti kito mėnesio įrašai, Claude užpildo hook'us ir caption'us
python3 marketer.py export-plan  # CSV su patvirtintais įrašais (output/)
```
Pokalbyje su Claude tiesiog parašykite „set up my brand" ir „plan next month": `CLAUDE.md` ir `skills/` nurodo, ką daryti.
Pilnesnė versija (savaitinė peržiūra, studijos, laiškai) aprašyta žemiau.

## Kalbos
`settings.json` turi dvi nepriklausomas kalbas: `ui_language` (skydelis, pranešimai, studija) ir `content_language` (kalba, kuria kuriamas turinys ir pagal kurią tikrinamos taisyklės). Palaikoma `lt` ir `en`. Laikinai pakeisti galima per `MARKETER_LANG=en` ir `MARKETER_CONTENT_LANG=en`.

## Greita pradžia
```bash
cd ai-marketer
python3 marketer.py setup          # arba pasakyk Claude „pradėkime nuo nulio"
python3 marketer.py build          # tada atidaryk dashboard/index.html naršyklėje
python3 marketer.py check          # laiškų ir tekstų patikra pagal balso taisykles
python3 marketer.py new-week       # tuščias savaitės planas, hook'us užpildo Claude
python3 marketer.py status w48-05 scheduled   # tik po tavo „taip"
python3 marketer.py review         # savaitės peržiūra iš metrics/*.csv
python3 marketer.py serve          # studija: http://127.0.0.1:8765 (skydelis + Carousel Studio)
python3 marketer.py export-carousel first-carousel   # PNG 1080x1350 į output/ (reikia: pip install playwright && playwright install chromium)
```
Veikia tik su Python 3 (be papildomų bibliotekų). Dirbk su Claude šiame aplanke: jis perskaito `CLAUDE.md`.

## Aplankai
| Kelias | Paskirtis |
|---|---|
| `settings.json` | sąsajos ir turinio kalbos |
| `brand/` | brief, balsas (`voice.md`, `voice.json`), taisyklės, pamokos |
| `data/campaigns.json` | kampanijos, fazės, pilieriai |
| `data/plan/` | savaitės planai (vienetai ir būsenos) |
| `emails/` | laiškai kaip `.md` su antraštės laukais |
| `content/carousels/` | karuselės kaip JSON (redaguojamos Carousel Studio arba per Claude) |
| `content/media/` | jūsų nuotraukos karuselėms |
| `content/captions/` | caption'ai ir automatinės žinutės (DM) su mygtuku |
| `skills/setup/`, `skills/monthly-plan/` | vedlys ir mėnesio plano instrukcijos Claude |
| `skills/hooks-and-captions/` | hook'ų ir caption'ų taisyklės (Claude skill) |
| `metrics/`, `reviews/` | rezultatai ir peržiūros |
| `dashboard/index.html` | sugeneruotas valdymo skydelis |

## Dar nepadaryta (kitas etapas)
Automatinis skelbimas ir DM (reikia prijungti socialinių tinklų įrankius), Reel studija (vaizdo montavimas),
Story ir Email studijos, metrikų importas iš platformų. Carousel Studio PNG eksportas (`export-carousel`) dar neišbandytas su Python playwright, tik redaktorius ir vaizdas. Dabar šiuos žingsnius atlieka Claude ir žmogus ranka.
