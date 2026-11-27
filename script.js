// ==================== DATA JURNAL TENTANG SAYA ====================
const journalPages = [
  {
    left: `
      <div>
        <span class="font-hand text-2xl text-[#6B424E]">Profil &amp; Latar Belakang</span>
        <h3 class="font-editorial text-3xl sm:text-4xl text-[#232323] mt-1">Nurul Zaahiyatul Khairi</h3>
        <p class="mt-4 text-sm leading-relaxed text-[#232323]/85">
          Mahasiswa <strong>Sistem Informasi</strong> yang berdomisili di <strong>Pontianak</strong> dan alumni <strong>SMAN 7 Pontianak</strong>. Tertarik pada titik temu antara struktur proses bisnis, perancangan antarmuka <strong>UI/UX</strong>, pengembangan web, serta analisis data.
        </p>
        <p class="mt-3 text-sm leading-relaxed text-[#232323]/85">
          Terbiasa mengurai alur kerja dan logika pemrograman secara sistematis langkah demi langkah, serta memetakan konsep teoretis ke dalam studi kasus dan simulasi sistem yang aplikatif.
        </p>
      </div>
      <div class="mt-6 pt-4 border-t border-[#232323]/10">
        <p class="font-mono text-[11px] uppercase tracking-wider text-[#6B424E] mb-2">Keahlian Yang Sedang Didalami</p>
        <div class="flex flex-wrap gap-2">
          <span class="px-3 py-1 rounded-full bg-[#EED4DF] text-[#232323] text-xs font-mono">Python &amp; Logika</span>
          <span class="px-3 py-1 rounded-full bg-[#EED4DF] text-[#232323] text-xs font-mono">HTML / CSS / JS</span>
          <span class="px-3 py-1 rounded-full bg-[#EED4DF] text-[#232323] text-xs font-mono">Git &amp; GitHub</span>
          <span class="px-3 py-1 rounded-full bg-[#EED4DF] text-[#232323] text-xs font-mono">UI/UX &amp; Sistem</span>
        </div>
      </div>
    `,
    right: `
      <div>
        <div class="flex items-center justify-between">
          <span class="font-hand text-2xl text-[#6B424E]">Hobi &amp; Ruang Tenang</span>
          <span class="font-mono text-[11px] text-[#232323]/60">Pontianak · 2026</span>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-3">
          <div class="bg-white p-2 pb-3 rounded-lg shadow-md -rotate-1 border border-[#232323]/10">
            <img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80" alt="Paint by number dan ilustrasi terstruktur" class="w-full h-28 object-cover rounded" />
            <p class="font-hand text-lg text-center text-[#232323] mt-1.5">Paint-by-Number &amp; Sketsa</p>
          </div>
          <div class="bg-white p-2 pb-3 rounded-lg shadow-md rotate-1 border border-[#232323]/10">
            <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80" alt="Memasak dan membuat kue" class="w-full h-28 object-cover rounded" />
            <p class="font-hand text-lg text-center text-[#232323] mt-1.5">Memasak &amp; Baking Kue</p>
          </div>
        </div>
        <p class="mt-4 text-xs sm:text-sm leading-relaxed text-[#232323]/80">
          Di luar waktu kuliah dan ngoding, senang mengisi waktu luang dengan <em>paint-by-number</em>, gambar berpola terstruktur, serta sesekali memasak dan membuat kue.
        </p>
      </div>
      <div class="mt-5">
        <p class="font-mono text-[11px] text-[#232323]/65 mb-2">Palet Warna Arsip:</p>
        <div class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-full bg-[#EED4DF] border border-[#232323]/20" title="#EED4DF"></span>
          <span class="w-6 h-6 rounded-full bg-[#A68C93] border border-[#232323]/20" title="#A68C93"></span>
          <span class="w-6 h-6 rounded-full bg-[#6B424E] border border-[#232323]/20" title="#6B424E"></span>
          <span class="w-6 h-6 rounded-full bg-[#232323] border border-[#232323]/20" title="#232323"></span>
          <span class="w-6 h-6 rounded-full bg-[#EFECE6] border border-[#232323]/20" title="#EFECE6"></span>
        </div>
      </div>
    `
  },
  {
    left: `
      <div>
        <span class="font-hand text-2xl text-[#6B424E]">Cara Berpikir &amp; Kerja</span>
        <h3 class="font-editorial text-3xl text-[#232323] mt-1">Struktur &amp; Prinsip</h3>
        <ul class="mt-4 space-y-3 text-sm text-[#232323]/85">
          <li class="p-3 rounded-xl bg-white/70 border border-[#232323]/10">
            <strong class="font-mono text-xs text-[#6B424E] block">01 · DEKOMPOSISI SISTEM</strong>
            Memecah alur operasional dan logika program menjadi tahapan yang runtut dan mudah ditelusuri.
          </li>
          <li class="p-3 rounded-xl bg-white/70 border border-[#232323]/10">
            <strong class="font-mono text-xs text-[#6B424E] block">02 · TABEL &amp; ALUR DATA</strong>
            Menyusun perbandingan, alur proses, serta dokumentasi secara rapi dan terstruktur.
          </li>
        </ul>
      </div>
      <p class="font-mono text-xs text-[#6B424E] mt-6">Halaman 02 · Catatan Metodologi</p>
    `,
    right: `
      <div>
        <span class="font-hand text-2xl text-[#6B424E]">Arah Pengembangan</span>
        <h3 class="font-editorial text-3xl text-[#232323] mt-1">Eksplorasi Berkelanjutan</h3>
        <p class="mt-4 text-sm leading-relaxed text-[#232323]/85">
          Mengembangkan portofolio web interaktif, mendalami analisis proses bisnis lintas divisi, serta merancang konsep platform digital berbasis kebutuhan pengguna.
        </p>
        <div class="mt-5 p-4 rounded-2xl bg-[#EED4DF]/60 border border-[#6B424E]/20">
          <p class="font-hand text-xl text-[#6B424E]">“Belajar paling efektif saat teori langsung diuji pada kasus nyata.”</p>
        </div>
      </div>
      <div class="mt-6 flex justify-end">
        <a href="#materials" class="px-4 py-2 rounded-full bg-[#6B424E] text-[#EFECE6] text-xs font-mono hover:bg-[#232323] transition">Ke Pusat Materi →</a>
      </div>
    `
  }
];

