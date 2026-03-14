export const portfolioData = {
  personalInfo: {
    name: "Aryamukti Satria Hendrayana",
    roles: [
      "Full Stack Developer",
      "Frontend Developer",
      "Backend Developer",
      "UI / UX Designer",
      "Mobile App Developer",
      "Data Analyst"
    ],
    email: "aryamuktisatria@gmail.com",
    linkedin: "https://linkedin.com/in/aryamuktisatriahendrayana",
    github: "https://github.com/aryamuktisatria",
    whatsapp: "628562519826",
    location: "Yogyakarta"
  },
  about: {
    title: "Hi, I'm Arya",
    description: "I am a passionate Software Developer with experience in building web and mobile applications. I specialize in both frontend and backend development, creating efficient and scalable solutions.",
    profileImage: "/assets/profile.jpg", // Needs valid path
    skills: ["Fullstack Development", "UI/UX Design", "Database Management", "Problem Solving"]
  },
  skills: [
    // Frontend
    { name: "React", icon: "react", color: "#61dafb", category: "FE" },
    { name: "Next.js", icon: "nextjs", color: "#ffffff", category: "FE" },
    { name: "Vue.js", icon: "vuejs", color: "#42b883", category: "FE" },
    { name: "TypeScript", icon: "typescript", color: "#3178c6", category: "FE" },
    { name: "HTML5", icon: "html5", color: "#e34f26", category: "FE" },
    { name: "Yii", icon: "yii", color: "#008bb9", category: "FE" },
    
    // Backend
    { name: "PHP", icon: "php", color: "#777bb4", category: "BE" },
    { name: "Laravel", icon: "laravel", color: "#ff2d20", category: "BE" },
    { name: "Node.js", icon: "node-js", color: "#68a063", category: "BE" },
    { name: "Express.js", icon: "express", color: "#ffffff", category: "BE" },
    
    // Styling
    { name: "Tailwind", icon: "tailwind", color: "#38bdf8", category: "Styling" },
    { name: "Bootstrap", icon: "bootstrap", color: "#7952b3", category: "Styling" },
    { name: "MUI", icon: "mui", color: "#007fff", category: "Styling" },
    { name: "Shadcn UI", icon: "shadcn", color: "#ffffff", category: "Styling" },
    
    // Database
    { name: "MySQL", icon: "mysql", color: "#4479a1", category: "DB" },
    { name: "PostgreSQL", icon: "postgresql", color: "#336791", category: "DB" },
    
    // Tools & Others
    { name: "Git", icon: "git-alt", color: "#f14e32", category: "Tools" },
    { name: "GitHub", icon: "github", color: "#ffffff", category: "Tools" },
    { name: "GitLab", icon: "gitlab", color: "#fc6d26", category: "Tools" },
    { name: "Docker", icon: "docker", color: "#2496ed", category: "Tools" },
    { name: "WordPress", icon: "wordpress", color: "#21759b", category: "Tools" }
  ],
  experience: [
    {
      company: "GADING MAS 6 SWALAYAN",
      role: "Staff Finance",
      duration: "June 2022 - Present",
      location: "Yogyakarta",
      responsibilities: [
        "Generated monthly payroll slips for 10+ employees with 100% on-time accuracy",
        "Monitored daily employee attendance and task completion",
        "Maintained zero discrepancies in financial records"
      ],
      tech: ["Excel", "Financial Reporting"]
    },
    {
      company: "MOSLEME TOUR & TRAVEL",
      role: "Intern Landing Page Builder",
      duration: "April 2024 – May 2024",
      location: "Yogyakarta",
      responsibilities: [
        "Ensured responsive landing pages across devices",
        "Optimized SEO for lead generation",
        "Integrated social media platforms"
      ],
      tech: ["Wordpress", "Figma", "SEO"]
    },
    {
      company: "BPN Kota Yogyakarta",
      role: "Intern Web Developer",
      duration: "January 2025 – February 2025",
      location: "Yogyakarta",
      responsibilities: [
        "Designed and implemented full-stack document lending system",
        "Reduced transaction time by 75% through automation",
        "Integrated RBAC system"
      ],
      tech: ["PHP", "MySQL", "JavaScript"]
    },
    {
      company: "KKN MBKM Bina Desa",
      role: "Software Developer Intern",
      duration: "February 2025 – June 2025",
      location: "Yogyakarta",
      responsibilities: [
        "Developed Halo Bonkid WhatsApp digital service",
        "Created centralized database and admin dashboard",
        "Introduced first village-level e-government innovation"
      ],
      tech: ["PHP", "MySQL", "JavaScript", "Chatbot API"]
    },
    {
      company: "Coding Collective",
      role: "Frontend Developer Intern",
      duration: "Sept 2025 – Jan 2026",
      location: "Remote",
      responsibilities: [
        "Fixed 30+ bugs across an existing project and implemented 3 new pages (Settings, Departments, Candidates) with API fetching",
        "Created full landing pages integrated with SMTP Mailgun and Google reCAPTCHA",
        "Developed 8+ pages for the TMII website and resolved 70+ bugs",
        "Built an MRT Workload Analysis system from scratch"
      ],
      tech: ["Laravel", "Next.js", "TypeScript", "React", "API Integration"]
    }
  ],
  projects: [
    {
      title: "Project KKN - Automated Surat Chatbot",
      subtitle: "Node.js Fullstack Web App",
      description: "Project KKN is a full-stack web application built with Node.js, featuring a Tailwind-styled frontend and a JavaScript-powered interactive interface. It includes an integrated WhatsApp chatbot powered by the Baileys library, enabling users to automatically generate official letters ('surat') by chatting with the bot. Once confirmed, these letters are instantly created and available through the website. The architecture ensures secure and seamless interaction between frontend, backend, and WhatsApp, enhancing user experience and operational efficiency.",
      tech: ["Node.js", "Express.js", "Tailwind CSS", "Baileys (WhatsApp Web API)", "JavaScript"],
      images: [
          "/kkn1.png",
          "/kkn2.png",
          "/kkn3.png"
      ],
      github: "https://github.com/aryamuktisatria/Project-KKN",
      live: "https://aryamuktisatria.github.io/Project-KKN/",
      category: "Fullstack"
    },
    {
      title: "Cuacaku - Weather App for Sleman",
      subtitle: "Mobile Weather Application",
      description: "Cuacaku is a mobile weather app tailored specifically for the Sleman region. It allows users to subscribe with payments in multiple currencies to unlock full weather data for all areas in Sleman. The app supports accelerometer-based orientation features, customized time settings per location, and push notifications for weather alerts. Built with a secure architecture, it ensures safe communication between frontend and backend, and integrates offline caching and responsive design to improve user experience.",
      tech: ["Flutter", "Dart", "Bcrypt", "accelerometer", "Local Notifications"],
      images: [
          "/cuaca1.jpg",
          "/cuaca2.jpg",
          "/cuaca3.jpg"
      ],
      github: "https://github.com/aryamuktisatria/App-Mobile-Cuacaku",
      live: "https://aryamuktisatria.github.io/App-Mobile-Cuacaku/",
      category: "Android"
    },
    {
      title: "Sistem e-Buku Tanah",
      subtitle: "Web App / Land Records Management",
      description: "Sistem e-Buku Tanah is a fully functional land records management web application developed independently using PHP and MySQL. It allows for efficient CRUD operations on land ownership data with a user-friendly interface built using Bootstrap and HTML. The system has been successfully deployed and is actively used by 3 organizational divisions on a daily basis. With 0% error rates since deployment, it demonstrates high reliability, clean backend logic, and secure database interaction through server-side validation.",
      tech: ["PHP", "MySQL", "Bootstrap", "HTML", "JavaScript"],
      images: [
          "/bpn1.png",
          "/bpn2.png",
          "/bpn3.png"
      ],
      github: "https://github.com/aryamuktisatria/Sistem-eBukuTanah",
      live: "https://peminjamankantahkotayk.com/",
      category: "Fullstack"
    },
    {
      title: "Secure Notes Application",
      subtitle: "Fullstack Web App / Note-Taking App",
      description: "A secure full-stack note-taking web application built with Node.js. It features robust JWT (JSON Web Token) authentication for secure user login and access to personal notes. The application emphasizes a clear separation of frontend and backend responsibilities, with the frontend handling user interaction and the backend managing authentication, note data, and routing logic. JWT acts as a secure bridge for authenticated API communication, ensuring both simplicity and safety in user data handling.",
      tech: ["Node.js", "Express.js", "MySQL", "JWT", "Tailwind CSS"], 
      images: [
          "/notes1.png",
          "/notes2.png",
          "/notes3.png"
      ],
      github: "https://github.com/aryamuktisatria/Notes-Using-Node-JS", 
      live: "https://aryamuktisatria.github.io/Notes-Using-Node-JS/frontend/index.html",
      category: "Fullstack"
    },
    {
      title: "Explore Indonesia",
      subtitle: "Tourism Website",
      description: "Explore Indonesia is a tourism website designed to highlight the diverse beauty and culture of Indonesia. It presents information about popular tourist destinations, traditional culinary experiences, and local accommodations in a visually engaging format. The homepage features a fullscreen video background and smooth scrolling that guides visitors through each section. This project focuses on delivering a clean, user-friendly, and responsive interface to explore tourism content across Indonesia.",
      tech: ["HTML", "Bootstrap", "Vanilla JavaScript"],
      images: [
          "/indo1.png",
          "/indo2.png",
          "/indo3.png"
      ],
      github: "https://github.com/aryamuktisatria/Lomba-IOFest-Untar/tree/master",
      live: "https://aryamuktisatria.github.io/Lomba-IOFest-Untar/homepage.html",
      category: "FE"
    },
    {
      title: "Explore Jogja",
      subtitle: "Tourism Website",
      description: "Explore Jogja is a tourism website designed to showcase the beauty of Yogyakarta, Indonesia. It features various destinations, traditional cuisines, and accommodations available throughout the city. With an elegant landing page and smooth scrolling interaction, visitors are welcomed with a video background and intuitive navigation. This project emphasizes user-friendly design and aesthetic visuals.",
      tech: ["HTML", "Bootstrap", "Vanilla js"],
      images: [
          "/jogja1.png",
          "/jogja2.png",
          "/jogja3.png"
      ],
      github: "https://github.com/aryamuktisatria/Lomba-WDC",
      live: "https://aryamuktisatria.github.io/Lomba-WDC/homepage.html",
      category: "FE"
    }
  ]
};

