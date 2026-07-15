export type ProjectPlatform = "windows" | "mac" | "linux" | "web";
export type ProjectCategory = "ai" | "media" | "utilities" | "creative" | "developer" | "productivity";
export type ProjectStatus = "completed" | "in progress" | "archived" | "early access" | "newly added" | "boredom" | "constant updates";

export interface GalleryImage {
  src: string;
  alt: string;
  type: "screenshot" | "desktop" | "mobile" | "ui-closeup" | "feature";
  caption?: string;
}

export interface TechnologyGroup {
  category: string;
  items: string[];
}

export interface FocusArea {
  label: string;
  icon?: string;
  description?: string;
}

export interface ProjectVersion {
  version: string;
  date: string;
  notes: string[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  platforms: ProjectPlatform[];
  type: "software" | "web";

  // Software-specific
  latestVersion?: string;
  size?: string;
  license?: string;
  downloads?: number;

  // Media
  coverImage?: string;
  gallery: GalleryImage[];
  icon: string;
  color: string;
  gradient: string;
  status: ProjectStatus;

  // Technologies (grouped)
  technologies: TechnologyGroup[];

  // Focus areas
  focusAreas: FocusArea[];

  // Links
  githubUrl?: string;
  downloadUrl?: string;
  docsUrl?: string;
  demoUrl?: string;

  // Details
  features: string[];
  timeline?: { date: string; title: string; description: string }[];
  versions?: ProjectVersion[];
}

export const projects: Project[] = [
  {
    id: "oxyprime",
    name: "OXYPRIME",
    tagline: "A satirical SaaS parody that charges you monthly for the privilege of breathing.",
    description: "OxyPrime is a satirical, multi-page frontend web application that parodies modern subscription culture. The site humorously requires users to pay a monthly fee for 'premium oxygen' to continue breathing — complete with tiered plans, a draining oxygen meter, and an intrusive 'Free Trial Expired' popup.",
    longDescription:
      "OxyPrime is a creative web project that models the absurdity of commercializing basic human survival. Developed by AMEEN (soul lifestyle), the interface mirrors the clean, dark-themed aesthetic of modern Web3 and tech product landing pages.\n\nThe experience spans two views: a landing page featuring a live 'active breathers' counter, an interactive oxygen meter that depletes over time, and tiered subscription plans (Basic, Pro, Elite Breather) priced in Indian Rupees. If left idle for six seconds, an intrusive 'Free Oxygen Trial Expired' popup interrupts the user.\n\nThe checkout flow requires selecting lung capacity, a breathing style (e.g. 'Panic Breathing'), and an oxygen flavor (e.g. 'Arctic Mint') — plus accepting satirical 'Terms of Breathing.' Submitting triggers a simulated activation sequence with a CSS loading bar, culminating in a confirmation that air has been delivered.",
    category: "creative",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (Vanilla)"] },
      { category: "Design", items: ["Google Fonts (Inter)", "Glassmorphism", "Keyframe Animations"] },
    ],
    focusAreas: [
      { label: "Parody & Satire", icon: "🎭" },
      { label: "Immersive Micro-interactions", icon: "⚡" },
      { label: "Responsive Layouts", icon: "📱" },
      { label: "UX Design", icon: "🎨" },
    ],
    features: [
      "Satirical subscription-based oxygen model",
      "Real-time draining oxygen meter with idle detection",
      "Dynamic active user counter",
      "Tiered pricing with humorous plan names",
      "Interactive checkout with lung capacity & breathing style selection",
      "Simulated activation sequence with progress bar",
      "Floating ambient bubble animations",
      "Full responsive design (mobile to ultrawide)",
    ],
    icon: "💨",
    color: "#6366f1",
    gradient: "from-indigo-500 via-purple-500 to-violet-500",
    gallery: [
      { src: "/images/projects/oxyprime/oxy.png", alt: "OxyPrime hero section with oxygen meter and subscription CTA", type: "screenshot" },
      { src: "/images/projects/oxyprime/oxy1.png", alt: "OxyPrime pricing tiers Basic Pro and Elite Breather plans", type: "screenshot" },
      { src: "/images/projects/oxyprime/oxy2.png", alt: "OxyPrime checkout flow with lung capacity and breathing style selection", type: "screenshot" },
      { src: "/images/projects/oxyprime/oxy4.png", alt: "OxyPrime free trial expired popup overlay", type: "screenshot" },
      { src: "/images/projects/oxyprime/oxy5.png", alt: "OxyPrime subscription confirmation and activation sequence", type: "screenshot" },
    ],
    coverImage: "/images/projects/oxyprime/cover.png",
    demoUrl: "https://fadingsanctum.github.io/oxyprime.app/",
    status: "completed",
  },
  {
    id: "useless-tech",
    name: "PREMIUM USELESS TECH",
    tagline: "A satirical storefront ecosystem parodying luxury consumer tech branding with absurd, non-existent high-ticket items.",
    description: "Premium Useless Tech™ is a satirical multi-page storefront that parodies luxury tech branding. It showcases absurd items like an Invisible Keyboard™ ($599), a Time-Freezing Mug™ ($999), and a Homework Generator 9000™ — complete with interactive product configurators and an Easter egg page.",
    longDescription:
      "This project is an expanded universe for comedy-driven software mockups, created by AMEEN (soul lifestyle). It connects a central hub page to dedicated sub-pages via dynamic window routing.\n\nThe Storefront Hub features a premium dark minimalist design with high-contrast hero layouts, gradient headings, and product showcase grids. It presents three primary luxury joke items: the Invisible Keyboard™ ($599) — a device weighing exactly 0 grams operating on 'imaginationOS'; the Time-Freezing Mug™ ($999) — with CSS-floating steam and a frozen digital timer stuck at 04:59; and the Homework Generator 9000™ ($399) — a functional module where users configure settings like Subject and Teacher Mood to generate randomized satirical answers.\n\nAn Easter Egg page (whybro.html) provides a minimalist fallback screen with a humorous text prompt, rounding out the experience with a self-aware nod.",
    category: "creative",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3 (Grid, Flexbox)", "JavaScript (Vanilla)"] },
      { category: "Design", items: ["Custom Keyframe Animations", "Dark Minimalist", "Metallic Text Aesthetics"] },
      { category: "APIs", items: ["Web Audio API"] },
    ],
    focusAreas: [
      { label: "Luxury Tech Parody", icon: "💎" },
      { label: "Algorithmic String Generation", icon: "⚙️" },
      { label: "Universal Responsiveness", icon: "📱" },
      { label: "Micro-frontend Navigation", icon: "🧭" },
    ],
    features: [
      "Invisible Keyboard™ — 0g device powered by imaginationOS",
      "Time-Freezing Mug™ — CSS steam animation with frozen 04:59 timer",
      "Homework Generator 9000™ — configurable settings with randomized outputs",
      "Easter Egg page with humorous fallback screen",
      "Premium dark minimalist design with metallic text gradients",
      "Multi-tier responsive layouts (mobile to ultrawide)",
      "Interactive product configuration modules",
      "Audio feedback via Web Audio API",
    ],
    icon: "💎",
    color: "#f59e0b",
    gradient: "from-amber-500 via-yellow-500 to-orange-500",
    gallery: [
      { src: "/images/projects/useless-tech/tech.png", alt: "Premium Useless Tech storefront hub with product showcase", type: "screenshot" },
      { src: "/images/projects/useless-tech/tech1.png", alt: "Invisible Keyboard product page priced at 599", type: "screenshot" },
      { src: "/images/projects/useless-tech/tech2.png", alt: "Time Freezing Mug product page with CSS steam animation", type: "screenshot" },
      { src: "/images/projects/useless-tech/tech3.png", alt: "Homework Generator 9000 configuration interface", type: "screenshot" },
      { src: "/images/projects/useless-tech/tech4.png", alt: "Easter egg page with humorous fallback screen", type: "screenshot" },
    ],
    coverImage: "/images/projects/useless-tech/cover.png",
    demoUrl: "https://fadingsanctum.github.io/soultech.in/",
    status: "completed",
  },
  {
    id: "soul-gen",
    name: "SOUL GEN",
    tagline: "A client-side typography engine that transforms plain text into 52 distinct Unicode variations instantly.",
    description: "SOULGEN is a premium utility-driven typography platform that handles all text processing in real-time within the browser. It maps alphanumeric characters to Unicode ranges — mathematical bold, script, gothic, double-struck — and applies algorithmic modifications like Zalgo noise, string reversal, mirroring, and character spacing.",
    longDescription:
      "SOULGEN operates as a premium, utility-driven typography platform that handles all text processing in real-time within the browser. The user enters a string into a prominent text input shell, which instantly passes the input across a collection of transformation algorithms.\n\nThe software maps standard alphanumeric characters to distinct Unicode character ranges — such as mathematical bold, script, gothic, and double-struck blocks — or applies complex algorithmic modifications such as Zalgo text noise, string reversal, mirroring, and localized character spacing. It displays results in a responsive grid composed of individual cards, complete with micro-interactions, copy-to-clipboard utilities, text file download capabilities, and a global localStorage favorite tracker.\n\nThe system features a responsive layout that automatically transitions between a premium dark design and an adaptive light scheme based on the user's operating system configuration.",
    category: "utilities",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6+)"] },
      { category: "Typography", items: ["Playfair Display", "DM Mono", "Syne", "Noto Sans Math"] },
      { category: "Browser APIs", items: ["Clipboard API", "Web Storage API", "Blob API"] },
      { category: "Design", items: ["SVG Graphics", "Dark/Light Mode", "Fractal Noise", "Custom Scrollbars"] },
    ],
    focusAreas: [
      { label: "Real-Time Performance", icon: "⚡" },
      { label: "Copy-Ready Usability", icon: "📋" },
      { label: "Scannable Layout & Navigation", icon: "🔍" },
      { label: "Premium Visual Polish", icon: "✨" },
    ],
    features: [
      "52 distinct typographic presets",
      "Real-time text transformation with low-latency rendering",
      "Single-click copy-to-clipboard operations",
      "Favorites system with localStorage persistence",
      ".txt file download for each variation",
      "Search and filter by category (Bold, Italic, Classic, Decorative, Symbols, Glitch, Cute)",
      "Automatic dark/light mode based on OS preference",
      "Zalgo text noise, string reversal, mirroring, and spacing algorithms",
    ],
    icon: "✒️",
    color: "#22c55e",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    gallery: [
      { src: "/images/projects/soul-gen/gen.png", alt: "SOUL GEN main interface with text input shell", type: "screenshot" },
      { src: "/images/projects/soul-gen/gen1.png", alt: "SOUL GEN Unicode transformation results grid", type: "screenshot" },
    ],
    coverImage: "/images/projects/soul-gen/cover.png",
    demoUrl: "https://fadingsanctum.github.io/soulgen.app/",
    status: "completed",
  },
  {
    id: "hollow-purple-simulator",
    name: "HOLLOW PURPLE SIMULATOR",
    tagline: "An interactive browser-based simulator of the iconic Hollow Purple ability from Jujutsu Kaisen, featuring synchronized audio, multi-phase CSS animations, and screen-shaking dynamics.",
    description: "Hollow Purple Simulator is a client-side visualizer that paces users through a choreographed timeline controlled by a JavaScript state engine — spawning opposing energy orbs, triggering convergence with viewport shake, and culminating in a cataclysmic impact with terrain deformation.",
    longDescription:
      "The application acts as a client-side visualizer, pacing users through a choreographed timeline controlled by a JavaScript state engine. Upon initialization, the simulation triggers localized character dialogue while bringing the character's hand element into view.\n\nFollowing a calculated delay, the application spawns two opposing energy orbs — a red ball representing positive energy on the left viewport margin and a blue ball representing negative energy on the right. The core engine applies CSS bezier-curve transitions to pull both elements into the absolute screen center across any active display width, initiating a heavy viewport shake effect.\n\nUpon convergence, a high-exposure screen flash masks the transition as the primary colors dissolve to reveal a concentrated purple sphere. The simulator culminates by firing the newly formed mass downward into a localized planetary element, triggering a global flash overlay, rendering an expansive terrain crater, setting specialized filters, and surfacing an interface status card validating operational completion.",
    category: "creative",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3 (Keyframes, Variables)", "JavaScript (Vanilla)"] },
      { category: "Typography", items: ["Google Fonts (Cinzel)", "Google Fonts (Orbitron)"] },
      { category: "Media", items: ["HTML5 Audio API", "Custom Vector Graphics"] },
    ],
    focusAreas: [
      { label: "Choreographed Event Timing", icon: "⏱️" },
      { label: "Dynamic Responsive Layouts", icon: "📱" },
      { label: "Immersive Anime Styling", icon: "🎨" },
    ],
    features: [
      "Multi-phase energy convergence simulation",
      "Synchronized CSS animations with audio cues",
      "Opposing red/blue energy orb convergence",
      "Dynamic viewport shake and screen flash effects",
      "Terrain crater rendering upon impact",
      "Step-by-step choreographed state engine timeline",
      "Character dialogue integration",
      "Full device responsiveness with precision alignment",
    ],
    icon: "🔮",
    color: "#a855f7",
    gradient: "from-purple-500 via-violet-500 to-fuchsia-500",
    gallery: [
      { src: "/images/projects/hollow-purple-simulator/purple.png", alt: "Hollow Purple Simulator initial state with character dialogue", type: "screenshot" },
      { src: "/images/projects/hollow-purple-simulator/purple1.png", alt: "Hollow Purple energy orbs converging at screen center", type: "screenshot" },
      { src: "/images/projects/hollow-purple-simulator/purple2.png", alt: "Hollow Purple cataclysmic impact with terrain crater", type: "screenshot" },
    ],
    coverImage: "/images/projects/hollow-purple-simulator/cover.png",
    demoUrl: "https://fadingsanctum.github.io/hollowpurplesim.app/",
    status: "completed",
  },
  {
    id: "soul-library",
    name: "SOUL LIBRARY",
    tagline: "A responsive client-side e-reading portal for manga and light novel series, featuring a glassmorphic dashboard, persistent reading history, and an integrated canvas viewer with adaptive display controls.",
    description: "Soul Library is a structured multi-page dashboard leveraging the Web Storage API for native state persistence. It features a glassmorphic sidebar, real-time catalog filtering, reading history tracking, and an iframe-based chapter reader with adaptive brightness overlay controls.",
    longDescription:
      "The architecture of Soul Library operates as a structured multi-page client-side dashboard utilizing the Web Storage API (localStorage) to handle state persistence natively in the browser. The entry hub serves a content catalog layout with real-time text input filtering that instantly updates visible card elements.\n\nThe layout features an absolute-positioned sidebar that dynamically maps links to external platforms and displays reading history points retrieved from JSON objects saved in storage. Selecting a title pushes structural parameters into the URL query string, directing users to the document reader stage.\n\nThis reader interface embeds an iframe content hub configured to display targeted chapter documents while syncing navigation inputs dynamically. To maintain reading comfort across varying environments, a modal controller maps values to a global overlay element, adjusting structural viewport dimming. A universal layout engine ensures cross-device consistency by implementing smooth hardware-accelerated drawer transitions on compact touch devices.",
    category: "utilities",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3 (Variables, Glassmorphism)", "JavaScript (Vanilla)"] },
      { category: "APIs", items: ["Web Storage API", "URLSearchParams"] },
    ],
    focusAreas: [
      { label: "Persistent Progress Tracking", icon: "📖" },
      { label: "Adaptive Reader Customization", icon: "🔆" },
      { label: "Device-Agnostic Responsiveness", icon: "📱" },
      { label: "Premium Minimalist Interface", icon: "✨" },
    ],
    features: [
      "Glassmorphic dashboard with sidebar navigation",
      "Real-time catalog search and filtering",
      "Reading history tracking via localStorage",
      "Integrated iframe chapter viewer",
      "Adaptive brightness control with range slider",
      "Light/dark theme toggle",
      "Responsive slide-out menus for mobile devices",
      "Hardware-accelerated drawer transitions",
    ],
    icon: "📚",
    color: "#6366f1",
    gradient: "from-indigo-500 via-blue-500 to-purple-500",
    gallery: [
      { src: "/images/projects/soul-library/library v2.png", alt: "Soul Library glassmorphic dashboard with catalog", type: "screenshot" },
      { src: "/images/projects/soul-library/library v21.png", alt: "Soul Library chapter reader interface", type: "screenshot" },
      { src: "/images/projects/soul-library/library v22.png", alt: "Soul Library settings and theme customization", type: "screenshot" },
    ],
    coverImage: "/images/projects/soul-library/cover.png",
    demoUrl: "https://soullibrary-v2.netlify.app/",
    status: "completed",
  },
  {
    id: "hinokami-requiem",
    name: "HINOKAMI REQUIEM",
    tagline: "An immersive web-based combat simulator inspired by Demon Slayer, featuring responsive sword slashes, charged attacks, combos, and 13 breathing styles with unique visual effects and cinematic audio.",
    description: "Hinokami Requiem is a modern HTML5 combat experience that recreates the feeling of Demon Slayer's iconic Breathing Styles through responsive mouse gestures, dynamic slash trails, cinematic particles, immersive audio, and polished UI animations — all running entirely in the browser.",
    longDescription:
      "Hinokami Requiem is a modern HTML5 combat experience inspired by the world of Demon Slayer. Rather than functioning as a traditional game with enemies or levels, it focuses on recreating the feeling of using the series' iconic Breathing Styles through responsive mouse gestures, dynamic slash effects, cinematic particles, immersive audio, and polished UI animations.\n\nPlayers can choose between 13 breathing styles including Water, Flame, Thunder, Wind, Stone, Sun, Moon, Mist, Beast, Serpent, Love, Insect, and Sound — each featuring its own authentic forms, custom slash trails, particle behavior, colors, and visual identity. The application also includes a style selection interface, breathing lineage tree, combo tracking, charge mechanics, and atmospheric visual effects.\n\nThe project emphasizes modular architecture by separating combat logic, UI management, particle rendering, audio playback, and individual breathing style implementations into independent JavaScript modules, making it highly scalable and easy to expand with additional mechanics or styles.",
    category: "creative",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES Modules)"] },
      { category: "Rendering", items: ["HTML5 Canvas API", "Custom Particle Engine", "Slash Trail Renderer"] },
      { category: "Audio", items: ["Web Audio API", "Dynamic Audio Loader"] },
      { category: "Design", items: ["Custom Animation System", "Gradient & Glow Effects", "Animated UI Screens"] },
    ],
    focusAreas: [
      { label: "Cinematic Combat Recreation", icon: "⚔️" },
      { label: "Stylized Visual Effects", icon: "🎨" },
      { label: "Dynamic Particle Rendering", icon: "💥" },
      { label: "Gesture-Based Mechanics", icon: "🖱️" },
      { label: "Modular Architecture", icon: "🧩" },
    ],
    features: [
      "13 unique breathing styles with distinct visual identities",
      "Responsive mouse gesture-based slash detection",
      "Custom particle engine for dynamic combat effects",
      "Charged attack system with charge meter",
      "Combo tracking and detection",
      "Breathing lineage tree and style selection menu",
      "Immersive audio with style-specific sound effects",
      "Multi-screen navigation (home, style select, combat, credits)",
    ],
    icon: "⚔️",
    color: "#ef4444",
    gradient: "from-red-500 via-orange-500 to-rose-500",
    gallery: [
      { src: "/images/projects/hinokami-requiem/hino.png", alt: "Hinokami Requiem combat screen with slash effects", type: "screenshot" },
      { src: "/images/projects/hinokami-requiem/styles.png", alt: "Hinokami Requiem breathing style selection menu", type: "screenshot" },
      { src: "/images/projects/hinokami-requiem/user exp.png", alt: "Hinokami Requiem user interface and combo tracking", type: "screenshot" },
    ],
    coverImage: "/images/projects/hinokami-requiem/cover.png",
    demoUrl: "https://fadingsanctum.github.io/hinokamirequiem.in/",
    status: "completed",
  },
  {
    id: "peace-life",
    name: "PEACE LIFE SIMULATOR",
    tagline: "A premium multimedia web platform for relaxation — explore immersive ambient worlds, stream cinematic videos, listen to music, and play local media through a beautifully designed, privacy-focused interface.",
    description: "Peace Life is a modern browser-based multimedia experience designed to create a calming digital environment through immersive visuals, ambient videos, music playback, and local media support. It features multiple 'Worlds' with dedicated video collections, a premium music player, and a privacy-first local media player that never uploads your files.",
    longDescription:
      "Peace Life is a modern browser-based multimedia experience designed to create a calming digital environment through immersive visuals, ambient videos, music playback, and local media support. Instead of functioning as a conventional streaming website, it focuses on providing distraction-free entertainment inside an elegant cinematic interface.\n\nThe platform is divided into multiple 'Worlds' including Peace, Fantasy, Dark, and Nostalgic, each featuring dedicated ambient video collections with fullscreen playback, cinematic controls, keyboard shortcuts, and optimized streaming support. Alongside these experiences is a premium music platform inspired by modern streaming services, featuring searchable playlists, favorites, animated visualizers, dynamic backgrounds, and responsive audio management.\n\nOne of the platform's strongest features is Your Media — a privacy-first local media player that allows users to play their own audio and video files directly from their device without uploading anything to a server. It supports playlists, drag-and-drop importing, queue management, shuffle, looping, playback speed adjustment, fullscreen viewing, and real-time audio visualization while ensuring all temporary file references are cleaned up after use.",
    category: "creative",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6)"] },
      { category: "Audio", items: ["Web Audio API", "Custom Audio Player", "Audio Visualizer", "Animated Equalizer"] },
      { category: "Video", items: ["HTML5 Video API", "HLS Streaming", "Cinematic Player"] },
      { category: "APIs", items: ["File API", "Drag & Drop API", "Fullscreen API", "Canvas API"] },
      { category: "Design", items: ["Glassmorphism", "Animated Gradients", "Dynamic Theme System", "Ambient Effects"] },
    ],
    focusAreas: [
      { label: "Immersive Multimedia Experience", icon: "🌿" },
      { label: "Premium UI/UX", icon: "🎨" },
      { label: "Privacy-First Local Playback", icon: "🔒" },
      { label: "Modular Architecture", icon: "🧩" },
    ],
    features: [
      "Multiple immersive 'Worlds' (Peace, Fantasy, Dark, Nostalgic) with ambient videos",
      "Premium music player with searchable playlists and favorites",
      "Privacy-first local media player with drag-and-drop (no upload)",
      "Real-time audio visualization and animated equalizer",
      "Cinematic fullscreen video playback with keyboard shortcuts",
      "Playlist management, shuffle, loop, and playback speed controls",
      "Dynamic theme system with smooth page transitions",
      "Complete entertainment hub running entirely in the browser",
    ],
    icon: "🕊️",
    color: "#06b6d4",
    gradient: "from-cyan-500 via-teal-500 to-emerald-500",
    gallery: [
      { src: "/images/projects/peace-life/library v11.png", alt: "Peace Life premium music player interface", type: "screenshot" },
      { src: "/images/projects/peace-life/peace.png", alt: "Peace Life immersive ambient world view", type: "screenshot" },
      { src: "/images/projects/peace-life/peace1.png", alt: "Peace Life cinematic video player in fullscreen", type: "screenshot" },
      { src: "/images/projects/peace-life/peace2.png", alt: "Peace Life privacy first local media player", type: "screenshot" },
    ],
    coverImage: "/images/projects/peace-life/cover.jpg",
    demoUrl: "https://fadingsanctum.github.io/peacesim.v2/",
    status: "completed",
  },
  {
    id: "architect-system",
    name: "SOLO LEVELING [ARCHITECT SYSTEM]",
    tagline: "A futuristic Solo Leveling-inspired web application that recreates an interactive Hunter System with authentication, player progression, profiles, quests, rankings, statistics, and an administrator dashboard inside a highly immersive sci-fi interface.",
    description: "Architect System is an advanced frontend web application inspired by the 'System' concept from Solo Leveling. It recreates the feeling of interacting with a futuristic AI operating system where users become Hunters and progress through ranks, quests, achievements, and statistics — complete with a cinematic initialization sequence and admin control panel.",
    longDescription:
      "Architect System is an advanced frontend web application inspired by the 'System' concept from Solo Leveling. Instead of being a traditional dashboard, it recreates the feeling of interacting with a futuristic AI operating system where users become Hunters and progress through ranks, quests, achievements, and statistics.\n\nThe project begins with a cinematic system initialization screen before guiding users through a Hunter Gateway for login and account creation. Once authenticated, users enter a feature-rich dashboard containing player information, experience tracking, progression systems, notifications, level-up effects, navigation panels, system alerts, and various RPG-inspired interface components.\n\nA dedicated Hunter Profile page displays user information with animated UI elements and futuristic styling, while a powerful Administrator Control Panel provides management tools, statistics, configurable sections, and administrative controls within the same immersive interface. Across every page, the project emphasizes holographic aesthetics, glowing cyberpunk visuals, animated overlays, scanlines, grid effects, glass panels, and responsive layouts.",
    category: "creative",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6)"] },
      { category: "Typography", items: ["Orbitron", "Rajdhani", "Share Tech Mono"] },
      { category: "Design", items: ["Cyberpunk UI", "Glassmorphism", "Holographic Effects", "Scanlines & Grid Overlays"] },
    ],
    focusAreas: [
      { label: "RPG-Style Progression", icon: "⚔️" },
      { label: "Hunter System Recreation", icon: "👤" },
      { label: "Gamified Interaction", icon: "🎮" },
      { label: "Premium Cyberpunk UI", icon: "🎨" },
    ],
    features: [
      "Cinematic system initialization screen",
      "Hunter Gateway login and registration system",
      "Full-featured dashboard with XP tracking and level progression",
      "Hunter Profile page with animated UI elements",
      "Administrator Control Panel with management tools",
      "Notification system with system alerts",
      "Level-up animations and achievement display",
      "Holographic cyberpunk aesthetics with scanlines and grid effects",
    ],
    icon: "⚡",
    color: "#00d4ff",
    gradient: "from-cyan-400 via-blue-500 to-purple-600",
    gallery: [
      { src: "/images/projects/architect-system/solo v2.png", alt: "Solo Leveling Architect System cinematic initialization", type: "screenshot" },
      { src: "/images/projects/architect-system/solo v21.png", alt: "Solo Leveling Hunter dashboard with XP tracking", type: "screenshot" },
      { src: "/images/projects/architect-system/solo v22.png", alt: "Solo Leveling Administrator Control Panel", type: "screenshot" },
    ],
    coverImage: "/images/projects/architect-system/cover.jpg",
    demoUrl: "https://fadingsanctum.github.io/sololeveling.v2/",
    status: "in progress",
  },
  {
    id: "nuvix-academy",
    name: "NUVIX ACADEMY",
    tagline: "Nuvix Academy is a modern interactive coding education platform that combines structured learning paths, hands-on coding playgrounds, quizzes, progress tracking, and a premium user experience to help learners master programming through practical learning.",
    description: "Nuvix Academy is a full-featured frontend learning platform built with React and TypeScript. It recreates the feeling of a professional online academy where learners progress through structured learning tracks, interactive lessons, coding exercises, quizzes, and personalized progress monitoring — all within a polished, production-ready interface.",
    longDescription:
      "Nuvix Academy is a full-featured frontend learning platform built to deliver an engaging and immersive programming education experience. Instead of functioning as a simple course website, it recreates the feeling of a professional online academy where learners progress through structured learning tracks, interactive lessons, practical coding exercises, quizzes, and personalized progress monitoring.\n\nThe platform organizes educational content into dedicated programming courses while providing detailed lesson navigation, markdown-powered content rendering, integrated coding playgrounds, quiz assessments, completion tracking, and persistent learning progress. Every learning module is designed to encourage active participation rather than passive video consumption.\n\nBeyond the learning system itself, the project includes customizable themes, user settings, animated transitions, premium navigation, custom cursors, responsive layouts, reusable React components, and modern motion effects. The application follows a scalable React architecture by separating components, hooks, utilities, course data, settings, themes, and progress management into independent modules, making it easy to expand with new programming languages, lessons, quizzes, or interactive tools in the future.",
    category: "developer",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["React", "TypeScript", "HTML5", "CSS3", "Vite"] },
      { category: "UI & Design", items: ["Tailwind CSS", "Framer Motion", "Lucide React", "React Markdown", "Glassmorphism", "Custom Cursor", "Dark Theme Support", "Responsive Design"] },
      { category: "Learning System", items: ["Structured Programming Courses", "Lesson Viewer", "Course Navigation", "Markdown Lesson Rendering", "Course Progress Tracking", "Completion Management"] },
      { category: "Interactive Features", items: ["Live Coding Playground", "Quiz System", "Code Practice Environment", "Interactive Learning Experience"] },
      { category: "Architecture", items: ["Component-Based Design", "Custom React Hooks", "Modular Data Structure", "Scalable Folder Organization"] },
    ],
    focusAreas: [
      { label: "Interactive Learning", icon: "💻" },
      { label: "Structured Educational Content", icon: "📚" },
      { label: "Progress Tracking & Achievements", icon: "📈" },
      { label: "Premium Academy Experience", icon: "🎨" },
    ],
    features: [
      "Structured programming courses with detailed lesson navigation and learning tracks",
      "Integrated live coding playground for hands-on practice and exercises",
      "Quiz system with assessments and completion tracking",
      "Markdown-powered lesson content rendering with course progress tracking",
      "Customizable themes with dark mode support and smooth transitions",
      "Persistent learning progress and achievement management",
      "Premium UI with custom cursor, glassmorphism, and motion animations",
      "Scalable React architecture with modular components and custom hooks",
    ],
    icon: "🎓",
    color: "#8b5cf6",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    gallery: [
      { src: "/images/projects/nuvix-academy/image1.png", alt: "Nuvix Academy course listing and learning tracks", type: "screenshot" },
      { src: "/images/projects/nuvix-academy/image2.png", alt: "Nuvix Academy interactive lesson viewer with markdown content", type: "screenshot" },
      { src: "/images/projects/nuvix-academy/image3.png", alt: "Nuvix Academy live coding playground and quiz system", type: "screenshot" },
    ],
    coverImage: "/images/projects/nuvix-academy/cover.svg",
    demoUrl: "https://nuvixacademyin.vercel.app/",
    status: "newly added",
  },
  {
    id: "soft-body-blob",
    name: "SOFT BODY BLOB",
    tagline: "An interactive browser-based soft-body physics simulation where a living blob reacts realistically to user interactions through dynamic deformation, emotions, procedural animation, and customizable visual themes.",
    description: "Soft Body Blob is an interactive physics sandbox built entirely with HTML5 Canvas and Vanilla JavaScript that recreates the behavior of a soft, elastic creature using real-time physics simulation — with Verlet integration, spring constraints, volume preservation, and procedural rendering — all inside a single optimized HTML file.",
    longDescription:
      "Soft Body Blob is an interactive physics sandbox built entirely with HTML5 Canvas and Vanilla JavaScript that recreates the behavior of a soft, elastic creature using real-time physics simulation. Rather than relying on pre-made animation libraries or game engines, the blob is generated from interconnected physics points and spring constraints that continuously simulate stretching, squashing, bouncing, and volume preservation.\n\nUsers can poke, grab, stretch, throw, and interact with the blob naturally using either a mouse or touch controls. Every interaction produces physically accurate deformations, ripple shockwaves, emotional facial expressions, breathing animations, and realistic recovery behavior, making the creature feel alive rather than simply animated.\n\nThe project also includes multiple visual themes, dynamic lighting, procedural gradients, facial animation, responsive rendering, mobile support, and a polished minimalist interface. Everything runs entirely inside a single HTML file while maintaining smooth real-time performance through an optimized animation loop and custom-built physics engine.",
    category: "creative",
    platforms: ["web"],
    type: "web",
    technologies: [
      { category: "Frontend", items: ["HTML5", "CSS3", "Vanilla JavaScript (ES6)"] },
      { category: "Graphics", items: ["HTML5 Canvas API", "Path2D Rendering", "Radial Gradients", "Dynamic Lighting", "Procedural Blob Rendering", "Bezier Curves"] },
      { category: "Physics Engine", items: ["Verlet Integration", "Spring Constraint System", "Volume Preservation", "Collision Detection", "Soft Body Simulation"] },
      { category: "Interaction", items: ["Pointer Events", "Touch Events", "Drag & Stretch", "Grab Physics", "Throw Mechanics"] },
      { category: "Emotion System", items: ["Idle", "Happy", "Surprised", "Sad", "Pain", "Angry"] },
    ],
    focusAreas: [
      { label: "Real-Time Physics Simulation", icon: "🧬" },
      { label: "Interactive Creature Behavior", icon: "🖱" },
      { label: "Dynamic Emotional Expressions", icon: "😊" },
      { label: "Procedural Graphics Rendering", icon: "🎨" },
    ],
    features: [
      "Real-time soft-body physics with Verlet integration and spring constraints",
      "Click to poke, drag to stretch, grab and throw the blob",
      "Six emotional states with dynamic facial expression animation",
      "Procedural deformation, shockwave ripples, and breathing animation",
      "Multiple visual themes with dynamic lighting and gradients",
      "Touch support and responsive layout for desktop and mobile",
      "Single-file implementation with zero external dependencies",
      "Optimized animation loop using requestAnimationFrame",
    ],
    icon: "🫧",
    color: "#f472b6",
    gradient: "from-pink-400 via-rose-400 to-purple-500",
    gallery: [
      { src: "/images/projects/soft-body-blob/blob1.png", alt: "Soft Body Blob idle state with breathing animation", type: "screenshot" },
      { src: "/images/projects/soft-body-blob/blob2.png", alt: "Soft Body Blob being stretched and deformed", type: "screenshot" },
      { src: "/images/projects/soft-body-blob/blob3.png", alt: "Soft Body Blob happy emotional expression", type: "screenshot" },
      { src: "/images/projects/soft-body-blob/blob4.png", alt: "Soft Body Blob with different visual theme applied", type: "screenshot" },
      { src: "/images/projects/soft-body-blob/blob5.png", alt: "Soft Body Blob procedural deformation and ripple effects", type: "screenshot" },
      { src: "/images/projects/soft-body-blob/blob6.png", alt: "Soft Body Blob physics simulation interactions", type: "screenshot" },
    ],
    coverImage: "/images/projects/soft-body-blob/cover.png",
    demoUrl: "https://fadingsanctum.github.io/blob.app/",
    status: "boredom",
  },
  {
    id: "viper-player",
    name: "VIPER PLAYER",
    tagline: "A modern cross-platform desktop media player built with Electron, featuring high-performance video and audio playback, playlist management, subtitle support, keyboard shortcuts, customizable settings, and native desktop integration.",
    description: "Viper Player is a production-oriented desktop media player built with Electron that combines high-performance video and audio playback with playlist management, subtitle support, keyboard shortcuts, customizable settings, and native desktop integration across Windows, macOS, and Linux.",
    longDescription:
      "Viper Player is a production-oriented desktop media player designed to provide a clean, fast, and feature-rich multimedia experience across Windows, macOS, and Linux. Rather than acting as a simple wrapper around HTML5 media playback, the application combines Electron's desktop capabilities with a modular JavaScript architecture to deliver functionality commonly found in professional media players.\n\nThe application supports local audio and video playback through a responsive interface featuring drag-and-drop importing, playlist management, playback controls, subtitle rendering, volume and playback speed adjustments, keyboard shortcuts, loop and shuffle modes, and configurable user preferences. Native Electron menus, IPC communication, custom title bars, and desktop window controls create an experience that feels like a true desktop application instead of a browser window.\n\nInternally, the project separates the main Electron process, renderer process, media engine, settings management, updater, playlists, subtitle engine, keyboard handling, and playback controls into independent modules. Combined with FFmpeg integration, automatic updates, and multi-platform packaging, the project demonstrates a scalable desktop software architecture suitable for continued development and feature expansion.",
    category: "media",
    platforms: ["windows", "mac", "linux"],
    type: "software",
    latestVersion: "1.0.0",
    size: "~85 MB",
    license: "MIT",
    downloads: 0,
    technologies: [
      { category: "Desktop Framework", items: ["Electron", "Electron Builder", "Electron Updater"] },
      { category: "Frontend", items: ["HTML5", "CSS3", "Vanilla JavaScript (ES6)"] },
      { category: "Desktop Process", items: ["Node.js", "Electron Main Process", "IPC Communication", "Preload Scripts"] },
      { category: "Media Engine", items: ["HTML5 Video & Audio", "FFmpeg", "ffmpeg-static", "fluent-ffmpeg"] },
      { category: "Playback Features", items: ["Video & Audio Playback", "Seek Controls", "Playback Speed", "Volume Control", "Loop & Shuffle", "Drag & Drop Loading"] },
      { category: "Playlist System", items: ["Playlist Creation", "Navigation", "Saving", "Reordering", "Drag & Drop Management"] },
      { category: "Subtitle System", items: ["External Subtitle Loading", "Subtitle Rendering", "Position & Size Control", "Delay Synchronization", "Track Selection"] },
      { category: "Native Features", items: ["Custom Title Bar", "Native Window Controls", "Auto Updates", "GitHub Release Integration", "Multi-platform Packaging"] },
    ],
    focusAreas: [
      { label: "Professional Desktop Media Playback", icon: "🎬" },
      { label: "Audio & Video Support", icon: "🎵" },
      { label: "Subtitle Handling", icon: "📝" },
      { label: "Scalable Electron Architecture", icon: "🖥️" },
    ],
    features: [
      "High-performance video and audio playback with HTML5 Media Engine",
      "Drag-and-drop media importing and playlist management",
      "External subtitle loading with position, size, and delay controls",
      "Custom title bar, native window controls, and context menus",
      "Keyboard shortcuts for full playback control",
      "FFmpeg integration for advanced media processing",
      "Auto updates via GitHub Releases",
      "Multi-platform packaging for Windows, macOS, and Linux",
    ],
    icon: "🎬",
    color: "#22d3ee",
    gradient: "from-cyan-500 via-teal-500 to-emerald-500",
    gallery: [
      { src: "/images/projects/viper-player/player 1.png", alt: "Viper Player main interface with media playback controls", type: "screenshot" },
      { src: "/images/projects/viper-player/viper 2.png", alt: "Viper Player playlist management view", type: "screenshot" },
      { src: "/images/projects/viper-player/player 3.png", alt: "Viper Player settings and subtitle configuration", type: "screenshot" },
    ],
    coverImage: "/images/projects/viper-player/cover.ico",
    downloadUrl: "https://github.com/fadingsanctum/viper-player/releases/download/v1.0.1/Viper.Player.Setup.1.0.1.exe",
    status: "constant updates",
  },
  {
    id: "mikasa-ai",
    name: "MIKASA AI",
    tagline: "An intelligent desktop voice assistant that combines conversational AI, long-term memory, voice interaction, desktop integration, and local data persistence into a modern cross-platform application designed to function as a personalized AI companion.",
    description: "Mikasa AI is an advanced desktop AI assistant built with Electron, React, and TypeScript that combines conversational AI with long-term memory, voice interaction, and native desktop integration into a persistent AI companion capable of remembering conversations, responding naturally, and serving as a foundation for future automation capabilities.",
    longDescription:
      "Mikasa AI is an advanced desktop AI assistant built to provide a natural conversational experience through voice interaction, contextual memory, and intelligent desktop integration. Rather than functioning as a simple chatbot interface, the application is designed as a persistent AI companion capable of remembering conversations, responding naturally, managing user interactions, and serving as a foundation for future automation capabilities.\n\nThe application combines a modern desktop interface with real-time AI conversations, persistent memory storage, speech-based interaction, configurable settings, and local database management. Unlike browser-only AI interfaces, Mikasa AI leverages native desktop capabilities through Electron, allowing deeper operating system integration while maintaining a polished and responsive user experience.\n\nOne of the project's strongest architectural aspects is its separation of the Electron process, frontend interface, AI communication layer, memory system, database management, application configuration, and desktop services into modular components. This allows the assistant to scale naturally as new capabilities such as automation, plugins, workflow execution, system control, or agentic behavior are introduced in future versions.\n\nEven in its current Early Access stage, the project already demonstrates the foundations of a production-oriented AI desktop ecosystem rather than a proof-of-concept chatbot.",
    category: "ai",
    platforms: ["windows", "mac", "linux"],
    type: "software",
    latestVersion: "1.0.0",
    size: "~120 MB",
    license: "MIT",
    downloads: 0,
    technologies: [
      { category: "Desktop Framework", items: ["Electron", "Electron Builder", "Node.js"] },
      { category: "Frontend", items: ["React", "TypeScript", "HTML5", "CSS3", "Vite"] },
      { category: "Styling", items: ["Tailwind CSS", "Glassmorphism", "Dark Theme", "Animated Interface", "Custom Components"] },
      { category: "Artificial Intelligence", items: ["Conversational AI", "Context Management", "Long-Term Memory System", "Prompt Management", "AI Conversation Pipeline"] },
      { category: "Voice Features", items: ["Voice Interaction", "Speech Processing", "AI Voice Responses", "Real-Time Conversation Flow", "Voice Command Foundation"] },
      { category: "Memory System", items: ["Persistent User Memory", "Conversation History", "Context Storage", "Long-Term Memory Database", "SQLite via better-sqlite3"] },
      { category: "Desktop Features", items: ["Electron IPC", "Native Window Management", "Local File Access", "Application Configuration", "Windows Packaging"] },
    ],
    focusAreas: [
      { label: "Personalized AI Desktop Assistant", icon: "🤖" },
      { label: "Natural Voice Interaction", icon: "🎤" },
      { label: "Long-Term Conversational Memory", icon: "🧠" },
      { label: "Native Desktop AI Experience", icon: "🖥️" },
      { label: "Scalable AI Software Architecture", icon: "⚡" },
    ],
    features: [
      "Real-time conversational AI with natural language understanding",
      "Persistent long-term memory using local SQLite database",
      "Voice interaction with speech processing and AI voice responses",
      "Modern desktop interface with glassmorphism and dark theme",
      "Conversation history and context management across sessions",
      "Modular architecture separating AI, memory, voice, and desktop layers",
      "Cross-platform packaging for Windows, macOS, and Linux",
      "Settings panel with configurable user preferences",
    ],
    icon: "🤖",
    color: "#a78bfa",
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
    gallery: [
      { src: "/images/projects/mikasa-ai/AI 1.png", alt: "Mikasa AI conversation interface with chat bubbles", type: "screenshot" },
      { src: "/images/projects/mikasa-ai/AI 2.png", alt: "Mikasa AI voice interaction and speech processing", type: "screenshot" },
      { src: "/images/projects/mikasa-ai/AI 3.png", alt: "Mikasa AI memory and context management view", type: "screenshot" },
      { src: "/images/projects/mikasa-ai/AI 4.png", alt: "Mikasa AI settings panel with user preferences", type: "screenshot" },
      { src: "/images/projects/mikasa-ai/AI 5.png", alt: "Mikasa AI desktop integration and system controls", type: "screenshot" },
      { src: "/images/projects/mikasa-ai/AI 6.png", alt: "Mikasa AI conversation history and long-term memory", type: "screenshot" },
    ],
    coverImage: "/images/projects/mikasa-ai/cover.png",
    downloadUrl: "https://github.com/fadingsanctum/mikasa.ai/releases/download/v1.0.0/Mikasa.AI.Setup.exe",
    status: "early access",
  },
];

