# Erasmus+ TUKE – portál pre študentov FEI

Interaktívny prototyp webového portálu, cez ktorý sa študent FEI TUKE prihlási na Erasmus+ študijný pobyt a po nominácii si dohodne predmety (Learning Agreement).
Vypracované v rámci predmetu UX (3. odovzdávka – funkčný prototyp v Reacte).

Autorka: Lucia Műllerová

Dizajnový jazyk: [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines), implementovaný knižnicou [Konsta UI](https://konstaui.com) (téma iOS).
Technológie: React 19, TypeScript, Vite, Tailwind CSS 4, Konsta UI, React Router.

**Živá ukážka (bez inštalácie):** <https://ux-mullerova-erasmus.netlify.app> · **Video:** <https://youtu.be/AzcIkcdsPfA>

<p align="center"><img src="docs/obrazky/00-nahlad.jpg" alt="Prehľad portálu na počítači a na mobile" width="860"></p>

**Obsah:**
[Inštalácia a spustenie](#inštalácia-a-spustenie) ·
[Videoprezentácia](#videoprezentácia) ·
[Reflexia](#reflexia) ·
[Deklarácia použitia generatívnej AI](#deklarácia-použitia-generatívnej-ai) ·
[Nepovinné podklady](#nepovinné-podklady)

---

## Inštalácia a spustenie

Potrebné: [Node.js](https://nodejs.org) vo verzii 20.19 alebo novšej (odporúčaná 22 LTS).

```bash
npm install
npm run dev
```

Aplikácia sa otvorí na adrese, ktorú vypíše terminál (štandardne <http://localhost:5173>).

Zostavenie produkčnej verzie: `npm run build` (výsledok v priečinku `dist`), náhľad: `npm run preview`.

### Ako prototyp používať

- **Prihlásenie:** „Prihlásiť sa cez TUKE“ → ľubovoľný login a heslo (napr. `lm` / `heslo`). Meno študenta sa odvodí od prvého písmena loginu.
- **Jazyk:** prepínač SK | EN v hlavičke.
- **Testovací režim 🧪** (tlačidlo vľavo dole) – nie je súčasťou navrhovanej aplikácie, slúži na ukážku scenárov:
  - *Simulovaný čas* – posunie stav mobility: výberové konanie, nominácia, pred mobilitou (pred / po odoslaní Learning Agreementu), počas mobility, po mobilite. Pri neskoršom čase sa doplní ukážková odoslaná prihláška.
  - *Scenáre* – rýchly skok na PP01, PP02, PS1, PS2 a PS3.
- Dáta sú lokálne (bez backendu), po obnovení stránky sa stav vynuluje.

### Scenáre

| ID | Scenár | Ako ho vyskúšať |
|---|---|---|
| PP01 | Podanie prihlášky na študijný pobyt (hlavný) | Prihlásenie → Prehľad → Výzvy → Erasmus+ študijný pobyt 2027/28 → Začať prihlášku → Výber škôl, Údaje, Prílohy (v ľubovoľnom poradí) → Skontrolovať a odoslať → Stav prihlášky (aj stiahnutie PDF) |
| PS1 | Neplatný súbor v prílohách (problémový) | V Prílohách nahraj súbor v inom formáte (napr. `.txt`, `.docx`) alebo väčší ako 5 MB → chybová hláška pri dokumente s dôvodom a možnosť nahrať iný súbor |
| PS2 | Žiadna otvorená výzva (neštandardný) | Testovací režim → „PS2 – Žiadna otvorená výzva“ → Upozorniť ma na novú výzvu / Zobraziť zatvorené |
| PP02 | Learning Agreement – dohoda o predmetoch (hlavný, nad rámec povinných) | Testovací režim → „PP02 – Learning Agreement“ → Vyplniť Learning Agreement → ku každému predmetu FEI vybrať náhradu (alebo pridať vlastný predmet) → spolu 30 kreditov → Odoslať na schválenie → Stav schvaľovania (aj PDF) |
| PS3 | Predmet sa na partnerskej škole neotvoril (problémový, nad rámec povinných) | Testovací režim → „PS3 – Predmet sa neotvoril“ → na Prehľade „Upraviť Learning Agreement“ → vybrať novú náhradu → Odoslať zmenu → Stav zmeny |

---

## Videoprezentácia

🎬 Video (max. 3 min, YouTube – neverejné): **<https://youtu.be/AzcIkcdsPfA>**

Obsah: hlavný scenár PP01, problémový scenár PS1 (a PS2), responzivita (počítač, tablet, mobil).

---

## Reflexia

> ✏️ *Návrh pripravený podľa toho, čo sa počas práce reálne udialo. Prečítaj, uprav a prepíš vlastnými slovami – reflexia sa hodnotí (2 body) a má byť tvoja.*

**Výsledok a najdôležitejšie zmeny oproti digitálnemu prototypu:**
Funkčný prototyp pokrýva povinné scenáre PP01, PS1 a PS2 a navyše PP02 (Learning Agreement) a PS3 (zmena predmetov počas mobility). Oproti digitálnemu prototypu v2 je celé rozhranie postavené na Konsta UI podľa Apple HIG, má skutočných 64 partnerských škôl FEI s mapou, prepínač SK / EN, časti prihlášky v ľubovoľnom poradí, skutočný náhľad nahratých súborov, PDF prihlášky aj Learning Agreementu a je prispôsobené pre mobil a tablet.

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne:**
- Pevné poradie častí prihlášky (Výber škôl → Údaje → Prílohy). Študent často nemá všetky dokumenty naraz, preto sa časti dajú vypĺňať v ľubovoľnom poradí a zvýraznený je len odporúčaný ďalší krok.
- Chybové hlášky hore na stránke – pri dlhšom formulári ich študent nevidel. Hláška je teraz pri tlačidle, kde študent práve je, s odkazom na chýbajúce pole.
- Zobrazovať pri Learning Agreemente predvolený výber predmetov – v praxi si študent predmety skladá sám, preto sa každý riadok vypĺňa samostatne a dá sa pridať aj vlastný predmet.

**Ktorý problém zostal nevyriešený:**
- Údaje sú len lokálne – po obnovení stránky sa stav prihlášky aj Learning Agreementu stratí a ponuka predmetov partnerskej školy je ukážková.
- Nesúlad v počte kreditov: FAQ TUKE uvádza minimum 16 kreditov za semester, postup FEI 15 – treba overiť u koordinátora.
- Hotový prototyp som zatiaľ netestovala s používateľmi, zmeny sú overené len mnou, automatickým auditom a testom klávesnicou.

**Čo by som testovala alebo zmenila v ďalšej iterácii:**
- Otestovať PP02 a PS3 s používateľmi – či rozumejú „Pokryté: X z 30 kreditov“ a výberu vlastného predmetu.
- Otestovať hotový prototyp na mobile (prihlásenie, spodná lišta s 5 položkami) a porovnať SUS s 1. testovaním (priemer 70,0).
- Ukladanie rozpracovanej prihlášky (napr. do prehliadača), aby sa po obnovení stránky nestratila.

---

## Deklarácia použitia generatívnej AI

> ✏️ *Návrh – skontroluj, či sedí, a uprav podľa seba.*

- **Použitie AI:** Áno
- **Nástroje:** Figma Make, Claude (Anthropic)
- **Účely:**
  - Figma Make – vygenerovanie východiskovej verzie React projektu z digitálneho prototypu v2 a podrobného zadania.
  - Claude – úpravy a rozširovanie kódu (prestavba na Konsta UI, nové obrazovky, Learning Agreement, PS3, responzivita, prístupnosť, PDF), kontrola v prehliadači, prepis textov FAQ a Postupu, návrh README, komponenty a upraviteľné obrazovky vo Figma Design a dokumentácia a snímky obrazovky vo FigJame.
- **Upravené alebo zamietnuté výstupy AI a prečo:**
  - Navrhnutý spodný „sticky“ panel s tlačidlom na detaile výzvy som zamietla, pretože prekrýval pätu stránky; tlačidlo je v karte s údajmi výzvy.
  - Roztiahnuté karty na detaile výzvy som vrátila na pôvodné veľkosti a namiesto opisu prihlasovania som nechala len údaje výzvy.
  - Pri Learning Agreemente AI označovala predmety s menej ECTS oranžovým textom „(o 2 menej)“ – zamietla som to; nechala som len súčet kreditov a červenú hlášku, ktorá sa ukáže až vtedy, keď sú vybrané všetky predmety a kreditov je málo.
  - AI pôvodne odstránila BIP výzvy úplne; neskôr som ich vrátila ako zatvorené, aby bol zoznam výziev pestrejší, ale prihláška ostala len na študijný pobyt.
  - Nočnú fotku v slideshow som nahradila vlastnou fotkou hôr a texty v ženskom rode („odoslala“, „nominovaná“) som zmenila na tvary pre oba rody.

---

## Nepovinné podklady

### Živá ukážka

<https://ux-mullerova-erasmus.netlify.app> – rovnaký prototyp nasadený na Netlify (bez inštalácie).

### Ukážky obrazoviek

Všetky snímky (počítač aj mobil) sú vo FigJame v sekcii „Nepovinné podklady – 3. odovzdávka“.

#### PP01 – Podanie prihlášky na študijný pobyt

| | |
|---|---|
| <img src="docs/obrazky/01-prihlasenie.jpg" alt="Prihlásenie" width="420"><br>**1. Prihlásenie** cez TUKE | <img src="docs/obrazky/02-prehlad.jpg" alt="Prehľad" width="420"><br>**2. Prehľad** – fázy mobility a kroky prihlášky |
| <img src="docs/obrazky/03-detail-vyzvy.jpg" alt="Detail výzvy" width="420"><br>**3. Detail výzvy** – údaje, krajiny, príprava dokumentov | <img src="docs/obrazky/04-vyber-skol.jpg" alt="Výber škôl" width="420"><br>**4. Výber škôl** – filter krajín, poradie podľa priority |
| <img src="docs/obrazky/05-udaje.jpg" alt="Údaje" width="420"><br>**5. Údaje** – jazyk a úroveň A1–C2 | <img src="docs/obrazky/07-zhrnutie.jpg" alt="Zhrnutie" width="420"><br>**6. Zhrnutie** a potvrdenie pravdivosti údajov |
| <img src="docs/obrazky/08-stav-prihlasky.jpg" alt="Stav prihlášky" width="420"><br>**7. Stav prihlášky** – časová os, PDF | <img src="docs/obrazky/16-destinacie.jpg" alt="Destinácie" width="420"><br>**Destinácie** – mapa 64 partnerských škôl FEI |

#### PS1 a PS2 – problémové a neštandardné stavy

| | |
|---|---|
| <img src="docs/obrazky/06-ps1-chyba-prilohy.jpg" alt="PS1 – neplatný súbor" width="420"><br>**PS1** – neplatný súbor v prílohách | <img src="docs/obrazky/09-ps2-ziadna-vyzva.jpg" alt="PS2 – žiadna otvorená výzva" width="420"><br>**PS2** – žiadna otvorená výzva |

#### PP02 a PS3 – Learning Agreement

| | |
|---|---|
| <img src="docs/obrazky/10-pp02-prehlad-nominacia.jpg" alt="Prehľad po nominácii" width="420"><br>**PP02** – Prehľad po nominácii | <img src="docs/obrazky/12-pp02-learning-agreement.jpg" alt="Learning Agreement" width="420"><br>**PP02** – výber náhrad, kontrola 30 kreditov |
| <img src="docs/obrazky/11-pp02-vyber-predmetu.jpg" alt="Výber predmetu" width="420"><br>**PP02** – okno s ponukou predmetov | <img src="docs/obrazky/13-pp02-odoslany.jpg" alt="Learning Agreement odoslaný" width="420"><br>**PP02** – stav schvaľovania |
| <img src="docs/obrazky/14-ps3-predmet-sa-neotvara.jpg" alt="PS3 – predmet sa neotvára" width="420"><br>**PS3** – predmet sa neotvára | <img src="docs/obrazky/15-ps3-zmena.jpg" alt="PS3 – zmena Learning Agreementu" width="420"><br>**PS3** – zmena Learning Agreementu |

#### Mobil (390 px)

<img src="docs/obrazky/17-mobil.jpg" alt="Prihlásenie, Prehľad, Prílohy s chybou, Learning Agreement a jeho zmena na mobile" width="860">

### Štruktúra projektu

```
src/
├── App.tsx              smerovanie (react-router) – všetky obrazovky
├── pages/               obrazovky: Prehľad, Výzvy, Detail výzvy, Prihláška, Výber škôl, Údaje,
│                        Prílohy, Zhrnutie, Stav prihlášky, Destinácie, FAQ, Postup, Learning Agreement…
├── components/          opakované časti: hlavička a päta (Layout), PageHero, tlačidlá, okno (Modal),
│                        ukazovateľ krokov, vlajky, InfoTip, slideshow, testovací režim…
├── data/                lokálne dáta: výzvy, partnerské školy FEI, jazyky, predmety Learning Agreementu
├── state/               stav aplikácie (React Context) a prepínač jazyka SK / EN
└── utils/               generovanie PDF prihlášky a Learning Agreementu (pdf-lib)
public/                  fotky, vlajky, písmo Inter, vzory dokumentov
docs/obrazky/            snímky obrazoviek pre README
```

### FigJam a Figma

- FigJam – hlavná sekcia 3. odovzdávky (odkazy, dizajnový jazyk, postup tvorby, scenáre, prehľad zmien, commity, responzivita a prístupnosť): <https://www.figma.com/board/NSo48NeOT5ftg3NORkrgup/UX3-M%C5%B1llerov%C3%A1-Lucia?node-id=2003-8481>
- FigJam – nepovinné podklady 3. odovzdávky (snímky všetkých obrazoviek pre počítač a mobil, dokumentácia komponentov, scenáre z Figma Design): <https://www.figma.com/board/NSo48NeOT5ftg3NORkrgup/UX3-M%C5%B1llerov%C3%A1-Lucia?node-id=2002-8481>
- Figma Design – stránka „Implementácia (React)“ (komponenty s variantmi, farby ako premenné, upraviteľné obrazovky PP01, PP02, PS1, PS2, PS3 a mobil 390 px): <https://www.figma.com/design/IVcd42Ijoz8IuddMPdcqvD/?node-id=4032-273>

### Prehľad zmien

Čísla `#` a `N` odkazujú na zistenia z testovania digitálneho prototypu (tabuľka „Zistenia a ich závažnosť“ vo FigJame).

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
|---|---|---|---|
| Vizuálny štýl nebol zjednotený s dizajnovým jazykom | Všetky obrazovky na komponentoch Konsta UI (téma iOS) podľa Apple HIG, hnedá farebná schéma | Zadanie 3. odovzdávky (dizajnový systém) | Overené v prehliadači |
| Chýbalo, aké konkrétne školy sú v ponuke (#24) | Mapa Európy a zoznam 64 skutočných partnerských škôl FEI v 20 krajinách; výber škôl s filtrom krajín a vlajkami | Testovanie digitálneho prototypu (#23, #24) | Overené v prehliadači |
| Nepreložené texty (A* #5) | Prepínač SK / EN, jazyk sa pamätá | Testovanie digitálneho prototypu | Overené v prehliadači |
| Časti prihlášky sa dali vypĺňať len v pevnom poradí | Časti v ľubovoľnom poradí, zvýraznený len odporúčaný ďalší krok | Heuristika kontrola a sloboda používateľa; testovanie (#9, #35) | Overené v prehliadači |
| Nie je jasné, čo bude v náhľade prílohy (A* #9) | Skutočný náhľad nahratého PDF / obrázka pred potvrdením a tlačidlo „Zobraziť“ | Testovanie digitálneho prototypu | Overené v prehliadači |
| Chyba sa ukazovala ďaleko od miesta, kde študent je (#11, #12) | Chyba pri tlačidle Hotovo / Odoslať s odkazom na chýbajúce pole; Hotovo neaktívne, kým nie je všetkých 5 dokumentov | Testovanie (#11, #12), vlastná kontrola PP01 | Overené v prehliadači |
| Študent nevedel, ako dokumenty pripraviť | Vzory a rady k dokumentom (Europass, ukážka motivačného listu, vzor študijného plánu, jazykové certifikáty) | Vlastná kontrola, materiály Erasmus+ TUKE | Overené v prehliadači |
| Odoslanú prihlášku nebolo možné stiahnuť | PDF prihlášky so všetkými prílohami (pdf-lib), PDF Learning Agreementu | Vlastná kontrola PP01 | Overené v prehliadači |
| Po nominácii chýbal ďalší krok (PP02) | Learning Agreement: výber náhrad, vlastný predmet (názov, kód, ECTS, sylabus), predmety uznané v minulosti navrchu, stav schvaľovania; „Môj LA“ v navigácii od nominácie | Figma prototyp v2 (K1.3, K13, K15), testovanie v2 (N1–N4) | Overené v prehliadači |
| Pri náhrade s menej ECTS nesedel súčet kreditov (N4) | „Pokryté“ sa počíta z ECTS náhrad; červená hláška až keď je všetko vybraté a kredity chýbajú; Odoslať neaktívne | Testovanie v2 (N4), vlastná kontrola | Overené v prehliadači |
| Predmet sa na partnerskej škole neotvorí (PS3) | Červená karta na Prehľade (N6), úprava Learning Agreementu počas mobility, stav zmeny (súhlas TUKE, potvrdenie školy) | Figma prototyp v2 (K1.4, K13.3, K15.1), testovanie v2 (N6, N7) | Overené v prehliadači |
| Študent nevie, na koho sa obrátiť pri probléme s predmetmi | Karta „Máš problém s výberom predmetov?“ s e-mailom koordinátora | Vlastná kontrola PP02 | Overené v prehliadači |
| Prehľad počas a po mobilite neukazoval správne texty | Karty a texty podľa fázy, hotové fázy s fajkou | Vlastná kontrola simulácie času | Overené v prehliadači |
| Texty boli len v ženskom rode | Tvary pre oba rody (odoslal/a, nominovaný/á) | Vlastná kontrola | Overené v prehliadači |
| Zoznam výziev bol jednotvárny | Zatvorené BIP výzvy s ikonou lietadla; prihláška len na študijný pobyt | Vlastné rozhodnutie (rozsah projektu) | Overené v prehliadači |
| Na mobile pretekal obsah, chýbal profil, prázdna plocha pri prihlásení | Rozloženie pre mobil a tablet, prihlásenie na dve polovice bez posúvania, profil v hlavičke, spodná lišta aj bez prihlásenia | Kontrola responzivity (390, 768, 1024 px) | Overené v prehliadači |
| Pomocný text pri telefónnom čísle prekrývala čiara poľa | Upravené odsadenie poľa | Vlastná kontrola | Overené v prehliadači |
| Políčka a prepínače neboli dostupné klávesnicou, nízky kontrast niektorých textov | Dosiahnuteľné tabulátorom s viditeľným fokusom, popisky, vyšší kontrast, okná sa zatvárajú Esc | Automatický audit (axe, WCAG 2 AA) a test PP01 / PS1 / PS2 len klávesnicou | Overené automaticky aj klávesnicou |

### Responzivita a prístupnosť

- Overené šírky: 390 px (mobil), 768 a 1024 px (tablet), 1280 a 1440 px (počítač) – bez pretekania obsahu; na mobile spodná lišta kariet, karty pod sebou, hlavné tlačidlá cez celú šírku.
- Automatický audit [axe-core](https://github.com/dequelabs/axe-core) (WCAG 2 AA) na 15 stránkach: 0 chýb.
- Scenáre PP01, PS1 a PS2 prejdené len klávesnicou: viditeľný fokus, okná sa zatvárajú klávesom Esc a fokus sa vracia späť.

### Testovanie hotového prototypu

Používateľské testovanie implementovaného prototypu zatiaľ nebolo vykonané (podľa zadania je dobrovoľné). Návrh úloh pre ďalšiu iteráciu je vo FigJame v hlavnej sekcii 3. odovzdávky.

### Zdroje

- Fotografie: vlastné fotografie autorky (bez metadát).
- Zoznam partnerských škôl FEI: [info.erasmus.tuke.sk](https://info.erasmus.tuke.sk/agreements/fei/student) (stav 4. 12. 2026).
- Mapa Európy: [Natural Earth](https://www.naturalearthdata.com) cez [world-atlas](https://github.com/topojson/world-atlas) (public domain).
- Vlajky: [flag-icons](https://github.com/lipis/flag-icons) (MIT).
- Písmo v PDF: [Inter](https://rsms.me/inter/) (SIL Open Font License).
- Generovanie PDF: [pdf-lib](https://pdf-lib.js.org) (MIT).
- Vzor predpokladaného študijného plánu a kritériá výberu: materiály Erasmus+ TUKE / FEI.
- Texty FAQ a Postupu: [erasmus.tuke.sk/faq](https://erasmus.tuke.sk/faq/) a postup FEI pre Erasmus+ študentov (prepísané vlastnými slovami).
- Ponuka predmetov partnerskej školy v Learning Agreemente je ukážková (vymyslená pre prototyp).
