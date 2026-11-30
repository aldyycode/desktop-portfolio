// ============================================================
// 📝 UBAH DATA DI SINI SESUAI PROFIL KAMU
// ============================================================

export const profile = {
  name: "Nama Kamu",
  role: "Full-Stack Developer",
  avatar:
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4",
  bio: "Halo! Saya seorang developer yang passionate dalam membangun aplikasi web modern dengan pengalaman pengguna yang luar biasa. Suka bereksperimen dengan UI/UX interaktif dan teknologi terbaru.",
  location: "Jakarta, Indonesia",
  email: "emailkamu@example.com",
  skills: [
    "React",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Git",
    "Figma",
    "Docker",
    "Next.js",
  ],
  education: [
    {
      title: "S1 Teknik Informatika",
      institution: "Universitas Contoh",
      year: "2019 - 2023",
      description: "Fokus pada pengembangan web dan rekayasa perangkat lunak.",
    },
    {
      title: "Full-Stack Web Development Bootcamp",
      institution: "Platform Online",
      year: "2022",
      description: "Intensive bootcamp 6 bulan untuk web development.",
    },
  ],
  experience: [
    {
      title: "Frontend Developer",
      company: "PT Contoh Teknologi",
      year: "2023 - Sekarang",
      description:
        "Membangun dan memelihara aplikasi web dengan React & TypeScript.",
    },
    {
      title: "Freelance Web Developer",
      company: "Self-employed",
      year: "2021 - 2023",
      description: "Mengerjakan berbagai project web untuk klien lokal.",
    },
  ],
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description:
      "Dashboard admin untuk toko online dengan grafik penjualan real-time, manajemen produk, dan analitik.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    techStack: ["React", "Tailwind CSS", "Chart.js", "Firebase"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com/username/ecommerce-dashboard",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Aplikasi manajemen tugas dengan drag-and-drop, kolaborasi tim, dan notifikasi real-time.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com/username/task-app",
  },
  {
    id: 3,
    title: "Weather Forecast App",
    description:
      "Aplikasi cuaca dengan UI animasi, forecast 7 hari, dan lokasi otomatis.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&q=80",
    techStack: ["React", "OpenWeather API", "Framer Motion"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com/username/weather-app",
  },
  {
    id: 4,
    title: "Personal Blog Platform",
    description:
      "Platform blog dengan markdown editor, komentar, dan SEO optimization.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80",
    techStack: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com/username/blog",
  },
];

export const socials = [
  {
    id: "github",
    name: "GitHub",
    username: "@username",
    url: "https://github.com/username",
    color: "#ffffff",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    username: "in/username",
    url: "https://linkedin.com/in/username",
    color: "#0A66C2",
  },
  {
    id: "instagram",
    name: "Instagram",
    username: "@username",
    url: "https://instagram.com/username",
    color: "#E4405F",
  },
  {
    id: "email",
    name: "Email",
    username: "emailkamu@example.com",
    url: "mailto:emailkamu@example.com",
    color: "#EA4335",
  },
];

// Metadata aplikasi (dipakai untuk desktop icon, taskbar, start menu)
export const apps = [
  {
    id: "about",
    name: "About Me",
    icon: "FiUser",
    title: "about.exe",
    color: "from-blue-500 to-cyan-400",
  },
  {
    id: "projects",
    name: "Projects",
    icon: "FiFolder",
    title: "projects.exe",
    color: "from-purple-500 to-pink-400",
  },
  {
    id: "socials",
    name: "Social Media",
    icon: "FiShare2",
    title: "socials.exe",
    color: "from-green-500 to-emerald-400",
  },
  {
    id: "contact",
    name: "Contact",
    icon: "FiMail",
    title: "contact.exe",
    color: "from-orange-500 to-yellow-400",
  },
  {
    id: "resume",
    name: "Resume",
    icon: "FiFileText",
    title: "resume.exe",
    color: "from-red-500 to-rose-400",
  },
];
