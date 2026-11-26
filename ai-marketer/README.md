# From 0 to Brand (prototipas)

Sistema asmeninio prekės ženklo turiniui: žmogus daro tai, ką myli, o strategija, planas, tekstai ir
savaitinė peržiūra kuriami automatiškai, o išleidžiama tik po jo „taip".

## Kaip veikia
```
brief + balsas + taisyklės  →  strategija  →  savaitės planas  →  gamyba  →  patvirtinimas  →  planavimas  →  analitika
                                      ↑___________________________ pamokos ___________________________________|
```

## Greita pradžia
```bash
cd ai-marketer
python3 marketer.py onboard        # arba pasakyk Claude „pradėkime nuo nulio"
python3 marketer.py build          # tada atidaryk dashboard/index.html naršyklėje
python3 marketer.py check          # laiškų ir tekstų patikra pagal balso taisykles
python3 marketer.py new-week       # tuščias savaitės planas, hook'us užpildo Claude
python3 marketer.py status w48-05 scheduled   # tik po tavo „taip"
python3 marketer.py review         # savaitės peržiūra iš metrics/*.csv
```
Veikia tik su Python 3 (be papildomų bibliotekų). Dirbk su Claude šiame aplanke: jis perskaito `CLAUDE.md`.

## Aplankai
| Kelias | Paskirtis |
|---|---|
| `brand/` | brief, balsas (`voice.md`, `voice.json`), taisyklės, pamokos |
| `data/campaigns.json` | kampanijos, fazės, pilieriai |
| `data/plan/` | savaitės planai (vienetai ir būsenos) |
| `emails/` | laiškai kaip `.md` su antraštės laukais |
| `metrics/`, `reviews/` | rezultatai ir peržiūros |
| `dashboard/index.html` | sugeneruotas valdymo skydelis |

## Dar nepadaryta (kitas etapas)
Automatinis skelbimas ir DM (reikia prijungti socialinių tinklų įrankius), Reel studija (vaizdo montavimas),
karuselių studija, metrikų importas iš platformų. Dabar šiuos žingsnius atlieka Claude ir žmogus ranka.
