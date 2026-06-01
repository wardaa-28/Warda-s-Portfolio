export interface Project {
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  tags: string[];
  features: string[];
  techStack: { category: string; items: string[] }[];
  images?: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "e-learning-app",
    title: "E-Learning App",
    shortDesc:
      "Full-stack navigation, API integration, auth flows, course state management.",
    longDesc:
      "A comprehensive e-learning platform built with React Native for the mobile frontend and Node.js for the backend. Features include user authentication, course browsing with category filters, progress tracking, quiz modules, and a rich media player for video lectures. The app leverages Firebase for real-time data sync and push notifications to keep learners engaged.",
    tags: ["React Native", "Node.js", "Firebase"],
    features: [
      "User authentication (email/password, Google OAuth)",
      "Course listing with search and category filters",
      "Video lecture playback with progress tracking",
      "Quiz and assessment module with scoring",
      "Push notifications for course updates",
      "Offline access to downloaded courses",
    ],
    techStack: [
      { category: "Mobile", items: ["React Native", "Expo", "Redux"] },
      { category: "Backend", items: ["Node.js", "Express"] },
      { category: "Database", items: ["Firebase Firestore", "Firebase Auth"] },
    ],
  },
  {
    slug: "ecommerce-app",
    title: "Ecommerce App",
    shortDesc:
      "Secure auth, cart/orders state management, payment gateway integration.",
    longDesc:
      "A full-featured ecommerce mobile application with a robust product catalog, shopping cart, order management, and secure payment processing. Built with React Native and Redux for predictable state management, backed by a PostgreSQL database. The app provides a seamless shopping experience with real-time inventory updates and order tracking.",
    tags: ["React Native", "Redux", "PostgreSQL"],
    images: ["/images/ecommerce/1.png", "/images/ecommerce/2.png", "/images/ecommerce/3.png"],
    features: [
      "Product catalog with images and variants",
      "Shopping cart with persistent state",
      "Secure checkout with payment gateway",
      "Order history and real-time status tracking",
      "User profile and address management",
      "Admin dashboard for inventory management",
    ],
    techStack: [
      { category: "Mobile", items: ["React Native", "Redux", "Redux Toolkit"] },
      { category: "Backend", items: ["Node.js", "Nest.js"] },
      { category: "Database", items: ["PostgreSQL", "Prisma ORM"] },
    ],
  },
  {
    slug: "email-responder-ai-agent",
    title: "Email Responder AI Agent",
    shortDesc:
      "Auto-replies by category + saves drafts for review.",
    longDesc:
      "An intelligent email automation agent that categorizes incoming emails and generates contextual auto-replies using AI. The system learns from user behavior and allows full control over drafts before sending. It integrates with major email providers and supports custom rule-based routing for different email categories.",
    tags: ["Node.js", "AI", "Automation"],
    features: [
      "AI-powered email categorization",
      "Contextual auto-reply generation",
      "Draft review and approval workflow",
      "Custom rule-based routing",
      "Integration with Gmail and Outlook APIs",
      "Analytics dashboard for email insights",
    ],
    techStack: [
      { category: "Backend", items: ["Node.js", "Express"] },
      { category: "AI", items: ["OpenAI API", "Natural Language Processing"] },
      { category: "Database", items: ["MongoDB"] },
    ],
  },
  {
    slug: "streaming-avatar",
    title: "Streaming Avatar",
    shortDesc:
      "Real-time AI avatar that resolves user queries via communication.",
    longDesc:
      "A cutting-edge real-time AI avatar application that combines WebRTC for low-latency video streaming with AI-powered conversational capabilities. The avatar can understand and respond to user queries naturally, making it ideal for customer support, virtual assistance, and interactive experiences.",
    tags: ["React Native", "WebRTC", "AI"],
    features: [
      "Real-time video streaming via WebRTC",
      "AI-powered natural language understanding",
      "Lip-synced avatar animation",
      "Multi-language support",
      "Session recording and playback",
      "Custom avatar personality configuration",
    ],
    techStack: [
      { category: "Mobile", items: ["React Native", "WebRTC"] },
      { category: "AI", items: ["LLM Integration", "TTS/STT"] },
      { category: "Backend", items: ["Node.js", "Socket.IO"] },
    ],
  },
  {
    slug: "quran-app",
    title: "Quran App",
    shortDesc:
      "Feature-rich Quran application with recitation, translation, and bookmarking.",
    longDesc:
      "A beautifully designed Quran application built with React Native, offering seamless Quran reading with multiple recitation options, verse-by-verse translations in multiple languages, bookmarking for continuous reading, and audio playback controls. The app provides a distraction-free reading experience with customizable themes and Arabic text rendering.",
    tags: ["React Native", "Firebase", "Expo"],
    images: ["/images/quran/1.png", "/images/quran/2.png", "/images/quran/3.png", "/images/quran/4.png"],
    features: [
      "Verse-by-verse Quran reading with Arabic text",
      "Multiple recitation audio playback",
      "Translations in multiple languages",
      "Bookmark and resume reading",
      "Search by surah, verse, or keyword",
      "Customizable themes and font sizes",
    ],
    techStack: [
      { category: "Mobile", items: ["React Native", "Expo"] },
      { category: "Database", items: ["Firebase"] },
      { category: "Audio", items: ["Audio Player", "Streaming"] },
    ],
  },
  {
    slug: "naxtap-app",
    title: "Naxtap App",
    shortDesc:
      "Social lifestyle app for a Russian client with real-time interactions.",
    longDesc:
      "A social lifestyle platform developed for a Russian client, enabling users to connect, share moments, and discover local events. The app features real-time messaging, media sharing, location-based discovery, and a personalized feed. Built with performance optimization for the Russian market infrastructure.",
    tags: ["React Native", "Node.js", "Socket.IO"],
    features: [
      "Real-time messaging and media sharing",
      "Location-based content discovery",
      "Personalized feed with recommendations",
      "User profiles with privacy controls",
      "Push notifications for engagement",
      "Russian language localization",
    ],
    techStack: [
      { category: "Mobile", items: ["React Native", "Redux"] },
      { category: "Backend", items: ["Node.js", "Socket.IO"] },
      { category: "Database", items: ["PostgreSQL", "Redis"] },
    ],
  },
  {
    slug: "20-20-desktop",
    title: "20-20 Desktop",
    shortDesc:
      "Desktop productivity application for streamlined workflow management.",
    longDesc:
      "A desktop productivity tool designed to optimize the 20-20 workflow methodology. The application provides a clean interface for task management, time tracking, and productivity analytics. Built as a lightweight native desktop app that runs efficiently across Windows and macOS, helping users maximize their focus and output.",
    tags: ["Desktop", "Electron", "React"],
    features: [
      "20-20 methodology timer and tracker",
      "Task lists with priority categorization",
      "Productivity analytics and reports",
      "Customizable work sessions",
      "Distraction-blocking focus mode",
      "Cross-platform sync capabilities",
    ],
    techStack: [
      { category: "Desktop", items: ["Electron", "React"] },
      { category: "State", items: ["Redux"] },
      { category: "Storage", items: ["SQLite", "Local Storage"] },
    ],
  },
  {
    slug: "x-truck-repair",
    title: "xTruckRepair",
    shortDesc:
      "Truck repair service website with AI-assisted call suggestions.",
    longDesc:
      "A web platform connecting truck drivers with repair services. During calls, an AI analyzes the conversation and suggests the next message for the user to say, streamlining communication between drivers and mechanics. Built for fast, reliable access to roadside assistance with intelligent real-time suggestions.",
    tags: ["React", "Node.js", "AI", "Web"],
    images: [
      "/images/x-truck-repair/1.png",
      "/images/x-truck-repair/2.png",
      "/images/x-truck-repair/3.png",
      "/images/x-truck-repair/4.png",
    ],
    features: [
      "AI-powered message suggestions during calls",
      "Real-time conversation analysis",
      "Truck repair service directory",
      "One-click call to repair services",
      "User location-based service matching",
      "Call history and transcript logs",
    ],
    techStack: [
      { category: "Frontend", items: ["React", "JavaScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "Express"] },
      { category: "AI", items: ["LLM Integration", "Speech-to-Text"] },
      { category: "Communication", items: ["WebRTC", "Socket.IO"] },
    ],
  },
  {
    slug: "neuro-rsa",
    title: "neuroRSA",
    shortDesc:
      "Encryption-decryption app using private key for secure messaging.",
    longDesc:
      "A secure encryption-decryption application that allows users to write a message, encrypt it with a private key, and share the encrypted message with another user. Only the recipient with the matching private key can decrypt and read the original message. Built with a focus on cryptographic security and ease of use.",
    tags: ["React Native", "Cryptography", "Security"],
    images: [
      "/images/neuro-rsa/1.png",
      "/images/neuro-rsa/2.png",
      "/images/neuro-rsa/3.png",
    ],
    features: [
      "Message encryption with private key",
      "Decryption only for key holders",
      "Share encrypted messages securely",
      "Key generation and management",
      "Copy and share encrypted output",
      "Clipboard integration for easy sharing",
    ],
    techStack: [
      { category: "Mobile", items: ["React Native", "Expo"] },
      { category: "Security", items: ["RSA Encryption", "Crypto Libraries"] },
      { category: "Storage", items: ["AsyncStorage", "Secure Storage"] },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
