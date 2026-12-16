(function nactiStyly() {
  if (!document.querySelector('link[href="style.css"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'style.css';
    document.head.appendChild(link);
  }
})();

async function vlozCast(elementId, soubor) {
  const cil = document.getElementById(elementId);
  if (!cil) return;

  try {
    const res = await fetch(soubor);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    cil.innerHTML = await res.text();
  } catch (err) {
    console.error(`Nepodařilo se načíst ${soubor}:`, err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  vlozCast('site-header', 'header.html');
  vlozCast('site-footer', 'footer.html');
});
