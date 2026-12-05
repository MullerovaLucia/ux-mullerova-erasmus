# Erasmus+ TUKE – portál pre študentov FEI

Interaktívny prototyp webového portálu, cez ktorý sa študent FEI TUKE prihlási na Erasmus+ študijný pobyt.
Vypracované v rámci predmetu UX (3. odovzdávka – funkčný prototyp v Reacte).

Autorka: Lucia Műllerová

Dizajnový jazyk: [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines), implementovaný knižnicou [Konsta UI](https://konstaui.com) (téma iOS).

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
  - *Simulovaný čas* – posunie stav mobility (výberové konanie, nominácia, …); pri neskoršom čase sa doplní ukážková odoslaná prihláška.
  - *Scenáre* – rýchly skok na PP01, PS1 a PS2.
- Dáta sú lokálne (bez backendu), po obnovení stránky sa stav vynuluje.

### Scenáre

| ID | Scenár | Ako ho vyskúšať |
|---|---|---|
| PP01 | Podanie prihlášky na študijný pobyt | Prihlásenie → Prehľad → Výzvy → Erasmus+ študijný pobyt 2027/28 → Začať prihlášku → Výber škôl, Údaje, Prílohy (v ľubovoľnom poradí) → Skontrolovať a odoslať → Stav prihlášky (aj stiahnutie PDF) |
| PS1 | Neplatný súbor v prílohách | V Prílohách nahraj súbor v inom formáte (napr. `.txt`, `.docx`) alebo väčší ako 5 MB → chybová hláška pri dokumente a možnosť nahrať iný súbor |
| PS2 | Žiadna otvorená výzva | Testovací režim → „PS2 – Žiadna otvorená výzva“ → Upozorniť ma na novú výzvu / Zobraziť zatvorené |

---

## Videoprezentácia

🎬 Video (max. 3 min, YouTube – neverejné): **DOPLNIŤ ODKAZ**

Obsah: hlavný scenár PP01, problémový scenár PS1 / PS2, responzivita (počítač, tablet, mobil).

---

## Reflexia

> *Doplniť vlastnými slovami.*

**Výsledok a najdôležitejšie zmeny oproti digitálnemu prototypu:**
<!-- napr. Konsta UI / Apple HIG namiesto Simple Design System, hnedá farebná schéma, mapa destinácií so skutočnými školami FEI, SK/EN, časti prihlášky v ľubovoľnom poradí, náhľad súborov, PDF prihlášky -->

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne:**
<!-- … -->

**Ktorý problém zostal nevyriešený:**
<!-- … -->

**Čo by som testovala alebo zmenila v ďalšej iterácii:**
<!-- … -->

---

## Deklarácia použitia generatívnej AI

> *Doplniť podľa [pravidiel predmetu](https://kurzy.kpi.fei.tuke.sk/ux/ai.html).*

- **Použitie AI:** áno / nie
- **Nástroje:** <!-- napr. Figma Make, Claude, … -->
- **Účely:** <!-- napr. vygenerovanie základu projektu, úpravy kódu, … -->
- **Upravený alebo zamietnutý výstup AI a prečo:** <!-- aspoň jeden konkrétny príklad -->

---

## Nepovinné podklady

### Živá ukážka

<https://ux-mullerova-erasmus.netlify.app> – rovnaký prototyp nasadený na Netlify (bez inštalácie).

### Prehľad zmien

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
|---|---|---|---|
| Vizuálny štýl nebol zjednotený s dizajnovým jazykom | Všetky obrazovky prerobené na komponenty Konsta UI (téma iOS) podľa Apple HIG | Zadanie 3. odovzdávky (dizajnový jazyk) | Overené v prehliadači |
| Destinácie boli len zoznam s ukážkovými školami | Mapa Európy + zoznam 64 skutočných partnerských škôl FEI v 20 krajinách | Testovanie digitálneho prototypu | Overené v prehliadači |
| Portál bol len po slovensky | Prepínač SK / EN, jazyk sa pamätá | Testovanie digitálneho prototypu | Overené v prehliadači |
| Časti prihlášky sa dali vypĺňať len v pevnom poradí | Časti v ľubovoľnom poradí, výrazné tlačidlo len pri odporúčanom ďalšom kroku | Heuristika „kontrola a sloboda používateľa“ | Overené v prehliadači |
| Študent nevidel, aký súbor nahráva | Náhľad súboru (PDF / obrázok) pred potvrdením a tlačidlo „Zobraziť“ | Vlastná kontrola scenára PP01 | Overené v prehliadači |
| Chybové hlášky sa zobrazovali hore na stránke | Chyby pri tlačidle, kde študent práve je, s odkazom na chýbajúce pole | Vlastná kontrola scenára PP01 | Overené v prehliadači |
| Študent nevedel, ako dokumenty pripraviť | Vzory a rady k dokumentom (Europass, vzor študijného plánu, certifikáty) | Vlastná kontrola, materiály TUKE | Overené v prehliadači |
| Odoslanú prihlášku nebolo možné stiahnuť | PDF prihlášky spolu so všetkými prílohami (pdf-lib) | Vlastná kontrola scenára PP01 | Overené v prehliadači |
| Na mobile pretekal obsah do strany, chýbala navigácia bez prihlásenia | Úpravy rozloženia pre mobil a tablet, spodná lišta aj bez prihlásenia | Kontrola responzivity (390 px, 768 px, 1024 px) | Overené v prehliadači |
| Zaškrtávacie políčka a prepínače neboli dostupné klávesnicou, nízky kontrast niektorých textov | Políčka dosiahnuteľné tabulátorom s viditeľným fokusom, popisky, vyšší kontrast | Automatický audit (axe, WCAG 2 AA) a test PP01 / PS1 / PS2 len klávesnicou | Overené automaticky aj klávesnicou |

### FigJam a Figma

- FigJam: **DOPLNIŤ ODKAZ**
- Figma Design: **DOPLNIŤ ODKAZ**

### Zdroje

- Fotografie: vlastné fotografie autorky (bez metadát).
- Zoznam partnerských škôl FEI: [info.erasmus.tuke.sk](https://info.erasmus.tuke.sk/agreements/fei/student) (stav 4. 12. 2026).
- Mapa Európy: [Natural Earth](https://www.naturalearthdata.com) cez [world-atlas](https://github.com/topojson/world-atlas) (public domain).
- Vlajky: [flag-icons](https://github.com/lipis/flag-icons) (MIT).
- Písmo v PDF: [Inter](https://rsms.me/inter/) (SIL Open Font License).
- Generovanie PDF: [pdf-lib](https://pdf-lib.js.org) (MIT).
- Vzor predpokladaného študijného plánu a kritériá výberu: materiály Erasmus+ TUKE / FEI.
- Texty FAQ a Postupu: [erasmus.tuke.sk/faq](https://erasmus.tuke.sk/faq/) a postup FEI pre Erasmus+ študentov (prepísané vlastnými slovami).
