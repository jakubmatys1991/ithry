(function nactiStyly() {
  if (!document.querySelector('link[href="style.css"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'style.css';
    document.head.appendChild(link);
  }
})();

function normalizujKlic(hodnota) {
  return String(hodnota ?? '').trim().toLowerCase();
}

function velkePocatecni(hodnota) {
  const cisty = String(hodnota ?? '').trim();
  if (!cisty) return '';
  return cisty.charAt(0).toLocaleUpperCase('cs-CZ') + cisty.slice(1);
}

async function naplnMenuPredmetu() {
  const dropdown = document.getElementById('nav-predmety');
  const trigger = dropdown?.querySelector('.nav-dropdown-trigger');
  const menu = document.getElementById('menu-predmety');
  if (!dropdown || !trigger || !menu) return;

  trigger.addEventListener('click', (e) => {
    if (menu.children.length === 0) return;
    e.preventDefault();
    e.stopPropagation();
    const otevreno = menu.classList.toggle('otevreno');
    trigger.setAttribute('aria-expanded', String(otevreno));
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      menu.classList.remove('otevreno');
      trigger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      menu.classList.remove('otevreno');
      trigger.setAttribute('aria-expanded', 'false');
    }
  });

  try {
    const res = await fetch('hry.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) return;

    const unikatniMap = new Map();
    data.forEach((h) => {
      const klic = normalizujKlic(h?.predmet);
      if (klic && !unikatniMap.has(klic)) {
        unikatniMap.set(klic, velkePocatecni(h.predmet));
      }
    });

    const polozky = [
      { hodnota: 'Vše', popisek: 'Všechny předměty' },
      ...[...unikatniMap.values()].map((popisek) => ({ hodnota: popisek, popisek }))
    ];

    menu.innerHTML = '';
    polozky.forEach(({ hodnota, popisek }) => {
      const cilovaUrl = hodnota === 'Vše' ? '/' : `/?predmet=${encodeURIComponent(hodnota)}`;
      const odkaz = document.createElement('a');
      odkaz.href = cilovaUrl;
      odkaz.textContent = popisek;
      odkaz.setAttribute('role', 'menuitem');

      odkaz.addEventListener('click', (e) => {
        menu.classList.remove('otevreno');
        trigger.setAttribute('aria-expanded', 'false');

        if (typeof window.nastavFiltr === 'function') {
          e.preventDefault();
          window.nastavFiltr('predmet', hodnota);
          document.getElementById('seznam-her')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });

      menu.appendChild(odkaz);
    });
  } catch (err) {
    console.error('Nepodařilo se načíst předměty do menu:', err);
  }
}

async function vlozCast(elementId, soubor, poVlozeni) {
  const cil = document.getElementById(elementId);
  if (!cil) return;

  try {
    const res = await fetch(soubor);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    cil.innerHTML = await res.text();
    if (typeof poVlozeni === 'function') {
      poVlozeni();
    }
  } catch (err) {
    console.error(`Nepodařilo se načíst ${soubor}:`, err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  vlozCast('site-header', 'header.html', naplnMenuPredmetu);
  vlozCast('site-footer', 'footer.html');
});
