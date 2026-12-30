export const CITIES = [
  'Ubud, Bali',
  'Uluwatu, Bali',
  'Yogyakarta',
  'Jakarta',
]

export const PORTFOLIO_FILTERS = [
  { id: 'semua', label: 'Semua' },
  { id: 'intimate', label: 'Intimate' },
  { id: 'adat', label: 'Adat Modern' },
  { id: 'outdoor', label: 'Outdoor' },
]

export const PORTFOLIO_ITEMS = [
  {
    id: 'bima-tari',
    category: 'outdoor',
    meta: 'Outdoor • 60 Tamu',
    couple: 'Bima & Tari',
    description:
      'Uluwatu, Bali — Pemberkatan tepi tebing saat senja dilanjutkan jamuan makan malam terbuka.',
    image: '/images/portfolio_uluwatu.jpg',
    alt: 'Upacara pernikahan tebing Uluwatu Bali',
  },
  {
    id: 'raka-nadia',
    category: 'intimate',
    meta: 'Intimate • 85 Tamu',
    couple: 'Raka & Nadia',
    description:
      'Taman Kajoe, Jakarta — Perayaan taman malam hari dengan meja panjang kayu jati dan alunan akustik.',
    image: '/images/portfolio_jakarta_garden.jpg',
    alt: 'Resepsi taman intim di Jakarta Selatan',
  },
  {
    id: 'dimas-sekar',
    category: 'adat',
    meta: 'Adat Modern • 140 Tamu',
    couple: 'Dimas & Sekar',
    description:
      'Pendopo Heritage, Yogyakarta — Prosesi panggih Jawa berpadu tata ruang bunga terakota kontemporer.',
    image: '/images/portfolio_yogya_heritage.jpg',
    alt: 'Prosesi adat Jawa modern di Yogyakarta',
  },
]

export const PACKAGE_FILTERS = [
  { id: 'semua', label: 'Semua Paket' },
  { id: 'full', label: 'Full Planning' },
  { id: 'parsial', label: 'Parsial' },
  { id: 'hari-h', label: 'Hari-H' },
]

