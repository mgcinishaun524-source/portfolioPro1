export interface Project {
  title: string;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
  githubUrl?: string;
  demoUrl?: string;
  figmaUrl?: string;
}

export const projects: Project[] = [
  {
    title: "GMA AI-POWERED QUIZ SYSTEM",
    description: "Designed and developed an AI-powered educational assessment platform for Growing Minds Academy. The system enables teachers to generate assessments using AI, manage learners and conduct digital examinations. It features role-based access, learner PIN authentication, offline-first functionality and data synchronisation, ensuring assessments remain accessible even with limited internet connectivity. Technologies: React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Supabase, PostgreSQL, Gemini AI and IndexedDB.",
    githubUrl: "https://github.com/mgcinishaun524-source/GMA_Quiz_Offline_Online_Support.git",
    demoUrl: "https://gma-quiz-offline-online-support.vercel.app/",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "TRANSCEND TOURS — TOURISM MARKETPLACE",
    description: "Designed and developed a tourism marketplace connecting travellers with tourism service providers, focusing on Victoria Falls and surrounding destinations. The platform supports supplier registration, listing management, curated experiences and dynamic catalogue integration. Its architecture follows a commission-based marketplace model, incorporating payment processing and supplier settlement workflows. Technologies: React, TypeScript, Node.js, Supabase, PostgreSQL and modern web technologies.",
    githubUrl: "https://github.com/mgcinishaun524-source/tourwebsite.git",
    demoUrl: "https://tourwebsite-beta.vercel.app/",
    image: "https://tourwebsite-beta.vercel.app/assets/images/dest_livingstone_island_1795523625695.jpg"
  },
  {
    title: "GROWING MINDS ACADEMY WEBSITE — AUDIT & IMPROVEMENT",
    description: "Conducted a comprehensive technical audit and improvement of the Growing Minds Academy website. Identified and corrected unsupported content, improved information accuracy and addressed SEO considerations. Completed technical verification through linting, production builds and SEO testing, supported by formal documentation. Technologies: Web development, SEO, technical auditing, quality assurance and documentation.",
    githubUrl: "https://github.com/mgcinishaun524-source/growingmindsacademy.git",
    demoUrl: "https://growingmindsacademy.vercel.app/",
    image: "https://growingmindsacademy.vercel.app/src/assets/images/brand_logo.png",
    imageFit: "contain"
  },
  {
    title: "CRYPTOORG",
    description: "A cryptocurrency organization platform built with React and TypeScript, featuring modern UI/UX for crypto trading, portfolio management, and real-time market data visualization.",
    githubUrl: "https://github.com/mgcinishaun524-source/cryptoorg.git",
    demoUrl: "https://cryptoorg-nine.vercel.app/",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "H & S LUXURY HAMPERS",
    description: "Bespoke luxury e-commerce platform for curated gift hampers and floral artistry in Zimbabwe. Features a 5-step custom hamper builder, white-glove delivery scheduling, and artisanal product catalogs with real-time pricing.",
    githubUrl: "https://github.com/mgcinishaun524-source/hellenandsharon.git",
    demoUrl: "https://hands-topaz.vercel.app/",
    image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "FILD LOGISTICS",
    description: "Enterprise freight operations platform for Southern Africa (SADC) trade corridors. Features real-time shipment telemetry, interactive corridor mapping with Leaflet, multi-step freight rate calculator, and customs pre-clearance systems.",
    githubUrl: "https://github.com/mgcinishaun524-source/finalfildlogistics.git",
    demoUrl: "https://fiildlogistics.vercel.app/",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "ADOBE REBUILD",
    description: "A comprehensive rebuild of Adobe's web presence with enhanced features, modern TypeScript architecture, optimized performance, and improved user experience. Showcases cutting-edge web development best practices.",
    githubUrl: "https://github.com/mgcinishaun524-source/AdobeFinal.git",
    demoUrl: "https://adobe-final-olive.vercel.app/",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "BRAINWAVE SAAS",
    description: "A high-conversion SaaS landing page engineered with React and Tailwind CSS, featuring complex scroll-triggered micro-animations and optimized loading speeds.",
    githubUrl: "https://github.com/mgcinishaun524-source",
    figmaUrl: "https://www.figma.com/design/qFa5RBdlbDfcsNzyf0Tl8R/Brainwave.io---Landing-Page-UI-Kit---Saas-Landing-Page---Creative-App-Landing-Page--Community-?node-id=9-1780&p=f",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "LeNoir FOUNDATION",
    description: "A comprehensive NGO platform built to support community development initiatives, featuring donation systems, event management, and volunteer coordination tools.",
    githubUrl: "https://github.com/mgcinishaun524-source/lenoirfoundation.git",
    demoUrl: "https://lenoirfoundation.vercel.app/",
    image: "https://www.lenoirfoundation.com/lenoir-logo.png"
  }
];

