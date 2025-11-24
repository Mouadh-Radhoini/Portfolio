// Portfolio Data - Mouadh Radhoini
// All personal information, projects, skills, and content

export interface PersonalInfo {
    fullName: string;
    role: string;
    location: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    portfolio?: string;
}

export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}

export interface HeroData {
    badge: string;
    mainTitle: string;
    typingTitles: string[];
    subtitle: string;
    primaryCTA: { text: string; action: string };
    secondaryCTA: { text: string; action: string };
}

export interface AboutData {
    title: string;
    highlight: string;
    paragraphs: string[];
}

export interface SkillCategory {
    category: string;
    skills: string[];
}

export interface BentoCard {
    id: string;
    title: string;
    description: string;
    tag?: string;
    gradient: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    tech: string[];
    github?: string;
    live?: string;
    image?: string;
}

export interface Certification {
    id: string;
    title: string;
    issuer: string;
    year: string;
    status?: string;
}

export interface Testimonial {
    id: string;
    quote: string;
    author: string;
    title: string;
}

// Personal Information
export const personalInfo: PersonalInfo = {
    fullName: 'Mouadh Radhoini',
    role: 'Web Developer • Future Web Security Engineer',
    location: 'Mahdia, Tunisia',
    email: 'mouadhradhoini@gmail.com',
    phone: '+216 55 77 94 09',
    github: 'https://github.com/Mouadh-Radhoini',
    linkedin: 'https://www.linkedin.com/in/mouadh-radhoini',
    portfolio: ''
};

// Social Links
export const socialLinks: SocialLink[] = [
    {
        name: 'GitHub',
        url: 'https://github.com/Mouadh-Radhoini',
        icon: 'github'
    },
    {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/mouadh-radhoini',
        icon: 'linkedin'
    },
    {
        name: 'Email',
        url: 'mailto:mouadhradhoini@gmail.com',
        icon: 'email'
    }
];

// Hero Section
export const heroData: HeroData = {
    badge: 'Web Developer • Future Web Security Engineer',
    mainTitle: 'We build clean & modern web experiences.',
    typingTitles: [
        'Full-stack web developer',
        'Angular & Spring Boot enthusiast',
        'Future web security engineer',
        'Obsessed with clean architecture'
    ],
    subtitle: 'Final-year web development student at ISET Mahdia, focused on building performant, secure, and maintainable applications using Angular, Spring Boot, C#/.NET, and modern tooling.',
    primaryCTA: {
        text: 'View Projects',
        action: 'projects'
    },
    secondaryCTA: {
        text: 'Contact Me',
        action: 'contact'
    }
};

// About Section
export const aboutData: AboutData = {
    title: 'About Me',
    highlight: 'Who we are & how we work',
    paragraphs: [
        'We are a Tunisian web developer currently studying at ISET Mahdia, with a strong focus on clean code, solid architectures, and modern web technologies.',
        'Our main stack today is Angular, Spring Boot, and C#/.NET, with a growing interest in cybersecurity and secure application design.',
        'We focus on writing maintainable code, structuring projects with clean architecture, and thinking like real software engineers rather than students.'
    ]
};

// Skills
export const skillsData: SkillCategory[] = [
    {
        category: 'Core Stack',
        skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML / CSS / SCSS', 'Tailwind CSS']
    },
    {
        category: 'Backend & Data',
        skills: ['Java', 'Spring Boot', 'REST APIs', 'C# / .NET', 'SQL Server', 'MySQL']
    },
    {
        category: 'Tools',
        skills: ['Git & GitHub', 'Git Flow', 'Postman', 'JetBrains Rider', 'VS Code', 'npm', 'Docker (basic)']
    },
    {
        category: 'Security & Fundamentals',
        skills: ['HTTP & Networking Basics', 'Linux CLI Basics', 'Ethical Hacking Fundamentals', 'Intro to Pentesting', 'Clean Architecture & Layering']
    }
];

