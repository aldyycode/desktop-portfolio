// ============================================================
// 📝 UBAH DATA DI SINI SESUAI PROFIL KAMU
// ============================================================

export const profile = {
  name: "Nama Kamu",
  role: "Full-Stack Developer",
  avatar:
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4",
  bio: "Halo! Saya seorang developer yang passionate dalam membangun aplikasi web modern.",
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
  ],
  education: [],
  experience: [],
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description:
      "Dashboard admin untuk toko online dengan grafik penjualan real-time.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    techStack: ["React", "Tailwind CSS", "Chart.js"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com/username/ecommerce-dashboard",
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
  // --- Kategori Projects (Folder) ---
  {
    id: "about",
    name: "About Me",
    icon: "FiUser",
    title: "about.exe",
    color: "from-blue-500 to-cyan-400",
    category: "project", // Tambahan penanda
  },
  {
    id: "projects",
    name: "My Projects",
    icon: "FiFolder",
    title: "projects.exe",
    color: "from-purple-500 to-pink-400",
    category: "project",
  },
  {
    id: "resume",
    name: "Resume",
    icon: "FiFileText",
    title: "resume.exe",
    color: "from-red-500 to-rose-400",
    category: "project",
  },
  // --- Kategori Social Media ---
  {
    id: "socials",
    name: "Socials",
    icon: "FiShare2",
    title: "socials.exe",
    color: "from-green-500 to-emerald-400",
    category: "social",
  },
  {
    id: "contact",
    name: "Contact",
    icon: "FiMail",
    title: "contact.exe",
    color: "from-orange-500 to-yellow-400",
    category: "social",
  },
];

// --- DATA FOLDER UNTUK DESKTOP ---
export const desktopApps = [
  {id: "about", name: "About Me", title: "about.exe"},
  {id: "projects", name: "My Projects", title: "projects.exe"},
  {id: "resume", name: "Resume", title: "resume.exe"},
];

// --- DATA ICON SOSMED UNTUK TASKBAR ---
export const taskbarApps = [
  {id: "socials", name: "Socials", icon: "FaShareNodes", title: "socials.exe"},
  {id: "contact", name: "Contact", icon: "FiMail", title: "contact.exe"},
];