let currentJournalIndex = 0;

function renderJournal() {
  const page = journalPages[currentJournalIndex];
  document.getElementById('journalLeftPage').innerHTML = page.left;
  document.getElementById('journalRightPage').innerHTML = page.right;
  document.getElementById('journalPageIndicator').textContent = `Halaman 0${currentJournalIndex + 1} / 02`;
}

document.getElementById('prevJournalPage').addEventListener('click', () => {
  currentJournalIndex = (currentJournalIndex - 1 + journalPages.length) % journalPages.length;
  renderJournal();
});
document.getElementById('nextJournalPage').addEventListener('click', () => {
  currentJournalIndex = (currentJournalIndex + 1) % journalPages.length;
  renderJournal();
});
renderJournal();

// ==================== DATA PENGALAMAN & RIWAYAT ====================
const folderData = {
  education: {
    accentBg: '#EFECE6',
    badge: 'RIWAYAT PENDIDIKAN',
    items: [
      { period: '2026 – Sekarang', title: 'S1 Sistem Informasi — Pontianak', desc: 'Mahasiswa aktif yang mendalami analisis sistem informasi, perancangan antarmuka, basis data, dan pengembangan aplikasi web.' },
      { period: 'Lulus 2026', title: 'SMAN 7 Pontianak', desc: 'Menyelesaikan pendidikan menengah atas dengan fondasi kedisiplinan akademik, kerja tim, dan kegiatan kesiswaan.' }
    ]
  },
  organization: {
    accentBg: '#FAF5F7',
    badge: 'ORGANISASI & KEPANITIAAN',
    items: [
      { period: 'Kegiatan Kampus & Sekolah', title: 'Kepanitiaan & Kolaborasi Tim', desc: 'Terlibat dalam koordinasi acara, pengelolaan dokumentasi kegiatan, serta penyusunan alur kerja tim.' },
      { period: 'Komunitas Belajar IT', title: 'Diskusi Sistem, UI/UX & Pemrograman', desc: 'Aktif bertukar catatan praktik Python, Git/GitHub, serta evaluasi alur antarmuka pengguna.' }
    ]
  },
  achievements: {
    accentBg: '#F7F3F5',
    badge: 'PRESTASI & PENCAPAIAN PRAKTIK',
    items: [
      { period: 'Portofolio Aplikasi', title: 'Rangkaian Aplikasi Utilitas & Kalkulasi', desc: 'Berhasil membangun aplikasi billing warnet, klasifikasi indeks massa tubuh, mesin hitung penggajian, dan pencatatan data berbasis file teks.' },
      { period: 'Studi Kasus Sistem', title: 'Analisis Operasional & Rancangan Produk Digital', desc: 'Menyusun dekomposisi fungsi unit usaha logistik serta rancangan konsep platform analisis kulit berbasis kamera untuk rekomendasi produk UV.' }
    ]
  }
};

