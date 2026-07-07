export interface SubProject {
  title: string;
  role: string;
  overview?: string;
  tujuan: string[];
  fitur?: string[];
  materi?: string[];
  teknologi?: string[];
  dampak: string[];
}

export interface LeadershipActivity {
  slug: string;
  title: string;
  organization: string;
  year: string;
  overview?: string;
  responsibilities: string[];
  documentation?: { name: string; url: string }[];
  subProjects?: SubProject[];
  photos?: string[];
}

export const leadershipData: LeadershipActivity[] = [
  {
    slug: "komatik",
    title: "Vice Chairman",
    organization: "KOMATIK UGM",
    year: "2024",
    responsibilities: [
      "Managed 100+ active members across multiple divisions.",
      "Led national competition preparation (GEMASTIK).",
      "Coordinated technical divisions and organized workshops covering programming, design, and data analysis.",
      "Managed strategic decisions and community operational requirements."
    ],
    photos: [
      "/images/komatik (1).png",
      "/images/komatik (2).png"
    ]
  },
  {
    slug: "gelanggang-expo",
    title: "Staff Divisi Acara",
    organization: "Gelanggang Expo UGM",
    year: "2024",
    responsibilities: [
      "Merancang konsep acara dan timeline pelaksanaan.",
      "Mengelola konten digital dan website acara.",
      "Mengoordinasikan beberapa sub-tim divisi pelaksana."
    ],
    documentation: [
      { name: "Telisik Gemilang | Gelanggang Expo 2024", url: "https://youtu.be/df5iYPW4AA4" },
      { name: "Prolog: Bermulanya Keajaiban", url: "https://youtu.be/qKCWaqNSVqM" },
      { name: "Episode 1: Rona Warna Kebaikan", url: "https://youtu.be/yP1nUHaEm7g" },
      { name: "Episode 2: Gelora Hangat Penuh Semangat", url: "https://youtu.be/wF3x_U21GkE" },
      { name: "Episode 3: Eksplorasi Arah Talenta", url: "https://youtu.be/BPaeUIcC9oo" },
      { name: "Episode 4: Paduan Ragam Keceriaan", url: "https://youtu.be/f5O2cKwG6dQ" },
      { name: "Anthem Gelanggang Expo 2024", url: "https://youtu.be/hlcNIoERYEo" },
      { name: "Epilog: Menuju Loka Utopia", url: "https://youtu.be/9ShpNfXb9tM" },
      { name: "After Movie Gelanggang Expo 2024", url: "https://youtu.be/2UXE2PMnJ34" }
    ],
    photos: [
      "/images/gelex (1).png",
      "/images/gelex (2).png"
    ]
  },
  {
    slug: "kkn",
    title: "Staff Divisi DDD (Desain, Dekorasi, Dokumentasi)",
    organization: "KKN-PPM UGM (Digital Village Development)",
    year: "2025",
    overview: "Led the digital transformation initiatives for Kelurahan Limba U Dua and Padebuolo, focusing on public information accessibility, local MSME empowerment, and digital literacy.",
    responsibilities: [
      "Developed comprehensive digital profiles and CMS platforms for village administrations.",
      "Built an online catalog for local MSMEs to expand their market reach.",
      "Conducted digital literacy and UI/UX workshops for the local youth.",
      "Developed a data-driven dashboard for stunting monitoring."
    ],
    subProjects: [
      {
        title: "1. Profil Digital Kelurahan Limba U Dua",
        role: "Full Stack Developer",
        overview: "Mengembangkan website profil digital Kelurahan Limba U Dua sebagai pusat informasi resmi yang dapat diakses masyarakat secara online.",
        tujuan: [
          "Meningkatkan aksesibilitas informasi kelurahan.",
          "Mendigitalisasi profil wilayah, potensi daerah, dan layanan publik.",
          "Menjadi media informasi resmi bagi masyarakat dan pengunjung."
        ],
        teknologi: ["Next.js", "Supabase", "Tailwind CSS"],
        dampak: [
          "Mempermudah penyebaran informasi kelurahan secara digital.",
          "Menyediakan platform informasi yang lebih modern dan terpusat."
        ]
      },
      {
        title: "2. Klik Limba CMS",
        role: "System Analyst & Developer",
        overview: "Membangun Content Management System (CMS) untuk memudahkan perangkat kelurahan dalam mengelola konten website tanpa memerlukan kemampuan teknis pemrograman.",
        tujuan: [
          "Memudahkan pengelolaan berita dan informasi.",
          "Mendukung keberlanjutan website setelah program KKN selesai.",
          "Mengurangi ketergantungan terhadap pengembang."
        ],
        fitur: [
          "Manajemen artikel",
          "Manajemen galeri",
          "Pengelolaan informasi publik",
          "Dashboard administrasi"
        ],
        dampak: [
          "Aparatur kelurahan dapat memperbarui informasi secara mandiri."
        ]
      },
      {
        title: "3. KlikJual UMKM",
        role: "Trainer & Coordinator",
        overview: "Mengembangkan platform digital untuk membantu promosi produk UMKM lokal melalui katalog online yang dapat diakses masyarakat.",
        tujuan: [
          "Meningkatkan visibilitas produk UMKM.",
          "Mendukung transformasi digital pelaku usaha lokal.",
          "Memperluas jangkauan pemasaran."
        ],
        fitur: [
          "Katalog produk",
          "Informasi pelaku usaha",
          "Kontak dan media promosi",
          "Kategori produk"
        ],
        dampak: [
          "Membantu UMKM memasarkan produk secara lebih luas melalui media digital."
        ]
      },
      {
        title: "4. UXplore: Pelatihan UI/UX dan Literasi Digital",
        role: "Trainer & Coordinator",
        overview: "Menyelenggarakan pelatihan dan workshop mengenai UI/UX Design serta literasi digital untuk meningkatkan kemampuan teknologi masyarakat dan generasi muda setempat.",
        materi: [
          "Dasar UI/UX",
          "Design Thinking",
          "Pengenalan Figma",
          "Digital Product Development"
        ],
        tujuan: [
          "Meningkatkan kompetensi digital peserta.",
          "Mengenalkan peluang karier di bidang teknologi."
        ],
        dampak: [
          "Memberikan wawasan praktis mengenai pengembangan produk digital."
        ]
      },
      {
        title: "5. StunTrack – Dashboard Monitoring Stunting",
        role: "Data Analyst & Developer",
        overview: "Mengembangkan dashboard berbasis data untuk membantu visualisasi dan monitoring informasi terkait stunting.",
        tujuan: [
          "Mendukung pengambilan keputusan berbasis data.",
          "Meningkatkan pemahaman masyarakat terhadap isu stunting."
        ],
        fitur: [
          "Visualisasi data",
          "Dashboard monitoring",
          "Prediksi berbasis data",
          "Analisis tren"
        ],
        teknologi: ["Python", "Streamlit", "Pandas", "Scikit-learn"],
        dampak: [
          "Menyajikan informasi kesehatan dalam bentuk yang lebih mudah dipahami dan dianalisis."
        ]
      }
    ],
    photos: [
      "/images/kkn.png",
      "/images/stunting.png"
    ]
  }
];
