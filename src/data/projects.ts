export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  course: string;
  github: string;
  demo?: string; // live demo URL — filled in once the project is deployed
  demoLabel?: string; // custom label for the demo link (default "Live demo")
  mobileDemo?: string; // optional second live demo (e.g. Flutter app built for web)
  cmsDemo?: string; // optional cms demo
  apk?: string; // APK download URL
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "readingaid",
    name: "ReadingAid",
    tagline:
      "Camera-based reading assistant with on-device OCR and text-to-speech",
    description:
      "Final Year Project. Recognises printed text through the phone camera in real time (Google ML Kit, fully on-device), reads it aloud with synchronised word highlighting, supports translation, named reading profiles and PDF export. Supabase powers accounts and preference sync; scanning works entirely offline.",
    tech: ["Flutter", "Dart", "Supabase", "ML Kit OCR", "TTS", "SQLite", "Riverpod"],
    course: "Final Year Project",
    github: "https://github.com/wailun666/reading-aid",
    apk: "https://github.com/wailun666/reading-aid/releases/tag/v1.0.0",
    featured: true,
  },
  {
    slug: "travelease",
    name: "TravelEase",
    tagline: "Travel companion platform — Flutter app, React web app, Supabase backend",
    description:
      "Collaborative group project. A travel platform with a Flutter mobile app for travellers (live location sharing, maps, voice input, WebRTC), a React staff portal for operators (SOS requests, announcements, queue management, staff accounts, analytics) and a Supabase backend with edge functions, migrations and RLS.",
    tech: ["Flutter", "React", "TypeScript", "Vite", "Supabase", "Leaflet", "WebRTC"],
    course: "Degree Y3S1 — Collaborative Development",
    github: "https://github.com/wailun666/travelease",
    demo: "https://travelease-sepia.vercel.app",
    demoLabel: "Staff portal",
    mobileDemo: "https://travelease-mobile.vercel.app",
    apk: "https://github.com/wailun666/travelease/releases/tag/v1.0.0",
  },
  {
    slug: "swaplly",
    name: "Swaplly",
    tagline: "Marketplace app for swapping and buying items",
    description:
      "Group project. A Flutter marketplace with swipe-card browsing, real-time chat, an AI chat assistant, push notifications and Stripe payments via Supabase edge functions. Built on Supabase (PostgreSQL + RLS) with a local SQLite fallback for offline favourites.",
    tech: ["Flutter", "Supabase", "Stripe", "Edge Functions", "PostgreSQL", "SQLite"],
    course: "Degree Y2S3 — Mobile Application Development",
    github: "https://github.com/wailun666/swaplly",
    demo: "https://swaplly.vercel.app",
    apk: "https://github.com/wailun666/swaplly/releases/tag/v1.0.0",
  },
  {
    slug: "unpopular",
    name: "Unpopular",
    tagline: "E-commerce system built with Jakarta EE (Servlet/JSP + JPA)",
    description:
      "An e-commerce web application with a customer storefront and an admin backend. MVC architecture on Jakarta EE 9.1: servlets, JSP views, JPA/JPQL persistence against MySQL, deployed on GlassFish.",
    tech: ["Java", "Jakarta EE", "JSP", "JPA", "MySQL", "GlassFish"],
    course: "Diploma Y2S3 — GUI & Web Application Programming",
    github: "https://github.com/wailun666/unpopular",
    demo: "https://unpopular-zbkn.onrender.com/unpopular/",
    cmsDemo: "https://unpopular-zbkn.onrender.com/unpopular/cms/dashboard",
  },
  {
    slug: "earth-grocer",
    name: "Earth Grocer",
    tagline: "Grocery e-commerce site with payments, QR codes and PDF invoices",
    description:
      "Group project. A PHP grocery store with a customer portal and admin CMS: product search and wishlists, Stripe payments, QR code pickup vouchers, PDF invoices (TCPDF) and email notifications (PHPMailer) on MySQL/MariaDB.",
    tech: ["PHP", "MySQL", "Stripe", "TCPDF", "PHPMailer", "JavaScript"],
    course: "Degree Y2S2 — Web-Based Integrated Systems",
    github: "https://github.com/wailun666/earth-grocer",
    demo: "https://earth-grocer.onrender.com",
    cmsDemo: "https://earth-grocer.onrender.com/cms",
  },
  {
    slug: "sweet-delite",
    name: "Sweet Delite Bakery",
    tagline: "Static bakery website — my first web project",
    description:
      "A multi-page bakery website built from scratch with HTML, CSS and JavaScript — menus, custom cake builder, cart and checkout pages. The starting point of my journey from static pages to full-stack apps.",
    tech: ["HTML", "CSS", "JavaScript"],
    course: "Diploma Y1S1 — Web Design & Development",
    github: "https://github.com/wailun666/sweet-delite-bakery",
    demo: "https://sweet-delite-bakery.vercel.app",
  },
];

export const skills = [
  "Flutter / Dart",
  "React",
  "Java (Jakarta EE, JPA)",
  "PHP",
  "HTML / CSS / JavaScript",
  "Supabase (PostgreSQL, RLS, Edge Functions)",
  "MySQL / MariaDB",
  "SQLite",
  "Database design (ER modelling, schema design)",
  "Requirements gathering",
  "System architecture design",
  "Testing & QA (Katalon, Appium)",
  "Technical documentation",
  "TFLite on-device inference",
  "ML Kit OCR",
  "LLM chatbot integration",
  "Stripe payments",
  "Docker",
  "GitHub Actions (CI/CD)",
  "Vercel / Render / TiDB Cloud",
  "AWS (EC2, RDS, Load Balancing)",
  "Linux",
  "Computer networking (Cisco NetAcad)",
  "Git / GitHub",
];