function renderFolder(key) {
  const data = folderData[key];
  const panel = document.getElementById('folderContentPanel');
  panel.style.backgroundColor = data.accentBg;
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-6">
      <span class="font-mono text-xs font-semibold tracking-widest text-[#6B424E]">${data.badge}</span>
      <span class="font-mono text-xs text-[#232323]/60">Arsip Terverifikasi</span>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      ${data.items.map(item => `
        <div class="p-5 rounded-2xl bg-white/85 border border-[#232323]/10 shadow-sm">
          <span class="font-mono text-[11px] text-[#6B424E] bg-[#EED4DF]/70 px-2.5 py-0.5 rounded-full">${item.period}</span>
          <h4 class="font-display text-base font-bold text-[#232323] mt-3">${item.title}</h4>
          <p class="text-sm text-[#232323]/80 mt-1.5 leading-relaxed">${item.desc}</p>
        </div>
      `).join('')}
    </div>
  `;
}

document.querySelectorAll('.folder-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.folder-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderFolder(tab.dataset.folder);
  });
});
renderFolder('education');

// ==================== DATA PROYEK (3D COVERFLOW) ====================
const projectsData = [
  {
    id: 'proj-1',
    title: 'Dekomposisi Sistem PT. Azka',
    year: '2026',
    category: 'Analisis Sistem Informasi',
    quote: '“Memetakan interaksi operasional dan aliran data antar unit manajemen, akuntansi, distribusi, serta dukungan teknologi.”',
    meta: 'Unit: Manajemen · Akuntansi · Distribusi · TI',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    details: 'Studi dekomposisi fungsional perusahaan jasa pengiriman antarprovinsi dan internasional untuk menelusuri alur informasi, tanggung jawab tiap divisi, dan titik efisiensi proses.'
  },
  {
    id: 'proj-2',
    title: 'Blueprint Platform Analisis Kulit & UV',
    year: '2026',
    category: 'Rancangan Produk Digital & UI/UX',
    quote: '“Konsep broker informasi digital berintegrasi kamera untuk merekomendasikan lini perawatan kulit & tubuh proteksi UV.”',
    meta: 'Fokus: Alur Pengguna · Rekomendasi Produk',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
    details: 'Rancangan konseptual alur pemindaian kamera, klasifikasi kebutuhan perlindungan sinar UV, dan penyajian katalog perawatan kulit serta tubuh secara terstruktur.'
  },
  {
    id: 'proj-3',
    title: 'Suite Aplikasi Python & Utilitas',
    year: '2026',
    category: 'Pemrograman & Logika',
    quote: '“Kumpulan skrip terstruktur mulai dari billing warnet, klasifikasi IMT, hitung gaji, hingga registri data berbasis teks.”',
    meta: 'Stack: Python · File I/O · Git',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    details: 'Mencakup sistem perhitungan tarif otomatis, pengelompokan kategori IMT, kalkulasi payroll, serta penyimpanan dan pembacaan data rekaman menggunakan file teks.'
  },
  {
    id: 'proj-4',
    title: 'Eksperimen Portofolio Web & Visual',
    year: '2026',
    category: 'Front-End & Estetika Web',
    quote: '“Eksplorasi tata letak responsif, navigasi modular, dan komposisi warna editorial untuk identitas personal.”',
    meta: 'Stack: HTML5 · CSS3 · JavaScript',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80',
    details: 'Pengembangan antarmuka web dengan perhatian pada hierarki tipografi, transisi ruang 3D, serta keteraturan struktur komponen.'
  }
];

let activeProjectIdx = 0;

function renderProjectCoverflow() {
  const track = document.getElementById('projectCoverflowTrack');
  const total = projectsData.length;

  track.innerHTML = projectsData.map((proj, idx) => {
    let offset = idx - activeProjectIdx;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    const isCenter = offset === 0;
    const translateX = offset * 215;
    const translateZ = isCenter ? 40 : -130 * abs;
    const rotateY = offset * -24;
    const scale = isCenter ? 1 : Math.max(0.76, 0.92 - abs * 0.08);
    const opacity = abs > 2 ? 0 : isCenter ? 1 : 0.72;
    const zIndex = 30 - abs * 5;

    return `
      <article
        data-proj-index="${idx}"
        class="coverflow-card"
        style="opacity:${opacity}; z-index:${zIndex}; transform: translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale});"
      >
        <div class="relative h-48 w-full overflow-hidden">
          <img src="${proj.image}" alt="${proj.title}" class="w-full h-full object-cover" />
          ${isCenter ? `<button type="button" data-expand-project="${proj.id}" class="absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#232323]/80 hover:bg-[#232323] text-white text-xs font-mono backdrop-blur-md shadow transition cursor-pointer">✦ Expand</button>` : ''}
          <span class="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/85 text-[#232323] text-[10px] font-mono">${proj.year}</span>
        </div>
        <div class="p-4 text-left bg-[#EFECE6]/95">
          <p class="text-[10px] font-mono uppercase tracking-wider text-[#6B424E]">${proj.category}</p>
          <h3 class="font-editorial text-2xl text-[#232323] leading-tight mt-0.5">${proj.title}</h3>
          <p class="text-xs italic text-[#232323]/80 mt-2 line-clamp-2">${proj.quote}</p>
          <div class="mt-3 pt-2 border-t border-[#232323]/10 text-[11px] font-mono text-[#232323]/70">
            ${proj.meta}
          </div>
        </div>
      </article>
    `;
  }).join('');

  const current = projectsData[activeProjectIdx];
  document.getElementById('projectDockThumb').src = current.image;
  document.getElementById('projectDockTitle').textContent = current.title;
  document.getElementById('projectDockMeta').textContent = `${current.category} · ${current.year}`;

  document.getElementById('projectDots').innerHTML = projectsData.map((_, i) => `
    <button type="button" data-proj-dot="${i}" aria-label="Pilih proyek ${i + 1}" class="h-2 rounded-full transition-all cursor-pointer ${i === activeProjectIdx ? 'w-6 bg-[#6B424E]' : 'w-2 bg-[#232323]/30'}"></button>
  `).join('');

  track.querySelectorAll('.coverflow-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-expand-project]')) return;
      activeProjectIdx = Number(card.dataset.projIndex);
      renderProjectCoverflow();
    });
  });

  track.querySelectorAll('[data-expand-project]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openProjectModal(current);
    });
  });

  document.querySelectorAll('[data-proj-dot]').forEach(dot => {
    dot.addEventListener('click', () => {
      activeProjectIdx = Number(dot.dataset.projDot);
      renderProjectCoverflow();
    });
  });
}

function openProjectModal(proj) {
  document.getElementById('detailModalBody').innerHTML = `
    <span class="font-mono text-xs uppercase tracking-widest text-[#6B424E]">Detail Karya · ${proj.category}</span>
    <h3 class="font-editorial text-4xl text-[#232323] mt-1">${proj.title}</h3>
    <img src="${proj.image}" alt="${proj.title}" class="w-full h-56 object-cover rounded-2xl my-4 shadow" />
    <p class="text-sm italic text-[#6B424E] mb-3">${proj.quote}</p>
    <p class="text-sm leading-relaxed text-[#232323]/85">${proj.details}</p>
    <p class="mt-4 font-mono text-xs text-[#232323]/70 bg-white/80 p-3 rounded-xl border border-[#232323]/10">${proj.meta}</p>
  `;
  openModal();
}

document.getElementById('prevProjectBtn').addEventListener('click', () => {
  activeProjectIdx = (activeProjectIdx - 1 + projectsData.length) % projectsData.length;
  renderProjectCoverflow();
});
document.getElementById('nextProjectBtn').addEventListener('click', () => {
  activeProjectIdx = (activeProjectIdx + 1) % projectsData.length;
  renderProjectCoverflow();
});

let projDragStartX = 0;
const projTrackEl = document.getElementById('projectCoverflowTrack');
projTrackEl.addEventListener('pointerdown', (e) => { projDragStartX = e.clientX; });
projTrackEl.addEventListener('pointerup', (e) => {
  const dx = e.clientX - projDragStartX;
  if (Math.abs(dx) > 40) {
    if (dx < 0) activeProjectIdx = (activeProjectIdx + 1) % projectsData.length;
    else activeProjectIdx = (activeProjectIdx - 1 + projectsData.length) % projectsData.length;
    renderProjectCoverflow();
  }
});

document.getElementById('projCopyLinkBtn').addEventListener('click', () => {
  navigator.clipboard?.writeText(window.location.href + '#projects');
  alert('Tautan bagian proyek disalin ke clipboard.');
});
document.getElementById('projLikeBtn').addEventListener('click', (e) => {
  e.currentTarget.textContent = e.currentTarget.textContent === '🤍' ? '🩷' : '🤍';
});
document.getElementById('projInfoBtn').addEventListener('click', () => openProjectModal(projectsData[activeProjectIdx]));

renderProjectCoverflow();

// ==================== DATA RUANG MATERI & DOKUMENTASI (2 BAGIAN: 3 + 2) ====================
const partOneMaterials = [
  {
    code: 'BAGIAN 1 · MATERI 01',
    title: 'Analisis & Dekomposisi Sistem',
    summary: 'Menguraikan kebutuhan proses bisnis, aktor, input-proses-output, serta hubungan antar unit kerja secara terstruktur.',
    points: ['Pemetaan alur kerja & tanggung jawab unit', 'Identifikasi bottleneck dan alur data', 'Penyusunan dokumentasi proses bertahap']
  },
  {
    code: 'BAGIAN 1 · MATERI 02',
    title: 'Rancangan Antarmuka & Pengalaman Pengguna',
    summary: 'Menata hierarki informasi, keterbacaan tipografi, konsistensi warna, dan alur navigasi yang nyaman digunakan.',
    points: ['Struktur tata letak & ritme visual', 'Kontras palet warna & kejelasan aksi', 'Responsivitas tampilan lintas ukuran layar']
  },
  {
    code: 'BAGIAN 1 · MATERI 03',
    title: 'Logika Pemrograman & Pengelolaan Data',
    summary: 'Menerapkan percabangan, perulangan, fungsi modular, serta pencatatan data yang rapi dan mudah dirawat.',
    points: ['Dekomposisi masalah menjadi fungsi kecil', 'Validasi input & konsistensi perhitungan', 'Manajemen versi kode dengan Git']
  }
];

const partTwoSections = [
  {
    code: 'BAGIAN 2 · SUB-BAGIAN 2.1',
    title: 'Praktik Pemodelan Alur & Studi Kasus',
    materialText: 'Membahas penerapan langkah demi langkah pemodelan proses pada kasus nyata—mulai dari pencatatan transaksi, alur persetujuan, hingga evaluasi hasil keluaran sistem.',
    docCaption: 'Dokumentasi 2.1 · Catatan skema alur proses & papan diskusi kelompok',
    docImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
    docNote: 'Foto dokumentasi sesi diskusi & pemetaan alur materi.'
  },
  {
    code: 'BAGIAN 2 · SUB-BAGIAN 2.2',
    title: 'Implementasi Antarmuka & Evaluasi Dokumentasi',
    materialText: 'Membahas penyelarasan komponen antarmuka dengan kebutuhan pengguna, pengujian interaksi, serta pengarsipan dokumentasi hasil praktik agar mudah ditinjau kembali.',
    docCaption: 'Dokumentasi 2.2 · Ruang kerja catatan materi & uji tampilan antarmuka',
    docImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80',
    docNote: 'Foto dokumentasi meja belajar, catatan materi, dan ulasan antarmuka.'
  }
];

const allMaterialSlides = [
  ...partOneMaterials.map((m, i) => ({
    id: `p1-${i + 1}`,
    part: 'part1',
    urlSlug: `bagian-1/materi-${i + 1}`,
    badge: m.code,
    title: m.title,
    summary: m.summary,
    bullets: m.points,
    image: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=900&q=80'
    ][i],
    documentation: null
  })),
  ...partTwoSections.map((s, i) => ({
    id: `p2-${i + 1}`,
    part: 'part2',
    urlSlug: `bagian-2/sub-${i + 1}`,
    badge: s.code,
    title: s.title,
    summary: s.materialText,
    bullets: ['Materi pembahasan terstruktur', 'Dilengkapi dokumentasi visual & catatan praktik'],
    image: s.docImage,
    documentation: {
      caption: s.docCaption,
      note: s.docNote,
      image: s.docImage
    }
  }))
];

let activeMaterialFilter = 'all';
let activeMaterialIdx = 0;

function getFilteredMaterials() {
  if (activeMaterialFilter === 'all') return allMaterialSlides;
  return allMaterialSlides.filter(item => item.part === activeMaterialFilter);
}

function renderMaterialCoverflow() {
  const list = getFilteredMaterials();
  if (activeMaterialIdx >= list.length) activeMaterialIdx = 0;

  const track = document.getElementById('materialCoverflowTrack');
  const total = list.length;

  track.innerHTML = list.map((item, idx) => {
    let offset = idx - activeMaterialIdx;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    const isCenter = offset === 0;
    const translateX = offset * 215;
    const translateZ = isCenter ? 40 : -130 * abs;
    const rotateY = offset * -24;
    const scale = isCenter ? 1 : Math.max(0.76, 0.92 - abs * 0.08);
    const opacity = abs > 2 ? 0 : isCenter ? 1 : 0.72;
    const zIndex = 30 - abs * 5;

    return `
      <article
        data-mat-index="${idx}"
        class="coverflow-card"
        style="opacity:${opacity}; z-index:${zIndex}; transform: translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale});"
      >
        <div class="relative h-44 w-full overflow-hidden">
          <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover" />
          ${isCenter ? `<button type="button" data-expand-mat="${item.id}" class="absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#232323]/80 hover:bg-[#232323] text-white text-xs font-mono backdrop-blur-md shadow transition cursor-pointer">✦ Expand</button>` : ''}
          <span class="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full bg-[#232323]/80 text-[#EED4DF] text-[10px] font-mono">${item.badge}</span>
        </div>
        <div class="p-4 text-left bg-[#EFECE6]/95">
          <h3 class="font-editorial text-2xl text-[#232323] leading-tight">${item.title}</h3>
          <p class="text-xs text-[#232323]/80 mt-1.5 line-clamp-3">${item.summary}</p>
          <div class="mt-3 pt-2 border-t border-[#232323]/10 flex items-center justify-between text-[11px] font-mono text-[#6B424E]">
            <span>${item.documentation ? 'Materi + Dokumentasi' : 'Materi Inti'}</span>
            <span>Geser ◀ ▶</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const current = list[activeMaterialIdx];
  document.getElementById('materialUrlBar').textContent = `materi.nurulzaahiya.space/${current.urlSlug}`;
  document.getElementById('materialDockThumb').src = current.image;
  document.getElementById('materialDockTitle').textContent = current.title;
  document.getElementById('materialDockMeta').textContent = `${current.badge} · Slide ${activeMaterialIdx + 1}/${total}`;

  document.getElementById('materialDots').innerHTML = list.map((_, i) => `
    <button type="button" data-mat-dot="${i}" aria-label="Pilih materi ${i + 1}" class="h-2 rounded-full transition-all cursor-pointer ${i === activeMaterialIdx ? 'w-6 bg-[#232323]' : 'w-2 bg-[#232323]/30'}"></button>
  `).join('');

  track.querySelectorAll('.coverflow-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-expand-mat]')) return;
      activeMaterialIdx = Number(card.dataset.matIndex);
      renderMaterialCoverflow();
    });
  });

  track.querySelectorAll('[data-expand-mat]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openMaterialModal(current);
    });
  });

  document.querySelectorAll('[data-mat-dot]').forEach(dot => {
    dot.addEventListener('click', () => {
      activeMaterialIdx = Number(dot.dataset.matDot);
      renderMaterialCoverflow();
    });
  });
}