// Bento Grid Cards
export const bentoCards: BentoCard[] = [
    {
        id: 'inventory-system',
        title: 'Smart Inventory & Sales System',
        description: 'C#/.NET WinForms app with layered architecture (Domain, Infrastructure, UI) and SQL Server. Authentication, role-based access, and complete product/stock/sales management.',
        tag: 'Final Project',
        gradient: 'from-blue-500 to-cyan-500'
    },
    {
        id: 'web-journey',
        title: 'Web Development Journey',
        description: 'From student projects to professional-level architecture, focusing on maintainability, structure, and performance.',
        gradient: 'from-violet-500 to-purple-500'
    },
    {
        id: 'security-next',
        title: 'Security Next',
        description: 'Preparing for specializing in web security and pentesting after completing 3 years of web development at ISET Mahdia.',
        gradient: 'from-pink-500 to-rose-500'
    },
    {
        id: 'tech-stack',
        title: 'Technologies I Enjoy',
        description: 'Angular • TypeScript • Spring Boot • Java • C# • SQL • Python',
        gradient: 'from-orange-500 to-yellow-500'
    }
];

// Projects
export const projects: Project[] = [
    {
        id: 'smart-inventory',
        title: 'Smart Inventory & Sales Management System',
        description: 'Full desktop inventory & sales application using C#/.NET, SQL Server, and layered architecture. Includes authentication, product categories, stock management, sales records, and low-stock alerts.',
        tech: ['C#', '.NET', 'WinForms', 'SQL Server'],
        github: 'https://github.com/Mouadh-Radhoini/SmartInventorySystem'
    },
    {
        id: 'cyber-toolkit',
        title: 'Cybersecurity Toolkit (CLI)',
        description: 'Python command-line toolkit bundling useful networking & security utilities such as WHOIS lookup, port scanning, IP info, and more.',
        tech: ['Python', 'Networking'],
        github: ''
    },
    {
        id: 'portfolio-3d',
        title: '3D Angular Portfolio',
        description: 'Custom-built Angular portfolio with Three.js, GSAP animations, 3D intro, typewriter effect, bento grid, premium UI, and smooth transitions.',
        tech: ['Angular', 'Tailwind', 'Three.js', 'GSAP'],
        github: 'https://github.com/Mouadh-Radhoini/Portfolio'
    },
    {
        id: 'banking-app',
        title: 'Banking App (Spring Boot)',
        description: 'Educational banking application exploring accounts, transactions, REST APIs, entities, and persistence using JPA.',
        tech: ['Spring Boot', 'Java', 'JPA', 'REST'],
        github: ''
    }
];

// Certifications (replacing Experience)
export const certifications: Certification[] = [
    {
        id: 'cisco-cyber',
        title: 'Introduction to Cybersecurity',
        issuer: 'Cisco',
        year: '2024'
    },
    {
        id: 'google-it',
        title: 'IT Support Fundamentals',
        issuer: 'Google',
        year: '2024',
        status: 'In Progress'
    },
    {
        id: 'ethical-hacking',
        title: 'Complete Ethical Hacking Course',
        issuer: 'Udemy',
        year: '2024'
    },
    {
        id: 'spring-boot',
        title: 'Java & Spring Boot Fundamentals',
        issuer: 'Udemy',
        year: '2023'
    },
    {
        id: 'angular-mastery',
        title: 'Angular Zero to Mastery',
        issuer: 'Udemy',
        year: '2023'
    },
    {
        id: 'js-algorithms',
        title: 'JavaScript Algorithms & Data Structures',
        issuer: 'FreeCodeCamp',
        year: '2023'
    },
    {
        id: 'university-training',
        title: 'Networking, HTTP Basics, OS Concepts',
        issuer: 'ISET Mahdia',
        year: '2022-2024'
    }
];

// Testimonials
export const testimonials: Testimonial[] = [
    {
        id: 'professor',
        quote: 'Always pushing projects beyond the minimum requirements, with a strong focus on structure and clean code.',
        author: 'Professor',
        title: 'ISET Mahdia'
    },
    {
        id: 'classmate',
        quote: 'Very proactive, always trying to understand the "why" behind tools and architectures, not just the "how".',
        author: 'Classmate',
        title: 'ISET Mahdia'
    }
];

// Navigation Items
export const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' }
];