export const skills = [
  {
    category: "FRONTEND",
    items: ["React", "JavaScript", "Tailwind CSS", "Next.js", "Three.js"]
  },
  {
    category: "BACKEND",
    items: ["Node.js", "Express", "Python", "PostgreSQL", "Firebase"]
  },
  {
    category: "TOOLS",
    items: ["Git", "Docker", "Vite", "Linux", "AWS"]
  }
];

export const experience = [
  {
    title: "FULL-STACK DEVELOPER",
    company: "UNCOMMON.ORG",
    date: "2026 - PRESENT",
    description: "Architected and developed full-stack applications including AgriLink and Brainwave. Responsible for building scalable REST APIs, designing responsive UIs, and deploying production-ready code. Focused on performance optimization, clean code architecture, and modern JavaScript frameworks."
  }
];

export const testimonials = [
  {
    name: "MUNYARADZI",
    role: "SENIOR DEVELOPER",
    company: "Tech Solutions Inc.",
    content: "Mgcini demonstrates exceptional technical prowess and an unwavering commitment to excellence. His ability to architect complex systems while maintaining clean, scalable code is truly impressive. The AgriLink project showcases his innovative approach to solving real-world problems."
  },
  {
    name: "LUNGILE",
    role: "PRODUCT MANAGER",
    company: "Digital Innovations",
    content: "Working with Mgcini has been transformative for our team. His attention to detail and deep understanding of both frontend and backend technologies enables him to bridge communication gaps between technical and non-technical stakeholders effectively."
  },
  {
    name: "RICH",
    role: "UX/UI LEAD",
    company: "Creative Agency",
    content: "Mgcini's unique combination of design sensibility and technical expertise sets him apart. He doesn't just build functional applications; he creates experiences that delight users while maintaining robust performance. His portfolio projects reflect this rare talent."
  },
  {
    name: "SIMPHIWE",
    role: "FULL-STACK DEVELOPER",
    company: "Startup Ventures",
    content: "I've collaborated with Mgcini on multiple projects, and his consistency in delivering high-quality code is remarkable. His proficiency with modern frameworks and ability to quickly adapt to new technologies makes him an invaluable team member."
  },
  {
    name: "MENELISI",
    role: "TECHNICAL ARCHITECT",
    company: "Enterprise Systems",
    content: "Mgcini's architectural thinking and problem-solving skills are beyond his years. He approaches challenges with a systematic mindset, considering scalability, security, and maintainability. His contributions to our marketplace platform were instrumental to its success."
  },
  {
    name: "THANDO",
    role: "PROJECT LEAD",
    company: "Innovation Hub",
    content: "Mgcini brings a unique blend of creativity and technical rigor to every project. His ability to translate complex requirements into elegant solutions is exceptional. The DevFlow AI and logistics platforms demonstrate his versatility and commitment to delivering impactful software."
  }
];

export const profileImage = "/profile.png";