function openMaterialModal(item) {
  document.getElementById('detailModalBody').innerHTML = `
    <span class="font-mono text-xs uppercase tracking-widest text-[#6B424E]">${item.badge}</span>
    <h3 class="font-editorial text-4xl text-[#232323] mt-1">${item.title}</h3>
    <img src="${item.image}" alt="${item.title}" class="w-full h-56 object-cover rounded-2xl my-4 shadow" />
    <p class="text-sm leading-relaxed text-[#232323]/85">${item.summary}</p>
    <ul class="mt-4 space-y-1.5 text-xs font-mono text-[#232323]/80 bg-white/80 p-4 rounded-xl border border-[#232323]/10">
      ${item.bullets.map(b => `<li>• ${b}</li>`).join('')}
    </ul>
    ${item.documentation ? `
      <div class="mt-4 p-4 rounded-2xl bg-[#EED4DF]/55 border border-[#6B424E]/20">
        <p class="font-mono text-xs font-semibold text-[#6B424E]">DOKUMENTASI TERLAMPIR</p>
        <p class="text-xs font-medium text-[#232323] mt-1">${item.documentation.caption}</p>
        <p class="text-xs text-[#232323]/75 mt-1">${item.documentation.note}</p>
      </div>
    ` : ''}
  `;
  openModal();
}

