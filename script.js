// ============================================================== //
// Project Filter
const filtreButonlari = document.querySelectorAll('.filter-button');
const projeKartlari = document.querySelectorAll('.project-item');

filtreButonlari.forEach(function (buton) {
  buton.addEventListener('click', function () {
    const secilenKategori = buton.dataset.filter;

    // BU KOD: Tıklanan filtre butonunu aktif hale getirir.
    filtreButonlari.forEach(function (digerButon) {
      digerButon.classList.remove('active');
      digerButon.setAttribute('aria-pressed', 'false');
    });
    buton.classList.add('active');
    buton.setAttribute('aria-pressed', 'true');

    // BU KOD: data-category değeri seçilen kategoriye uymuyorsa kartı gizler.
    projeKartlari.forEach(function (kart) {
      const goster = secilenKategori === 'hepsi' || kart.dataset.category === secilenKategori;
      kart.hidden = !goster;
    });
  });
});

// ============================================================== //
// Footer YearId
const yilAlani = document.getElementById('year-date');
yilAlani.textContent = new Date().getFullYear();

// ============================================================== //
// Back-To-Top
const basaDonButonu = document.getElementById('basaDon');

// Back-To-Top butonu vw:140 olduğunda görünmesin
window.addEventListener(
  'scroll',
  function () {
    if (window.scrollY > 340) {
      basaDonButonu.classList.add('show');
    } else {
      basaDonButonu.classList.remove('show');
    }
  },
  { passive: true }
);

// Back-To-Top Animasyon
basaDonButonu.addEventListener('click', function () {
  const animasyon = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    ? 'auto'
    : 'smooth';
  window.scrollTo({ top: 0, behavior: animasyon });
});
