import resumePdf from "./Vinay_Manmi_Resume.pdf";

// Edit all personal content, verified links, projects, skills, and achievements in this file.
export const profile = {
  name: "Vinay Manmi",
  email: "vinaymanmi08@gmail.com",
  location: "Karnataka, India",
  github: "https://github.com/vinaymanmi",
  linkedin: "https://www.linkedin.com/in/vinay-manmi-2a37a1382",
  leetcode: "https://leetcode.com/u/VinayM08/",
  leetcodeUsername: "VinayM08",
  resume: resumePdf,
  availability: "", // e.g. 'Open to Internships'. Empty hides the availability indicator.
  title: "Full Stack Developer | MERN Stack | Creative Problem Solver",
  tagline:
    "Building modern, scalable and user-focused digital experiences with clean code, thoughtful design and emerging technologies.",
};

export const heroPanels = [
  {
    id: "react",
    label: "React",
    sub: "UI Architecture",
    pos: [-3.15, 1.55, 0.35],
    rot: [0.06, 0.28, -0.02],
  },
  {
    id: "node",
    label: "Node.js",
    sub: "Backend & APIs",
    pos: [2.95, 1.75, 0.1],
    rot: [0.05, -0.3, 0.02],
  },
  {
    id: "mongo",
    label: "MongoDB",
    sub: "NoSQL Data Layer",
    pos: [-2.85, -1.05, 0.65],
    rot: [-0.08, 0.26, 0.02],
  },
  {
    id: "js",
    label: "JavaScript",
    sub: "Core ES6+ Logic",
    pos: [2.95, -0.95, 0.55],
    rot: [-0.06, -0.25, -0.02],
  },
  {
    id: "fullstack",
    label: "Full Stack Developer",
    sub: "MERN Engineering",
    pos: [-0.2, 2.55, -0.45],
    rot: [0.1, 0.04, 0],
  },
  {
    id: "learning",
    label: "Current Learning",
    sub: "Three.js • R3F • AI",
    pos: [2.25, 0.45, -0.9],
    rot: [0.02, -0.32, 0],
  },
  {
    id: "profile",
    label: "Developer Profile",
    sub: "BCA IV Sem • KLE",
    pos: [-2.35, 0.35, -0.85],
    rot: [0.02, 0.34, 0],
  },
];

export const about = [
  "I am a Bachelor of Computer Applications student with a strong interest in Full Stack Development. I enjoy transforming ideas into functional digital products using modern web technologies.",
  "My development journey focuses on strengthening my programming fundamentals, building practical projects and exploring technologies such as AI and modern web development frameworks.",
  "I believe in continuous learning, problem-solving and creating applications that provide real value to users.",
];

export const facts = {
  Interests:
    "Full stack and MERN applications, frontend and backend engineering, REST APIs, authentication, MongoDB, AI integration, data analysis, problem solving and DSA.",
  "Career goal":
    "To grow as a skilled software developer by building real-world applications, improving engineering skills and contributing to meaningful technology projects.",
};

export const skills = {
  Frontend: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "REST APIs"],
  Database: ["MongoDB"],
  Programming: ["Java", "Python"],
  Tools: ["Git", "GitHub", "VS Code", "Vite"],
  "3D & Emerging Tech": ["Three.js", "React Three Fiber", "AI Integration"],
};

// Interactive 3D Tech Ecosystem nodes (no invented skill percentages)
export const skillEcosystem = [
  {
    id: "react",
    name: "React",
    category: "Frontend",
    role: "Component-driven interactive interfaces & state orchestration",
    accent: "#00E5FF",
    position: [-2.6, 0.85, 0.4],
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    role: "Event-driven server runtime, Express APIs & scalable services",
    accent: "#008CFF",
    position: [-0.9, 1.35, -0.25],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    role: "Document-oriented persistence, schemas & aggregation pipelines",
    accent: "#00E5FF",
    position: [0.9, 1.35, -0.25],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Core Language",
    role: "Asynchronous logic, browser APIs & full-stack execution",
    accent: "#008CFF",
    position: [2.6, 0.85, 0.4],
  },
  {
    id: "python",
    name: "Python",
    category: "Programming & AI",
    role: "FastAPI backends, computer vision & ML model workflows",
    accent: "#00E5FF",
    position: [-1.85, -0.95, 0.55],
  },
  {
    id: "github",
    name: "GitHub",
    category: "Tools & Collaboration",
    role: "Version control, collaborative branching & project delivery",
    accent: "#006EFF",
    position: [0, -1.2, 0.8],
  },
  {
    id: "threejs",
    name: "Three.js",
    category: "3D & Emerging Tech",
    role: "Real-time WebGL shaders, PBR lighting & spatial interfaces",
    accent: "#00E5FF",
    position: [1.85, -0.95, 0.55],
  },
];