function stepMaterial(dir) {
  const list = getFilteredMaterials();
  activeMaterialIdx = (activeMaterialIdx + dir + list.length) % list.length;
  renderMaterialCoverflow();
}

document.getElementById('prevMaterialBtn').addEventListener('click', () => stepMaterial(-1));
document.getElementById('nextMaterialBtn').addEventListener('click', () => stepMaterial(1));
document.getElementById('matPrevQuick').addEventListener('click', () => stepMaterial(-1));
document.getElementById('matNextQuick').addEventListener('click', () => stepMaterial(1));
document.getElementById('matExpandQuick').addEventListener('click', () => openMaterialModal(getFilteredMaterials()[activeMaterialIdx]));

let matDragStartX = 0;
const matTrackEl = document.getElementById('materialCoverflowTrack');
matTrackEl.addEventListener('pointerdown', (e) => { matDragStartX = e.clientX; });
matTrackEl.addEventListener('pointerup', (e) => {
  const dx = e.clientX - matDragStartX;
  if (Math.abs(dx) > 40) stepMaterial(dx < 0 ? 1 : -1);
});

document.querySelectorAll('.mat-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mat-filter-btn').forEach(b => {
      b.classList.remove('active', 'bg-[#232323]', 'text-[#EFECE6]');
      b.classList.add('bg-[#EFECE6]', 'text-[#232323]', 'border', 'border-[#232323]/20');
    });
    btn.classList.add('active', 'bg-[#232323]', 'text-[#EFECE6]');
    btn.classList.remove('bg-[#EFECE6]', 'text-[#232323]', 'border', 'border-[#232323]/20');
    activeMaterialFilter = btn.dataset.matFilter;
    activeMaterialIdx = 0;
    renderMaterialCoverflow();
  });
});

