---
---
// Naptár és ünneplisták. Az ünnepeket a _data/unnepek.yml fájlban lehet átírni,
// az évszámot és a hét napját ez a fájl számolja ki.
const UNNEPEK = {{ site.data.unnepek | jsonify }};
// Az utolsó év, amelyik látszhat (_config.yml, naptar_vege). A későbbi dátumok sehol nem jelennek meg.
const VEGE = {{ site.naptar_vege }};
const HONAPOK = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
const HETNAPOK = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'];

// Minden dátum UTC szerinti éjfél, így az óraátállítás egy napot sem csúsztat el.
const nap = (ev, ho, n) => new Date(Date.UTC(ev, ho, n));
const arrebb = (d, n) => nap(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + n);
const iso = d => d.toISOString().slice(0, 10);
const most = new Date();
const MA = nap(most.getFullYear(), most.getMonth(), most.getDate());
const IDEN = MA.getUTCFullYear();

// Húsvétvasárnap (Meeus–Jones–Butcher-képlet)
function husvet(ev) {
  const e = Math.floor, a = ev % 19, b = e(ev / 100), c = ev % 100;
  const h = (19 * a + b - e(b / 4) - e((b - e((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * e(c / 4) - h - c % 4) % 7;
  const n = h + l - 7 * e((a + 11 * h + 22 * l) / 451) + 114;
  return nap(ev, e(n / 31) - 1, n % 31 + 1);
}

// Melyik napra esik az ünnep az adott évben? Ha abban az évben nincs, akkor null.
function napja(u, ev) {
  const szamok = String(u.datum || u.minden_ev || u.vasarnap || u.eddig).match(/\d+/g) || [];
  if (u.datum) return Number(szamok[0]) === ev ? nap(ev, szamok[1] - 1, szamok[2]) : null;
  if ([].concat(u.kiveve || []).includes(ev)) return null;
  if (u.husvet !== undefined) return arrebb(husvet(ev), u.husvet);
  if (szamok.length < 2) return null;
  const d = nap(ev, szamok[0] - 1, szamok[1]);
  return u.vasarnap ? arrebb(d, (7 - d.getUTCDay()) % 7) : d;
}

const evben = ev => UNNEPEK.map(u => ({ u, d: napja(u, ev) })).filter(x => x.d).sort((x, y) => x.d - y.d);
const kovetkezok = [IDEN, IDEN + 1, IDEN + 2].filter(ev => ev <= VEGE).flatMap(evben).filter(x => x.d >= MA);

const honapnap = ({ u, d }) => u.eddig ? u.mikor : `${HONAPOK[d.getUTCMonth()]}\u00a0${d.getUTCDate()}., ${HETNAPOK[d.getUTCDay()]}${u.ido ? `, ${u.ido}` : ''}`;
const evvel = x => `${x.d.getUTCFullYear()}. ${honapnap(x)}`;

const elem = (nev, osztaly, ...benne) => {
  const e = document.createElement(nev);
  if (osztaly) e.className = osztaly;
  e.append(...benne);
  return e;
};
const tetel = (x, mikor) => {
  const ido = elem('time', '', mikor);
  ido.dateTime = iso(x.d).slice(0, x.u.eddig ? 7 : 10);
  const sor = elem('li', x.u.hol && 'sajat', ido, elem('span', '', x.u.nev));
  if (x.u.hol) sor.append(elem('small', '', x.u.hol));
  return sor;
};

// Rövid listák. A <ul data-unnepek="fo" data-db="5"> a következő öt olyan ünnep, amelyiknél ott a "fo: true".
document.querySelectorAll('[data-unnepek]').forEach(lista => {
  const jonnek = kovetkezok.filter(x => x.u[lista.dataset.unnepek] && !x.u.eddig);
  lista.append(...jonnek.slice(0, lista.dataset.db).map(x => tetel(x, evvel(x))));
  if (!jonnek.length) (lista.closest('.doboz') || lista).hidden = true;
});

// Az Ünnepeink oldal leírásai: a következő dátumot írja melléjük, és időrendbe teszi őket.
// Ha már nincs hátra ilyen nap, az idei marad ott. Az elmúlt egyszeri esemény kikerül.
[...document.querySelectorAll('.evkor [data-i]')].map(sor => {
  const u = UNNEPEK[sor.dataset.i], jon = kovetkezok.find(x => x.u === u);
  return { sor, jon, x: jon || { u, d: u.datum ? null : napja(u, Math.min(IDEN, VEGE)) } };
}).sort((a, b) => a.x.d - b.x.d).forEach(({ sor, jon, x }) => {
  if (!x.d) return sor.remove();
  sor.querySelector('dt').textContent = !jon && x.u.eddig ? x.u.mikor : evvel(x);
  sor.parentNode.append(sor);
});

// Hónapnézet, idén januártól az utolsó közzétett év decemberéig
const naptar = document.querySelector('.naptar');
if (naptar && VEGE >= IDEN) {
  let elso = nap(IDEN, MA.getUTCMonth(), 1);
  const cim = elem('h2'), hetek = elem('tbody'), lista = elem('ul', 'unneplista');
  cim.setAttribute('aria-live', 'polite');

  const rajzol = () => {
    const ev = elso.getUTCFullYear(), ho = elso.getUTCMonth(), vege = nap(ev, ho + 1, 1);
    const unnepek = evben(ev).filter(x => x.d.getUTCMonth() === ho);
    cim.textContent = `${ev}. ${HONAPOK[ho]}`;
    elozo.disabled = elso <= nap(IDEN, 0, 1);
    kovetkezo.disabled = elso >= nap(VEGE, 11, 1);
    lista.replaceChildren(...unnepek.map(x => tetel(x, honapnap(x))));
    if (!unnepek.length) lista.append(elem('li', '', 'Ebben a hónapban nincs külön ünnep.'));
    hetek.replaceChildren();
    // A hét hétfővel kezdődik.
    for (let d = arrebb(elso, -(elso.getUTCDay() + 6) % 7); d < vege;) {
      const het = hetek.insertRow();
      for (let i = 0; i < 7; i++, d = arrebb(d, 1)) {
        const cella = het.insertCell(), kulcs = iso(d);
        if (d < elso || d >= vege) continue;
        const itt = unnepek.filter(x => !x.u.eddig && iso(x.d) === kulcs);
        const szam = elem(itt.length ? 'button' : 'span', itt.some(x => x.u.hol) ? 'sajat' : itt.length && 'egyhazi', String(d.getUTCDate()));
        if (itt.length) {
          szam.type = 'button';
          szam.setAttribute('aria-label', `${honapnap(itt[0])}: ${itt.map(x => x.u.nev).join(', ')}`);
          szam.addEventListener('click', () => lista.querySelectorAll('time').forEach(t => t.parentNode.classList.toggle('jelolt', t.dateTime === kulcs)));
        }
        if (kulcs === iso(MA)) cella.setAttribute('aria-current', 'date');
        cella.append(szam);
      }
    }
  };
  const lapoz = (felirat, jel, honap) => {
    const gomb = elem('button', '', jel);
    gomb.type = 'button';
    gomb.setAttribute('aria-label', felirat);
    gomb.addEventListener('click', () => { elso = nap(elso.getUTCFullYear(), elso.getUTCMonth() + honap, 1); rajzol(); });
    return gomb;
  };
  const elozo = lapoz('Előző hónap', '‹', -1), kovetkezo = lapoz('Következő hónap', '›', 1);
  const napnevek = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'].map((rovid, i) => {
    const th = elem('th', '', rovid);
    th.scope = 'col';
    th.setAttribute('aria-label', HETNAPOK[(i + 1) % 7]);
    return th;
  });
  naptar.append(
    elem('div', 'naptarfej', elozo, cim, kovetkezo),
    elem('div', 'naptartest', elem('table', '', elem('thead', '', elem('tr', '', ...napnevek)), hetek), lista),
    elem('p', 'jelek', elem('span', '', elem('i', 'sajat'), 'plébániánk ünnepe'), ' ', elem('span', '', elem('i', 'egyhazi'), 'egyházi ünnep'))
  );
  rajzol();
}
