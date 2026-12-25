// Mobilmenü
const gomb = document.querySelector('.menugomb'), menu = document.getElementById('menu');
gomb.addEventListener('click', () => {
  const nyitva = gomb.getAttribute('aria-expanded') !== 'true';
  gomb.setAttribute('aria-expanded', nyitva);
  menu.classList.toggle('nyitva', nyitva);
});

// Képnézegető a Galéria oldalon. JavaScript nélkül a képre kattintva a nagy kép nyílik meg.
const kepek = [...document.querySelectorAll('.album .nagyit')];
if (kepek.length && window.HTMLDialogElement) {
  const ablak = document.createElement('dialog');
  ablak.className = 'nezo';
  ablak.setAttribute('aria-label', 'Képnézegető');
  ablak.innerHTML = '<img alt=""><p></p><div><button type="button" data-lep="-1">Előző</button><button type="button" data-lep="1">Következő</button><button type="button" data-lep="0">Bezárás</button></div>';
  document.body.append(ablak);
  let most = 0;
  const mutat = i => {
    most = (i + kepek.length) % kepek.length;
    const a = kepek[most], nagy = ablak.querySelector('img');
    nagy.src = a.href;
    nagy.alt = a.querySelector('img').alt;
    ablak.querySelector('p').innerHTML = a.closest('figure').querySelector('figcaption').innerHTML;
  };
  kepek.forEach((a, i) => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    mutat(i);
    ablak.showModal();
  }));
  ablak.addEventListener('click', e => {
    if (e.target === ablak) return ablak.close();
    const lep = e.target.dataset.lep;
    if (lep === '0') ablak.close();
    else if (lep) mutat(most + Number(lep));
  });
  ablak.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') mutat(most - 1);
    if (e.key === 'ArrowRight') mutat(most + 1);
  });
}