export const categories: { id: ProjectCategory; label: string }[] = [
  { id: "ai", label: "AI" },
  { id: "media", label: "Media" },
  { id: "utilities", label: "Utilities" },
  { id: "creative", label: "Creative" },
  { id: "developer", label: "Developer" },
  { id: "productivity", label: "Productivity" },
];

export const loadingMessages = [
  "Compiling pixels...",
  "Feeding the hamsters...",
  "Convincing electrons to cooperate...",
  "Loading awesomeness... please wait...",
  "Making everything look pretty...",
  "Brewing coffee for the servers...",
  "Consulting the design gods...",
  "Optimizing your experience (we care)...",
  "Untangling the CSS spaghetti...",
  "Polishing pixels one by one...",
  "Count to 10. We'll be right here.",
  "Checking if this button does anything...",
  "Reticulating splines...",
  "Almost there. Probably.",
  "Hold on, we're adding more soul...",
  "67% complete. We made that number up.",
  "Loading... (we put this here so you'd look busy)",
  "Downloading more RAM... just kidding.",
  "Spinning up the quantum processor...",
  "This loading screen costs more than your coffee.",
];

export const funnyFooters = [
  "Made with ❤️ and questionable life choices.",
  "If you're reading this, you've scrolled too far. But we're glad you're here.",
  "This website survived approximately 47 redesigns.",
  "Coffee consumed: enough to concern medical professionals.",
  "We tested this. Mostly.",
  "Achievement unlocked: you reached the footer.",
  "No pixels were harmed in the making of this website.",
  "This animation cost three hours of debugging.",
  "Built by humans who occasionally sleep.",
  "If you liked this, tell your friends. If you didn't, tell us (gently).",
  "Open source. Open mind. Open... something else that starts with 'O'.",
  "Still faster than your corporate VPN.",
  "Zero subscriptions. One existence crisis.",
  "We put the 'soul' in SOUL Labs. (We had to say it at least once.)",
  "This footer brought to you by caffeine and spite.",
];

export const funnySearchMessages = [
  "Searching through the codebase... (it's messy in here)",
  "Ctrl+K is the new Ctrl+S. You're welcome.",
  "Looking for that thing you forget the name of...",
  "Searching... if nothing shows up, try typing something else.",
  "We found nothing. But the journey was beautiful.",
  "No results. Have you considered clicking 'Browse All' instead?",
  "Search complete. Results: 0. Sadness: 100.",
  "We searched everywhere. Even under the rug.",
  "Your search returned nothing. Honestly, same.",
  "No results found. Tell us what you're looking for, we'll build it.",
];

export const funnyCopyMessages = [
  "Copied! 📋",
  "Copied. Your clipboard has been kidnapped.",
  "Text captured. It's ours now.",
  "Successfully duplicated into the void.",
  "It's in your clipboard. Use this power wisely.",
  "Copied! That was easier than expected.",
  "Consider it copied. We made sure.",
  "Done. Your clipboard feels important now.",
];
