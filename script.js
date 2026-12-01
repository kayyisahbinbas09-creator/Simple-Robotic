const loadingScreen = document.getElementById('loadingScreen');
// Loading screen: sembunyikan setelah halaman siap, dan paling lama 2,5 detik.
function hideLoading() {
  if (!loadingScreen || loadingScreen.classList.contains('is-hidden')) return;
  loadingScreen.classList.add('is-hidden');
  document.body.classList.add('is-ready');
}
window.addEventListener('load', () => window.setTimeout(hideLoading, 700));
window.setTimeout(hideLoading, 2500);

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const searchableItems = [
  {title:'Robot Dasar', category:'Tutorial Proyek', target:'#tutorial-robot-dasar', keywords:'komponen dasar micro:bit motor baterai'},
  {title:'Robot Bluetooth', category:'Tutorial Proyek', target:'#tutorial-bluetooth', keywords:'bluetooth controller d-pad micro:bit uart'},
  {title:'Hand Gesture AI', category:'Tutorial Proyek', target:'#tutorial-hand-gesture', keywords:'gerakan tangan kamera teachable machine ai'},
  {title:'Line Follower', category:'Tutorial Proyek', target:'#tutorial-line-follower', keywords:'sensor ir jalur garis track'},
  {title:'Robot Transporter', category:'Tutorial Proyek', target:'#tutorial-transporter', keywords:'gripper penjepit servo firebase'},
  {title:'Smart Parking AI', category:'Tutorial Proyek', target:'#tutorial-smart-parking', keywords:'parkir esp32 firebase gerbang slot servo arduino'},
  {title:'How to Prompt AI', category:'Panduan Belajar', target:'#guide-prompt'},
  {title:'Getting Started with Teachable Machine', category:'Panduan Belajar', target:'#guide-teachable', keywords:'teachable machine ai model image audio pose gambar suara'},
  {title:'How to Upload Your Website to GitHub', category:'Panduan Belajar', target:'#guide-github', keywords:'github repository repo upload commit tutorial'},
  {title:'How to Deploy Your Website with Vercel', category:'Panduan Belajar', target:'#guide-vercel', keywords:'vercel deploy deployment publish online hosting'}
];
const searchInput = document.getElementById('siteSearch');
const searchResults = document.getElementById('searchResults');
searchInput?.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  searchResults.innerHTML = '';
  if (!query) { searchResults.hidden = true; return; }
  const matches = searchableItems.filter(item => (item.title+' '+(item.keywords||'')).toLowerCase().includes(query));
  if (!matches.length) {
    const empty = document.createElement('p');
    empty.className = 'small-note';
    empty.textContent = 'Materi tidak ditemukan.';
    searchResults.appendChild(empty);
  } else {
    matches.forEach(item => {
      const link = document.createElement('a');
      link.href = item.target;
      link.innerHTML = `${item.title}<small>${item.category}</small>`;
      link.addEventListener('click', () => { searchResults.hidden = true; searchInput.value = ''; });
      searchResults.appendChild(link);
    });
  }
  searchResults.hidden = false;
});
document.addEventListener('click', event => {
  if (!event.target.closest('.search-wrap')) searchResults.hidden = true;
});

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop?.classList.toggle('visible', window.scrollY > 450);
}, {passive:true});
backToTop?.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// Tombol Salin Kode: aktif otomatis jika blok kode tidak lagi bertanda "is-placeholder".
document.querySelectorAll('.copy-btn').forEach(btn => {
  const code = document.getElementById(btn.dataset.copyTarget);
  if (!code || code.classList.contains('is-placeholder')) {
    btn.disabled = true;
    btn.title = 'Kode asli belum tersedia';
    return;
  }
  btn.disabled = false;
  btn.addEventListener('click', async () => {
    const text = code.textContent;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (err) {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(area);
      area.select();
      try { ok = document.execCommand('copy'); } catch (err2) { ok = false; }
      area.remove();
    }
    const label = btn.dataset.label || btn.textContent;
    btn.dataset.label = label;
    btn.textContent = ok ? 'Tersalin!' : 'Gagal menyalin';
    window.setTimeout(() => { btn.textContent = label; }, 1800);
  });
});

// Cadangan lokasi gambar: jika sebuah gambar tidak ditemukan di folder assets/,
// coba cari file dengan nama yang sama di folder yang sama dengan index.html.
// Jadi website tetap berjalan, baik file gambar ditaruh di assets/ maupun sejajar dengan index.html.
(function () {
  function tryRoot(img) {
    if (img.dataset.rootTried) return;
    img.dataset.rootTried = '1';
    const name = (img.getAttribute('src') || '').split('/').pop();
    if (name) img.src = name;
  }
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => tryRoot(img));
    if (img.complete && img.naturalWidth === 0) tryRoot(img);
  });
  const icon = document.querySelector('link[rel="icon"]');
  if (icon) {
    const probe = new Image();
    probe.onerror = () => { icon.href = 'kiyyo-icon.png'; };
    probe.src = icon.getAttribute('href');
  }
})();