export const SERVICE_PACKAGES = [
  {
    slug: 'perencanaan-penuh',
    category: 'full',
    tabLabel: 'Purnama',
    pillLabel: 'Paling Diminati',
    badge: 'Full Planning • Mulai 12 Bulan Sebelumnya',
    detailBadge: 'Amerta Purnama • Paket Utama',
    title: 'Amerta Purnama',
    priceShort: 'Mulai Rp 45.000.000',
    priceValue: 'Rp 45.000.000',
    priceCompact: 'Rp 45jt',
    summaryHome:
      'Ideal untuk pasangan yang berdomisili di luar kota atau merencanakan pernikahan destinasi di Bali dan Yogyakarta.',
    summaryList:
      'Pendampingan menyeluruh sejak tahap konsep awal hingga eksekusi lapangan, ideal untuk pasangan di luar kota atau luar negeri.',
    summaryDetail:
      'Pendampingan menyeluruh sejak tahap konsep awal, pencarian venue di Bali, Yogyakarta, atau Jakarta, hingga eksekusi seluruh rangkaian acara di hari-H.',
    primaryAction: true,
    image: '/images/portfolio_uluwatu.jpg',
    imageAlt: 'Upacara pernikahan destinasi di tepi tebing Uluwatu Bali',
    homeBullets: [
      'Survei & negosiasi venue jarak jauh',
      'Manajemen anggaran & jadwal pembayaran',
      'Kurasi 10–14 vendor inti sesuai konsep',
      '8–10 koordinator lapangan penuh di hari-H',
    ],
    listBullets: [
      'Survei & negosiasi venue jarak jauh',
      'Manajemen anggaran & jadwal vendor',
      '8–10 koordinator lapangan di hari-H',
    ],
    specs: {
      durasi: '10–12 Bulan',
      tim: '8–10 Koordinator',
      kapasitas: '40–300 Tamu',
      kota: 'Bali, Yogya, Jkt',
    },
    phases: [
      {
        label: 'Fase 1 • Bulan 12–7 Sebelum Acara',
        title: 'Konsep, Anggaran & Kurasi Venue',
        items: [
          'Penyusunan struktur anggaran dan jadwal termin pembayaran vendor.',
          'Survei venue jarak jauh (video walkthrough & laporan kelayakan teknis).',
          'Kurasi dan negosiasi 10–14 vendor inti (katering, dekorasi, foto, musik).',
        ],
      },
      {
        label: 'Fase 2 • Bulan 6–1 Sebelum Acara',
        title: 'Desain Teknis & Koordinasi Tamu',
        items: [
          'Penyelarasan tata letak meja, pencahayaan, dan rencana cadangan cuaca.',
          'Rapat teknis gabungan dengan seluruh vendor dan pihak pengelola venue.',
          'Pengelolaan akomodasi & jadwal penjemputan tamu destinasi.',
        ],
      },
      {
        label: 'Fase 3 • Minggu Acara & Hari-H',
        title: 'Gladi Resik & Eksekusi Lapangan',
        items: [
          'Memimpin gladi resik bersama keluarga inti dan pendamping pengantin.',
          '8–10 koordinator profesional mengawasi jalannya acara sejak persiapan pagi.',
          'Serah terima suvenir, perlengkapan pribadi, dan rekap penyelesaian akhir.',
        ],
      },
    ],
  },
  {
    slug: 'kurasi-parsial',
    category: 'parsial',
    tabLabel: 'Laras',
    pillLabel: 'Kurasi Parsial',
    badge: 'Partial Planning • Mulai 6 Bulan Sebelumnya',
    detailBadge: 'Amerta Laras • Kurasi Parsial',
    title: 'Amerta Laras',
    priceShort: 'Mulai Rp 28.000.000',
    priceValue: 'Rp 28.000.000',
    priceCompact: 'Rp 28jt',
    summaryHome:
      'Untuk pasangan yang sudah mengamankan venue utama dan membutuhkan bantuan melengkapi vendor serta menyusun konsep teknis.',
    summaryList:
      'Untuk pasangan yang telah menentukan lokasi acara namun membutuhkan kurasi vendor pelengkap dan penyusunan teknis.',
    summaryDetail:
      'Dirancang bagi pasangan yang telah memilih venue utama dan ingin menyelaraskan vendor pelengkap, desain teknis, serta alur perayaan secara terukur.',
    primaryAction: false,
    image: '/images/portfolio_jakarta_garden.jpg',
    imageAlt: 'Resepsi taman intim di Jakarta Selatan',
    homeBullets: [
      'Rekomendasi & kurasi vendor pelengkap',
      'Rapat teknis gabungan seluruh vendor',
      'Penyusunan rundown detail & tata letak',
      '6–8 koordinator lapangan di hari-H',
    ],
    listBullets: [
      'Kurasi 5–7 vendor pelengkap',
      'Rapat teknis gabungan & tata letak',
      '6–8 koordinator lapangan di hari-H',
    ],
    specs: {
      durasi: '5–6 Bulan',
      tim: '6–8 Koordinator',
      kapasitas: '50–350 Tamu',
      kota: 'Bali, Yogya, Jkt',
    },
    phases: [
      {
        label: 'Fase 1 • Bulan 6–4 Sebelum Acara',
        title: 'Audit Kontrak & Kurasi Vendor Pelengkap',
        items: [
          'Meninjau kontrak venue dan vendor yang sudah diamankan oleh pasangan.',
          'Rekomendasi serta perbandingan 5–7 vendor pelengkap sesuai anggaran.',
          'Penyelarasan moodboard dekorasi, alur cahaya, dan nuansa musik.',
        ],
      },
      {
        label: 'Fase 2 • Bulan 3–1 Sebelum Acara',
        title: 'Rapat Teknis & Tata Letak Acara',
        items: [
          'Penyusunan rundown detail dan pembagian tugas setiap vendor.',
          'Rapat teknis gabungan serta tinjauan lokasi bersama tim produksi.',
          'Finalisasi denah meja tamu, akses masuk, dan skema cadangan cuaca.',
        ],
      },
      {
        label: 'Fase 3 • Minggu Acara & Hari-H',
        title: 'Gladi Resik & Pengawasan Hari-H',
        items: [
          'Memandu gladi resik keluarga inti serta briefing pembawa acara.',
          '6–8 koordinator lapangan memastikan transisi setiap sesi berjalan halus.',
          'Serah terima perlengkapan pribadi dan laporan penyelesaian acara.',
        ],
      },
    ],
  },
  {
    slug: 'koordinasi-hari-h',
    category: 'hari-h',
    tabLabel: 'Kala',
    pillLabel: 'Eksekusi Hari-H',
    badge: 'On-the-Day • Mulai H-45 Acara',
    detailBadge: 'Amerta Kala • Eksekusi Hari-H',
    title: 'Amerta Kala',
    priceShort: 'Mulai Rp 16.500.000',
    priceValue: 'Rp 16.500.000',
    priceCompact: 'Rp 16,5jt',
    summaryHome:
      'Kami mengambil alih seluruh komunikasi vendor pada minggu-minggu akhir agar Anda dan keluarga dapat hadir sepenuhnya di hari perayaan.',
    summaryList:
      'Pengambilalihan komunikasi seluruh vendor pada minggu-minggu akhir agar Anda dan keluarga hadir dengan tenang.',
    summaryDetail:
      'Kami mengambil alih koordinasi akhir seluruh vendor, memandu gladi resik keluarga, dan memimpin jalannya acara agar Anda hadir sepenuhnya tanpa beban teknis.',
    primaryAction: false,
    image: '/images/portfolio_yogya_heritage.jpg',
    imageAlt: 'Prosesi adat Jawa modern di Yogyakarta',
    homeBullets: [
      'Audit kontrak & jadwal kedatangan vendor',
      'Gladi resik bersama keluarga inti',
      'Pengaturan alur tamu & protokol adat',
      '6 koordinator profesional sepanjang acara',
    ],
    listBullets: [
      'Audit kontrak & jadwal loading vendor',
      'Gladi resik & protokol prosesi adat',
      '6 koordinator profesional sepanjang acara',
    ],
    specs: {
      durasi: '6 Minggu',
      tim: '6 Koordinator',
      kapasitas: '40–400 Tamu',
      kota: 'Bali, Yogya, Jkt',
    },
    phases: [
      {
        label: 'Fase 1 • H-45 hingga H-21 Acara',
        title: 'Serah Terima Data & Audit Kontrak',
        items: [
          'Pengumpulan seluruh kontrak vendor, kontak PIC, dan rincian layanan.',
          'Penyusunan buku panduan acara (master rundown & contact sheet).',
          'Konfirmasi jadwal loading, kebutuhan listrik, dan akses teknis venue.',
        ],
      },
      {
        label: 'Fase 2 • H-14 hingga H-1 Acara',
        title: 'Konfirmasi Akhir & Gladi Resik',
        items: [
          'Rapat teknis akhir bersama pengelola venue dan perwakilan vendor.',
          'Memimpin gladi resik bersama keluarga inti dan pendamping pengantin.',
          'Finalisasi protokol adat, urutan foto keluarga, dan alur penyambutan tamu.',
        ],
      },
      {
        label: 'Fase 3 • Hari-H Acara',
        title: 'Eksekusi Penuh & Penyelesaian',
        items: [
          '6 koordinator profesional mengawal acara sejak persiapan pagi hingga selesai.',
          'Pengelolaan waktu sesi, komunikasi MC, dan penanganan kendala mendadak.',
          'Serah terima kotak angpau, suvenir, serta perlengkapan keluarga.',
        ],
      },
    ],
  },
]

