/* =========================================================
   Data Proyek & Simulasi Demo (Berdasarkan CV)
   Catatan: Seluruh fakta proyek diambil langsung dari CV.
   Tautan GitHub, Demo Live, dan gambar pratinjau masih
   menggunakan placeholder (ditandai TODO).
   ========================================================= */

window.PORTFOLIO_DATA = {
  // Daftar peran untuk efek ketik (typing effect) di Hero
  typingRoles: [
    'Data Analyst',
    'Spesialis Visualisasi Data',
    'Peneliti Machine Learning'
  ],

  // Daftar lengkap proyek dari CV
  projects: [
    {
      id: 'movie-data-pipeline',
      title: 'Pengumpulan Data Film, Otomatisasi & Pelaporan',
      subtitle: 'Pipeline Data Otomatis dari TMDB API ke SQLite, Analisis Pandas, dan Pelaporan Excel',
      category: 'Analisis Data',
      year: '2026',
      image: 'assets/project-movie.svg', // TODO: Ganti dengan gambar pratinjau proyek asli
      shortDesc:
        'Pipeline Python yang mengambil data 297 film dari TMDB API ke SQLite, menganalisis tren menggunakan Pandas, dan menghasilkan laporan Excel otomatis.',
      fullDesc:
        'Proyek analisis data end-to-end yang dirancang untuk mengotomatiskan pengambilan data film, penyimpanan terstruktur di basis data lokal, eksplorasi tren menggunakan Pandas, hingga penyusunan laporan Excel secara otomatis guna mengurangi pekerjaan manual berulang.',
      features: [
        'Membangun pipeline pengumpulan data berbasis Python menggunakan TMDB API untuk mengambil 297 data film dan menyimpannya ke SQLite agar mudah dikueri.',
        'Menganalisis dataset film dengan Pandas untuk menggali wawasan dan merangkum tren utama.',
        'Mengotomatiskan pembuatan laporan Excel dari hasil analisis untuk meminimalkan intervensi manual pada pelaporan rutin.'
      ],
      tech: ['Python', 'TMDB API', 'SQLite', 'Pandas', 'Microsoft Excel'],
      // TODO: Ganti tautan placeholder di bawah dengan URL repositori GitHub / demo proyek Anda
      githubUrl: 'https://github.com/username-github-anda/movie-data-pipeline',
      demoUrl: ''
    },
    {
      id: 'global-road-accident-dashboard',
      title: 'Dasbor Kecelakaan Jalan Raya Global',
      subtitle: 'Dasbor Interaktif Streamlit dengan Python, Pandas, Plotly & PyDeck pada 132.000+ Rekaman',
      category: 'Visualisasi Data',
      year: '2026',
      image: 'assets/project-accident.svg', // TODO: Ganti dengan tangkapan layar dasbor Streamlit Anda
      shortDesc:
        'Dasbor web interaktif untuk mengeksplorasi 132.000+ catatan kecelakaan lalu lintas lengkap dengan 10 studi kasus analitis dan peta hotspot.',
      fullDesc:
        'Dikembangkan bersama tim beranggotakan 5 orang dan didokumentasikan dalam laporan proyek, dasbor ini menyajikan eksplorasi komprehensif atas 132.000+ data kecelakaan lalu lintas dengan berbagai filter dinamis serta pembersihan data mendalam.',
      features: [
        'Membangun dasbor web interaktif Streamlit dengan filter rentang tanggal, tingkat keparahan, area perkotaan/pedesaan, batas kecepatan, dan distrik Top-N.',
        'Membersihkan dan menyiapkan data dengan Pandas (standardisasi kolom/kategori, penghapusan duplikat, perbaikan typo keparahan, parsing tanggal/waktu) serta rekayasa fitur jam, bulan, dan skor keparahan.',
        'Merancang 10 studi kasus analitis: tren bulanan dengan moving average 3 bulan, komposisi keparahan, heatmap jam vs hari, batas kecepatan, cuaca, pencahayaan, permukaan jalan, jenis kendaraan, perkotaan vs pedesaan, dan peta hotspot berbobot keparahan.',
        'Menemukan pola puncak jam sibuk hari kerja (07:00–09:00 dan 15:00–18:00) serta tingkat keparahan lebih tinggi di area pedesaan dan pada batas kecepatan tinggi.'
      ],
      tech: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'PyDeck'],
      // TODO: Ganti tautan placeholder di bawah dengan URL GitHub & aplikasi Streamlit live Anda
      githubUrl: 'https://github.com/username-github-anda/road-accident-dashboard',
      demoUrl: 'https://contoh-streamlit-app.streamlit.app'
    },
    {
      id: 'ulk1-gso-svm',
      title: 'Prediksi Inhibitor ULK1 Menggunakan GSO-SVM',
      subtitle: 'Glowworm Swarm Optimization-SVM untuk Penemuan Obat Antikanker — Tugas Akhir & ICICoS 2026 (IEEE)',
      category: 'Machine Learning',
      year: '2026',
      image: 'assets/project-ulk1.svg', // TODO: Ganti dengan visualisasi hasil riset / diagram arsitektur Anda
      shortDesc:
        'Pipeline machine learning end-to-end dengan seleksi fitur GSO dan klasifikasi SVM untuk memprediksi inhibitor ULK1 dengan akurasi 92,4%.',
      fullDesc:
        'Penelitian tugas akhir S1 Informatika Telkom University yang dipublikasikan di prosiding konferensi IEEE (ICICoS 2026) serta meraih penghargaan Best Presenter (Room 9). Model ini menggabungkan optimasi Glowworm Swarm Optimization (GSO) dan Support Vector Machine (SVM) untuk memprediksi kandidat senyawa antikanker.',
      features: [
        'Mengembangkan pipeline machine learning end-to-end menggunakan Python dan Scikit-learn mulai dari prapemrosesan data, pelatihan model, hingga evaluasi performa.',
        'Menerapkan algoritma Glowworm Swarm Optimization (GSO) bersama pengklasifikasi SVM untuk memprediksi inhibitor ULK1 sebagai agen antikanker.',
        'Mencapai akurasi 92,4% pada model akhir dan mempublikasikan hasilnya dalam prosiding konferensi internasional IEEE ICICoS 2026.'
      ],
      tech: ['Python', 'Scikit-learn', 'SVM', 'Glowworm Swarm Optimization', 'Predictive Modeling'],
      // TODO: Ganti tautan placeholder di bawah dengan URL GitHub & tautan DOI publikasi IEEE Anda
      githubUrl: 'https://github.com/username-github-anda/ulk1-gso-svm',
      demoUrl: ''
    }
  ],

  // Data simulasi ilustratif untuk Demo 1 (Pola Kecelakaan per Jam)
  accidentDemo: {
    labels: ['00', '02', '04', '06', '07', '08', '10', '12', '14', '16', '17', '19', '21', '23'],
    profiles: {
      'all-all': {
        values: [18, 12, 10, 32, 74, 88, 54, 58, 62, 86, 94, 65, 42, 26],
        morning: '07:00–09:00',
        evening: '15:00–18:00',
        severity: 'Sedang'
      },
      'urban-all': {
        values: [16, 10, 9, 36, 82, 95, 58, 63, 66, 91, 98, 70, 46, 28],
        morning: '07:00–09:00 (Padat)',
        evening: '16:00–18:00 (Padat)',
        severity: 'Sedang – Rendah'
      },
      'rural-all': {
        values: [21, 15, 13, 26, 62, 71, 48, 50, 56, 76, 82, 57, 36, 24],
        morning: '07:00–09:00',
        evening: '15:00–18:00',
        severity: 'Lebih Tinggi'
      },
      'all-low': {
        values: [14, 9, 8, 30, 70, 84, 52, 56, 58, 82, 90, 62, 38, 22],
        morning: '07:00–09:00',
        evening: '15:00–18:00',
        severity: 'Ringan – Sedang'
      },
      'all-high': {
        values: [24, 18, 15, 34, 68, 78, 55, 54, 64, 84, 88, 64, 48, 32],
        morning: '07:00–09:00',
        evening: '15:00–18:00',
        severity: 'Tinggi'
      },
      'urban-low': {
        values: [13, 8, 7, 34, 79, 92, 57, 62, 63, 88, 96, 68, 43, 24],
        morning: '07:00–09:00',
        evening: '16:00–18:00',
        severity: 'Ringan – Sedang'
      },
      'urban-high': {
        values: [22, 16, 12, 36, 76, 86, 56, 58, 66, 86, 92, 66, 48, 30],
        morning: '07:00–09:00',
        evening: '15:00–18:00',
        severity: 'Sedang – Tinggi'
      },
      'rural-low': {
        values: [16, 11, 10, 24, 58, 67, 45, 48, 52, 72, 78, 52, 32, 20],
        morning: '07:00–09:00',
        evening: '15:00–18:00',
        severity: 'Sedang'
      },
      'rural-high': {
        values: [26, 20, 18, 28, 64, 73, 50, 51, 60, 80, 85, 60, 42, 28],
        morning: '07:00–09:00',
        evening: '15:00–18:00',
        severity: 'Sangat Tinggi'
      }
    }
  },

  // Preset sampel untuk Demo 2 (Simulator GSO-SVM)
  ulk1Presets: {
    'kandidat-a': { gso: 84, logp: 32, hbond: 78 },
    'kandidat-b': { gso: 55, logp: 24, hbond: 52 },
    'kandidat-c': { gso: 28, logp: 12, hbond: 30 }
  }
};
