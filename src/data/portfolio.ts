import { Project, Skill, Experience } from '../types/index';

export const projects: Project[] = [
   {
    id: 1,
    title: "Ecommerce BuySellMart App",
    description: "Full-stack buy & sell marketplace built with Flutter and REST APIs, featuring product listings, authentication, and in-app chat.",
    technologies: ["Flutter", "springBoot Java", "MongoDB", "MySQL", "Firebase"],
    isPrivate: true,
  },
  {
    id: 2,
    title: "Bluetooth Keyboard Mobile Controller App",
    description: "An innovative mobile application enabling wireless device control via Bluetooth connectivity. Demonstrates advanced mobile development expertise and hardware integration capabilities using Flutter.",
    technologies: ["Flutter", "Bluetooth", "Mobile Development", "Firebase"],
    isPrivate: true,
  },

  {
    id: 4,
    title: "English Kids Learning Game",
    description: "Developed a fun educational tracing game for children with English alphabet writing practice, animated guides, voice support, and interactive learning feedback.",
    technologies: ["Flutter", "Firebase", "Animation", "UI/UX Design"],
    isPrivate: true,
  },
  

  {
    id: 5,
    title: "Admin Dashboards & Business Automation Tools",
    description: "Multiple custom-built administrative interfaces and automation solutions designed to streamline business operations and improve efficiency.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL"],
  },
];

export const skills: Skill[] = [
  {
    category: "Backend & Core Development",
    items: ["Java", "Advanced Java", "Spring Boot", "RESTful APIs", "Node.js"],
  },
  {
    category: "Frontend & Mobile",
    items: ["React.js", "TypeScript", "Flutter", "Tailwind CSS", "UI/UX Implementation"],
  },
  {
    category: "Database & Infrastructure",
    items: ["MySQL", "Firebase", "Cloud Solutions", "Database Design"],
  },
  {
    category: "Development Practices",
    items: ["Version Control (GitHub)", "Clean Code Architecture", "Agile Development", "Full-Stack Integration"],
  },
];

export const experiences: Experience[] = [
  {
    title: "Real-time Enterprise Applications",
    description: "Built scalable systems handling complex business logic and high-volume transactions",
  },
  {
    title: "Business Solutions & Admin Panels",
    description: "Developed comprehensive management systems for operational efficiency and data visualization",
  },
  {
    title: "Mobile Applications",
    description: "Created user-centric mobile experiences with Flutter for iOS and Android platforms",
  },
  {
    title: "Backend API Systems",
    description: "Designed and implemented robust RESTful APIs powering modern applications",
  },
  {
    title: "Full-Stack Integration",
    description: "Seamlessly connected frontend interfaces with powerful backend systems",
  },
];

export const whyChoosePoints = [
  {
    icon: "✓",
    title: "Proven Expertise",
    description: "1.5+ years of hands-on professional experience building enterprise-grade applications",
  },
  {
    icon: "✓",
    title: "Full-Stack Mastery",
    description: "Seamless integration of frontend, backend, and mobile technologies",
  },
  {
    icon: "✓",
    title: "Problem-Solving Mindset",
    description: "Strategic approach to complex business challenges with innovative solutions",
  },
  {
    icon: "✓",
    title: "Quality-Focused",
    description: "Commitment to clean code, scalability, and maintainability",
  },
  {
    icon: "✓",
    title: "Quick Learner",
    description: "Rapidly adapt to new technologies and market demands",
  },
  {
    icon: "✓",
    title: "Product Thinking",
    description: "Understanding business goals and translating them into technical excellence",
  },
  {
    icon: "✓",
    title: "Team Leadership",
    description: "Experience leading development initiatives and collaborating with cross-functional teams",
  },
  {
    icon: "✓",
    title: "Startup Mentality",
    description: "Agile, resourceful, and results-driven approach to every project",
  },
];

// About Me Data
export const aboutMeIntro = "Hi, I'm Sharif Shaik";

export const aboutMeParagraphs = [
  "I'm a passionate Full-Stack Software Engineer who loves turning ideas into real, scalable digital products. I enjoy building applications that solve real business problems and deliver smooth user experiences.",
  "I have hands-on experience developing web apps, mobile apps, and backend systems from scratch to production. My core stack includes Java, Spring Boot, Node.js, React, TypeScript, Flutter, and REST API development, allowing me to work across the entire product lifecycle.",
  "I focus strongly on clean code, scalable architecture, performance, and user-friendly design. I enjoy breaking down complex problems and building production-ready solutions that make a real impact. I continuously learn new technologies and work on freelance and client projects to help businesses bring their ideas to life.",
];

export const myProjects = [
  {
    title: "BuySellMart",
    description: "Full-stack buy & sell marketplace built with Flutter and REST APIs, featuring product listings, authentication, and in-app chat",
  },
  {
    title: "English Tracing Game for Children",
    description: "An educational mobile app designed to help kids learn letters and improve handwriting skills",
  },
  {
    title: "RH Public School Teacher App",
    description: "A mobile app for teachers to manage classes, subjects, and assignments digitally",
  },
  {
    title: "Remotix – Bluetooth Keyboard & Mouse",
    description: "A mobile app that connects to a computer via Bluetooth and provides keyboard, mouse, and gamepad controls inside the app",
  },
];

export const myApproachPoints = [
  {
    title: "Full-Stack",
    description: "Web, Mobile & Backend Development",
  },
  {
    title: "Production-Ready",
    description: "Scalable & Maintainable Code",
  },
  {
    title: "Real Impact",
    description: "Solutions That Solve Problems",
  },
];
