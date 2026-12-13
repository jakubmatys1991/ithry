async function vlozitCast(idElementu, soubor) {
  const cil = document.getElementById(idElementu);
  if (!cil) return;

  try {
    const odpoved = await fetch(soubor);
    if (!odpoved.ok) return;
    cil.innerHTML = await odpoved.text();

    if (idElementu === 'site-footer') {
      const rokEl = document.getElementById('rok-copyright');
      if (rokEl) {
        rokEl.textContent = new Date().getFullYear();
      }
    }
  } catch (err) {
    console.error(`Nepodařilo se načíst ${soubor}:`, err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  vlozitCast('site-header', 'header.html');
  vlozitCast('site-footer', 'footer.html');
});
