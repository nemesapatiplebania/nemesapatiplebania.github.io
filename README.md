# A Nemesapáti Szent Miklós Plébánia honlapja

Az oldal itt látható: https://nemesapatiplebania.github.io

Minden szöveg ebben a tárolóban van. Ha itt átírsz valamit, és a zöld **Commit changes** gombbal elmented, néhány perc múlva az oldalon is megjelenik. Ehhez be kell jelentkezni a GitHubra.

## Új hír

1. Kattints ide: **[új hír írása](https://github.com/nemesapatiplebania/nemesapatiplebania.github.io/new/main?filename=_posts/2027-01-17-a-hir-cime.md&value=---%0Atitle%3A%20%3E-%0A%20%20A%20h%C3%ADr%20c%C3%ADme%0Akivonat%3A%20%3E-%0A%20%20Egy-k%C3%A9t%20mondat.%20Ez%20l%C3%A1tszik%20a%20h%C3%ADrek%20list%C3%A1j%C3%A1ban.%0Akep%3A%0Akep_leiras%3A%0Akep_forras%3A%0A---%0A%0AIde%20%C3%ADrd%20a%20h%C3%ADr%20sz%C3%B6veg%C3%A9t.%0A%0AA%20bekezd%C3%A9sek%20k%C3%B6z%C3%B6tt%20hagyj%20ki%20egy%20%C3%BCres%20sort.%0A)**
2. Fent írd át a fájl nevét. Elöl a dátum áll, utána a cím kisbetűvel, ékezet és szóköz nélkül, például `2027-01-17-farsang-a-kozossegi-hazban.md`. A dátum lesz a hír dátuma.
3. Írd át a címet, a kivonatot és a szöveget. A cím és a kivonat sora elején a két szóköz maradjon meg.
4. Nyomd meg a **Commit changes** gombot.

A hír magától megjelenik a kezdőlapon és a Hírek oldalon. Ha a link nem működik: `_posts` mappa, **Add file**, **Create new file**, és egy régebbi hír szövegéből indulj ki.

### Kép a hírhez

1. A `kepek` mappában **Add file**, **Upload files**. A fájl nevében se legyen ékezet vagy szóköz. A telefonnal készült képet előbb kicsinyítsd le, 1600 képpont szélesség bőven elég.
2. A hír fejlécébe írd be a nevét, és azt is, ki készítette:

```
kep: farsang-2027.jpg
kep_leiras: Jelmezes gyerekek a közösségi házban
kep_forras: Kiss Anna felvétele
```

Ha felismerhető emberek vannak a képen, előbb kérj tőlük engedélyt, gyerekeknél a szülőktől. Az internetről csak olyan képet tegyél fel, amelyiknek a szerzője ezt megengedi.

## Heti hirdetések

Kattints ide: **[új hirdetés írása](https://github.com/nemesapatiplebania/nemesapatiplebania.github.io/new/main?filename=_posts/2027-01-17-hirdetesek.md&value=---%0Afajta%3A%20hirdetes%0Atitle%3A%20%3E-%0A%20%20Hirdet%C3%A9sek%2C%20janu%C3%A1r%2017%E2%80%9323.%0A---%0A%0A-%20H%C3%A9tf%C5%91n%2017%3A00-kor%20r%C3%B3zsaf%C3%BCz%C3%A9r%20a%20templomban.%0A-%20Szombaton%209%3A00-t%C3%B3l%20takar%C3%ADtjuk%20a%20templomot%2C%20minden%20seg%C3%ADt%C5%91%20kezet%20v%C3%A1runk.%0A)**

Ugyanúgy működik, mint a hír, csak a fejlécében ott van a `fajta: hirdetes` sor. A legfrissebb hirdetés a kezdőlapra kerül. A Hirdetések menüpont az első hirdetéssel együtt jelenik meg.

## Új esemény a naptárba

1. Nyisd meg: **[ünnepek és események](https://github.com/nemesapatiplebania/nemesapatiplebania.github.io/edit/main/_data/unnepek.yml)**.
2. A „Saját ünnepeink” sor alá írd be az eseményt így, a sorok eleji szóközökkel együtt:

```
- nev: Az esemény neve
  hol: Nemesapáti
  datum: 2026-12-31
  ido: "17:00"
```

3. Nyomd meg a **Commit changes** gombot.

Az esemény bekerül az Ünnepeink oldal naptárába. Ha a kezdőlapon is látni szeretnéd, írj alá még egy sort: `fo: true`.

A búcsúkat, a szentségimádási napokat és a nagy ünnepeket nem kell évente felvenni, minden évben maguktól a helyükre kerülnek. Ha valamelyik egy évben más napra esik, írd alá például azt, hogy `kiveve: [2028]`, és arra az évre vedd fel külön is, pontos dátummal.

### A következő év naptára

Az oldal csak addig az évig mutatja a dátumokat, amelyik a `_config.yml` fájlban a `naptar_vege` után áll. A következő év ünnepei így csak akkor jelennek meg, amikor a plébánia jóváhagyta őket, és átírod ezt az évszámot.

## Mit hol lehet átírni?

| Mit? | Hol? |
| --- | --- |
| Miserend | `_data/miserend.yml` |
| Telefonszám, e-mail, fogadóóra, plébános | `_config.yml` |
| Naptár, ünnepek, szokások | `_data/unnepek.yml` |
| A templom története | `templomunk.md` |
| Fíliák | `filiak.md` |
| Ügyintézés | `ugyintezes.md` |
| Képaláírások és a képek forrása | `_data/kepek.yml` |
| A Galéria sorrendje | `_data/galeria.yml` |

Nyisd meg a fájlt, kattints a ceruzára, írd át, amit kell, és mentsd el.

## Amire érdemes figyelni

- Ne kezdj bekezdést évszámmal („2027. január 17-én…”), mert a rendszer sorszámozott listának nézi. Kezdd inkább úgy, hogy „Január 17-én…”.
- A `.yml` fájlokban a sorok elején lévő szóközök számítanak, azokat hagyd meg.
- Ha egy mentés hibás, az oldal előző változata marad kint. Az **Actions** fülön piros jel mutatja, hogy baj van. Ilyenkor nézd meg, mit írtál át utoljára.

## Amikor a plébánia mindent jóváhagyott

A `_config.yml` fájlban a `tervezet: true` sort írd át erre: `tervezet: false`. Ezzel eltűnik a sárga „Tervezet” sáv, és a keresők is megtalálják az oldalt.

## A képek jogai

A képek készítője, forrása és licence a `_data/kepek.yml` fájlban és minden kép alatt olvasható. A CC BY-NC-SA 4.0 jelű képeket csak a szerző megnevezésével, nem üzleti célra és ugyanilyen feltételekkel lehet továbbadni.