renderMaterialCoverflow();

document.getElementById('partOneThreeGrid').innerHTML = partOneMaterials.map((m, idx) => `
  <div class="p-4 rounded-2xl bg-[#FAF8F5] border border-[#232323]/15 flex flex-col justify-between">
    <div>
      <span class="font-mono text-[10px] text-[#6B424E] font-semibold">${m.code}</span>
      <h4 class="font-display text-sm font-bold text-[#232323] mt-1">${m.title}</h4>
      <p class="text-xs text-[#232323]/80 mt-2 leading-relaxed">${m.summary}</p>
    </div>
    <button type="button" data-open-p1="${idx}" class="mt-4 text-left font-mono text-[11px] text-[#6B424E] underline hover:text-[#232323] cursor-pointer">
      Buka di Slide 3D →
    </button>
  </div>
`).join('');

document.getElementById('partTwoTwoGrid').innerHTML = partTwoSections.map((s, idx) => `
  <div class="p-4 rounded-2xl bg-[#FAF8F5] border border-[#232323]/15">
    <div class="flex items-center justify-between">
      <span class="font-mono text-[10px] text-[#6B424E] font-semibold">${s.code}</span>
      <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-[#EED4DF] text-[#232323]">Materi + Dokumentasi</span>
    </div>
    <h4 class="font-display text-sm font-bold text-[#232323] mt-1">${s.title}</h4>
    <p class="text-xs text-[#232323]/80 mt-1.5 leading-relaxed">${s.materialText}</p>
    <div class="mt-3 rounded-xl overflow-hidden border border-[#232323]/10 bg-white">
      <img src="${s.docImage}" alt="${s.docCaption}" class="w-full h-32 object-cover" />
      <div class="p-2.5 flex items-center justify-between gap-2">
        <p class="text-[11px] font-mono text-[#232323]/80 truncate">${s.docCaption}</p>
        <button type="button" data-open-p2="${idx}" class="shrink-0 px-2.5 py-1 rounded-lg bg-[#6B424E] text-[#EFECE6] text-[10px] font-mono hover:bg-[#232323] transition cursor-pointer">
          Lihat
        </button>
      </div>
    </div>
  </div>
`).join('');