export const PROCESS_STEPS = [
  {
    step: 'Tahap Pertama',
    title: 'Konsultasi & Arah',
    description: 'Memetakan jumlah tamu, kota tujuan, dan prioritas anggaran berdua.',
  },
  {
    step: 'Tahap Kedua',
    title: 'Kurasi Venue & Vendor',
    description: 'Menyajikan pilihan venue dan vendor yang selaras dengan karakter acara.',
  },
  {
    step: 'Tahap Ketiga',
    title: 'Rapat Teknis & Gladi',
    description: 'Menyelaraskan susunan acara, tata suara, pencahayaan, dan alur keluarga.',
  },
  {
    step: 'Tahap Keempat',
    title: 'Eksekusi Hari-H',
    description: 'Tim lapangan memastikan seluruh rangkaian acara berjalan tepat waktu dan hangat.',
  },
]

export const TESTIMONIALS = [
  {
    id: 'bima-tari',
    quote:
      '“Kami mempersiapkan pernikahan di Ubud dari Singapura selama delapan bulan. Setiap pembaruan anggaran dan progres vendor selalu terstruktur rapi, sehingga di hari-H kami benar-benar bisa menikmati setiap momen.”',
    couple: 'Bima & Tari',
    meta: 'Uluwatu, Bali • Oktober 2026',
  },
  {
    id: 'dimas-sekar',
    quote:
      '“Tim amertaOrganizer sangat memahami cara menyeimbangkan pakem adat Jawa keluarga kami dengan suasana resepsi taman yang hangat dan santai untuk teman-teman.”',
    couple: 'Dimas & Sekar',
    meta: 'Yogyakarta • Agustus 2026',
  },
]
