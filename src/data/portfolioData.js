export const TECH_STACK = [
  "Python",
  "Node.js",
  "React",
  "TypeScript",
  "JavaScript",
  "FastAPI",
  "Express",
  "Postgres",
  "MySQL",
  "Java",
  "C#",
  "Supabase",
  "HTML",
];

export const FILTER_OPTIONS = [
  "All",
  "React",
  "Node.js",
  "Python",
  "FastAPI",
  "Postgres",
  "TypeScript",
  "JavaScript",
  "Supabase",
];

export const PROJECTS = [
  {
    id: "lingua",
    title: "Lingua",
    badge: "Capstone Project",
    repoUrl: "https://github.com/alixnn02",
    demoUrl: "",
    summary:
      "Booking & itinerary system with speech recognition and language-learning tools.",
    image: "/images/lingua.jpg",
    tags: ["React", "Node.js", "FastAPI", "Postgres", "Speech Recognition"],
    highlights: [
      "Built booking and itinerary management flows with a responsive React frontend.",
      "Implemented speech-to-speech and speech-to-text translation for multilingual conversations.",
      "Added interactive language-learning tools including pronunciation practice and reading exercises.",
      "Integrated backend APIs (FastAPI & Node.js) with Postgres and automated tests for reliability.",
    ],
  },
  {
    id: "taxation",
    title: "Web App Taxation",
    badge: "Internship",
    repoUrl: "https://github.com/alixnn02",
    demoUrl: "",
    summary:
      "Full taxation web app supporting common BIR forms and filing workflows.",
    image: "/images/taxation.jpg",
    tags: ["React", "Node.js", "Express", "Postgres"],
    highlights: [
      "Supported common BIR forms and structured tax filing workflows end-to-end.",
      "Implemented responsive React and Tailwind UI components for internal web apps.",
      "Wrote unit and integration tests to improve release confidence.",
      "Collaborated through code reviews and Agile team ceremonies.",
    ],
  },
  {
    id: "school-manager",
    title: "School Activity Manager",
    badge: "Academic / Admin",
    repoUrl: "https://github.com/alixnn02",
    demoUrl: "",
    summary:
      "Student lists and school activity management tool used for administrative tasks.",
    image: "/images/school-manager.jpg",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "MySQL",
      "Python",
      "C#",
      "Java",
      "JavaScript",
    ],
    highlights: [
      "Centralized student lists and school activity scheduling for administrative workflows.",
      "Built with a typed React & TypeScript frontend backed by Node.js and MySQL.",
      "Designed modular components for fast, reliable record lookup and management.",
    ],
  },
  {
    id: "greenleenks",
    title: "GreenLeenks",
    badge: "Hackathon (DICT)",
    repoUrl: "https://github.com/alixnn02",
    demoUrl: "",
    summary:
      "A web platform connecting organizations and communities through circular economy initiatives and impact tracking.",
    image: "/images/greenleenks.jpg",
    tags: ["HTML", "JavaScript", "Supabase"],
    highlights: [
      "Connects organizations and communities through circular economy initiatives (recycling, reuse, repair) and impact tracking.",
      "Lets organizations publish initiatives, showcase environmental work, and track community contributions.",
      "Aims to make responsible consumption and community involvement easier and more accessible.",
    ],
  },
];

export const TIMELINE = [
  {
    type: "experience",
    title: "Web Development Intern",
    org: "Gamma Oracle Dimension Inc. • March 2026 – May 2026",
    badge: "Experience",
    bullets: [
      "Collaborated on frontend components and testing for internal web apps.",
      "Implemented responsive UI components using React and Tailwind.",
      "Wrote unit and integration tests to improve release confidence.",
      "Participated in code reviews and Agile team ceremonies.",
    ],
    tags: ["React", "Tailwind CSS", "Testing & QA", "Agile"],
  },
  {
    type: "experience",
    title: "Code Green Digital Solution Hackathon (DICT)",
    org: "DICT Hackathon • August 8, 2026",
    badge: "Hackathon",
    bullets: [
      "Collaborated with a team to develop GreenLeenks, a web platform promoting recycling, reuse, repair, and other circular economy initiatives.",
      "Built features for organizations to publish initiatives and track community contributions.",
      "Presented the solution as a way to help communities participate in sustainable activities.",
    ],
    tags: ["HTML", "JavaScript", "Supabase", "Team Collaboration"],
  },
  {
    type: "experience",
    title: "Capstone Project — Lingua",
    org: "STI College",
    badge: "Full-Stack Lead",
    bullets: [
      "Led full-stack implementation for Lingua — a booking system with itinerary management and speech-recognition translation.",
      "Built booking and itinerary flows with a React frontend.",
      "Implemented speech-to-speech and speech-to-text translation plus pronunciation and reading exercises.",
      "Integrated backend APIs and automated tests for reliability.",
    ],
    tags: ["React", "FastAPI", "Node.js", "Postgres", "Speech Recognition"],
  },
  {
    type: "education",
    title: "B.S. Computer Science",
    org: "STI College (Graduated)",
    badge: "Education",
    bullets: [
      "Completed Bachelor of Science in Computer Science.",
      "Capstone: Lingua — booking and itinerary system featuring speech-recognition based translation and language-learning tools.",
    ],
    tags: ["Computer Science", "Software Engineering", "Databases"],
  },
];