document.querySelectorAll('[data-open-p1]').forEach(btn => {
  btn.addEventListener('click', () => {
    activeMaterialFilter = 'all';
    activeMaterialIdx = Number(btn.dataset.openP1);
    renderMaterialCoverflow();
    document.getElementById('materialSpatialStage').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

document.querySelectorAll('[data-open-p2]').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetIdx = 3 + Number(btn.dataset.openP2);
    openMaterialModal(allMaterialSlides[targetIdx]);
  });
});

// ==================== PEMUTAR LAGU INTERAKTIF (GESER KANAN-KIRI + WEB AUDIO) ====================
const tracks = [
  { id: 1, title: 'Mauve Morning Study', mood: 'Lo-Fi Piano · Fokus Belajar', tempoMs: 520, notes: [261.63, 329.63, 392.00, 493.88, 392.00, 329.63] },
  { id: 2, title: 'Pontianak Rain & Notes', mood: 'Warm Rhodes · Santai Sore', tempoMs: 460, notes: [293.66, 349.23, 440.00, 523.25, 440.00, 349.23] },
  { id: 3, title: 'Blush Scrapbook Breeze', mood: 'Ambient Synth · Ide & Desain', tempoMs: 560, notes: [220.00, 277.18, 329.63, 415.30, 329.63, 277.18] },
  { id: 4, title: 'Late Night System Log', mood: 'Soft Pluck · Tenang & Rapi', tempoMs: 420, notes: [329.63, 392.00, 493.88, 587.33, 493.88, 392.00] }
];

let currentTrackIdx = 0;
let isPlayingMusic = false;
let audioCtx = null;
let noteTimer = null;
let noteStep = 0;
let musicVolume = 0.35;

function playTone(freq) {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

  const now = audioCtx.currentTime;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.005, musicVolume * 0.22), now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.48);
}

function startMusicLoop() {
  stopMusicLoop();
  const track = tracks[currentTrackIdx];
  playTone(track.notes[noteStep % track.notes.length]);
  noteStep++;
  noteTimer = setInterval(() => {
    const active = tracks[currentTrackIdx];
    playTone(active.notes[noteStep % active.notes.length]);
    noteStep++;
  }, track.tempoMs);
}

function stopMusicLoop() {
  if (noteTimer) {
    clearInterval(noteTimer);
    noteTimer = null;
  }
}