// Add github / live only when you have a real verified URL.
export const projects = [
  {
    id: "warirakshak",
    code: "PRJ-01 // SURVEILLANCE & SAFETY",
    title: "WariRakshak AI",
    tag: "Making Wari safer, smarter and faster. Team Ultron, Varithon 2026.",
    art: "shield",
    text: "An AI-powered solution designed to improve safety, monitoring and coordination during the Wari pilgrimage, where large numbers of devotees travel together.",
    tech: [
      "MERN Stack",
      "JavaScript",
      "Python",
      "FastAPI",
      "AI & Computer Vision",
    ],
    highlights: [
      "3D Spatial Route Telemetry",
      "Real-time Crowd Monitoring Concept",
      "Team Ultron — Varithon 2026",
    ],
    github: "https://github.com/vinaymanmi/demo-wari.git",
    live: "",
    image: "",
  },
  // {
  //   id: "budget",
  //   code: "PRJ-02 // FINTECH INTELLIGENCE",
  //   title: "AI Budget Planner",
  //   tag: "Personal budget management & AI-assisted planning",
  //   art: "chart",
  //   text: "Helps users organize income, fixed and variable expenses, savings targets and emergency funds, with AI-powered budget suggestions.",
  //   tech: ["Web Stack", "Financial Analytics", "AI Suggestions"],
  //   highlights: [
  //     "Income & Expense Allocation",
  //     "Savings & Emergency Targets",
  //     "AI-Powered Budget Insights",
  //   ],
  //   github: "",
  //   live: "",
  //   image: "",
  // },
  {
    id: "powerloom",
    code: "PRJ-03 // TEXTILE COMMERCE PLATFORM",
    title: "Powerloom Saree E-commerce",
    tag: "Powerloom saree commerce & customer enquiries",
    art: "weave",
    text: "A dedicated platform for a powerloom saree business featuring product browsing and specifications, customer enquiry forms, mobile contact, admin authentication and product management.",
    tech: ["Full Stack Web", "Admin Authentication", "Product Management"],
    highlights: [
      "Powerloom Saree Catalog",
      "Customer Enquiry & Mobile Contact",
      "Protected Admin Management",
    ],
    github: "",
    live: "",
    image: "",
  },
];

export const achievements = [
  {
    id: "innovators",
    title: "Innovators Conclave 2026",
    meta: "24–25 September 2026 · Dayananda Sagar University, Bengaluru",
    detail:
      "Participated in this regional pre-launch hackathon. Project domain: Smart Agriculture (Agri-Tech).",
    badge: "Agri-Tech Hackathon",
  },
  {
    id: "varithon",
    title: "Varithon 2026",
    meta: "Team Ultron · Project WariRakshak AI",
    detail:
      "Progressed through problem discovery and video pitch to the 24-hour hackathon stage. Theme: Making Wari Safer, Smarter & Faster.",
    badge: "24-Hour Hackathon Stage",
  },
  {
    id: "hackaithon",
    title: "HACK[AI]THON 2.0",
    meta: "Challenge: Chihuahua or Muffin?",
    detail:
      "One of 16 participants selected from 776 applicants. Built image classification using ResNet-18.",
    badge: "Top 16 / 776 Selected",
  },
  {
    id: "interkle",
    title: "Inter-KLE Coding Competitions",
    meta: "Inter-Collegiate Coding Events",
    detail:
      "Participated in inter-KLE coding competitions, sharpening algorithmic thinking under time constraints.",
    badge: "Competitive Coding",
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "KLE BCA College, Mahalingpur",
  semester: "IV Semester",
  location: "Karnataka, India",
  milestones: [
    { sem: "Sem I", focus: "Programming Logic & Computing Foundations" },
    { sem: "Sem II", focus: "Data Structures, Java & Algorithmic Thinking" },
    {
      sem: "Sem III",
      focus: "Databases, Web Engineering & Backend Fundamentals",
    },
    {
      sem: "Sem IV",
      focus: "MERN Stack, AI Integration & 3D Web Architecture",
    },
  ],
};

// Add verified internships here as { role, place, period, detail }
export const experience = [
  {
    role: "Project Development",
    place: "Personal & Team Projects",
    period: "BCA Studies",
    detail:
      "Building practical full-stack web applications including WariRakshak AI, AI Budget Planner, and a powerloom saree business platform.",
  },
  {
    role: "Hackathons & Coding Events",
    place: "College & Regional Events",
    period: "2026",
    detail:
      "Collaborative problem discovery, rapid prototyping, pitching, and software engineering under time limits.",
  },
];