function renderMusicDeck() {
  const row = document.getElementById('musicCardsRow');
  row.innerHTML = tracks.map((t, idx) => {
    const active = idx === currentTrackIdx;
    return `
      <button
        type="button"
        data-track-select="${idx}"
        class="text-left p-4 rounded-2xl border transition cursor-pointer ${
          active
            ? 'bg-[#EED4DF] text-[#232323] border-[#EED4DF] shadow-lg scale-[1.02]'
            : 'bg-white/5 text-[#EFECE6] border-white/10 hover:bg-white/10'
        }"
      >
        <div class="flex items-center justify-between text-[11px] font-mono ${active ? 'text-[#6B424E]' : 'text-[#EED4DF]/75'}">
          <span>0${t.id}</span>
          <span>${active && isPlayingMusic ? '♪ PLAYING' : active ? 'SELECTED' : 'GESER / PILIH'}</span>
        </div>
        <p class="font-display text-sm font-bold mt-2 truncate">${t.title}</p>
        <p class="text-xs mt-1 ${active ? 'text-[#232323]/80' : 'text-[#EFECE6]/70'}">${t.mood}</p>
      </button>
    `;
  }).join('');

  const cur = tracks[currentTrackIdx];
  document.getElementById('musicTrackCounter').textContent = `Lagu ${currentTrackIdx + 1} / ${tracks.length}`;
  document.getElementById('activeTrackTitle').textContent = cur.title;
  document.getElementById('activeTrackMood').textContent = cur.mood;
  document.getElementById('togglePlayMusicBtn').textContent = isPlayingMusic ? '⏸ Jeda Lagu' : '▶ Putar Lagu';

  const eq = document.getElementById('eqBars');
  if (isPlayingMusic) eq.classList.add('eq-playing');
  else eq.classList.remove('eq-playing');

  row.querySelectorAll('[data-track-select]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentTrackIdx = Number(btn.dataset.trackSelect);
      noteStep = 0;
      if (isPlayingMusic) startMusicLoop();
      renderMusicDeck();
    });
  });
}

function shiftTrack(dir) {
  currentTrackIdx = (currentTrackIdx + dir + tracks.length) % tracks.length;
  noteStep = 0;
  if (isPlayingMusic) startMusicLoop();
  renderMusicDeck();
}

document.getElementById('togglePlayMusicBtn').addEventListener('click', () => {
  isPlayingMusic = !isPlayingMusic;
  if (isPlayingMusic) startMusicLoop();
  else stopMusicLoop();
  renderMusicDeck();
});

document.getElementById('swipeTrackLeftBtn').addEventListener('click', () => shiftTrack(-1));
document.getElementById('swipeTrackRightBtn').addEventListener('click', () => shiftTrack(1));

let deckStartX = 0;
const musicDeckEl = document.getElementById('musicSwipeDeck');
musicDeckEl.addEventListener('pointerdown', (e) => { deckStartX = e.clientX; });
musicDeckEl.addEventListener('pointerup', (e) => {
  const diff = e.clientX - deckStartX;
  if (Math.abs(diff) > 45) {
    shiftTrack(diff < 0 ? 1 : -1);
  }
});

document.getElementById('musicVolumeSlider').addEventListener('input', (e) => {
  const val = Number(e.target.value);
  musicVolume = val / 100;
  document.getElementById('musicVolumeLabel').textContent = `${val}%`;
});

renderMusicDeck();

// ==================== MODAL, NAVIGASI CEPAT, PENCARIAN & FORM KONTAK ====================
const modalEl = document.getElementById('detailModal');
function openModal() {
  modalEl.classList.remove('hidden');
  modalEl.classList.add('flex');
}
function closeModal() {
  modalEl.classList.add('hidden');
  modalEl.classList.remove('flex');
}
document.getElementById('closeDetailModal').addEventListener('click', closeModal);
modalEl.addEventListener('click', (e) => { if (e.target === modalEl) closeModal(); });

const menuBtn = document.getElementById('heroMenuBtn');
const quickDropdown = document.getElementById('quickNavDropdown');
menuBtn.addEventListener('click', () => {
  quickDropdown.classList.toggle('hidden');
  quickDropdown.classList.toggle('flex');
});

document.getElementById('heroSearchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('heroSearchInput').value.toLowerCase().trim();
  if (!q) {
    document.getElementById('materials').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (q.includes('proyek') || q.includes('karya') || q.includes('azka') || q.includes('python')) {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  } else if (q.includes('pengalaman') || q.includes('riwayat') || q.includes('pendidikan') || q.includes('cv')) {
    document.getElementById('experience').scrollIntoView({ behavior: 'smooth' });
  } else if (q.includes('kontak') || q.includes('ig') || q.includes('tiktok') || q.includes('github')) {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  } else if (q.includes('tentang') || q.includes('hobi') || q.includes('pontianak')) {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  } else {
    document.getElementById('materials').scrollIntoView({ behavior: 'smooth' });
  }
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const status = document.getElementById('contactStatus');
  status.textContent = `Terima kasih, ${name}! Pesan Anda telah dicatat ke arsip lokal.`;
  status.classList.remove('hidden');
  e.target.reset();
});