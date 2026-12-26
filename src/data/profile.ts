export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  problem: string;
  implementation: string;
  achievements: string[];
  technologies: string[];
  github: string;
  live?: string;
}

export interface SkillGroup {
  category:
    | "Programming Languages"
    | "Backend Development"
    | "Frontend Development"
    | "Databases"
    | "Cloud & DevOps"
    | "AI & Machine Learning"
    | "Computer Science Fundamentals"
    | "Developer Tools";
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
  coursework: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
}

export interface Profile {
  fullName: string;
  shortName: string;
  headline: string;
  status: string;
  university: string;
  degree: string;
  cgpa: string;
  primaryLanguage: string;
  location: string;
  email: string;
  resumeNote: string;
  summary: string;
  skills: SkillGroup[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  languages: { name: string; proficiency: string }[];
  socials: {
    github: string;
    linkedin: string;
    portfolio: string;
  };
}

export const profileData: Profile = {
  fullName: "Bhavana Tarun Bala Anjani Kartikeya",
  shortName: "Kartikeya",
  headline: "Software Engineering | Backend Development | Cloud & DevOps",
  status: "Open to Internship Opportunities",
  university: "KL University",
  degree: "B.Tech Computer Science and Engineering",
  cgpa: "9.81/10",
  primaryLanguage: "Java",
  location: "Andhra Pradesh, India",
  email: "bhavanataruntarun@gmail.com",
  resumeNote: "Use Print / Save PDF on this page to export a clean copy, or upload a finalized PDF to public/resume.pdf.",
  summary:
    "B.Tech Computer Science and Engineering student at KL University (9.81/10 CGPA) working primarily in Java, Python, and TypeScript. I build structured backend APIs, algorithmic systems, multi-tenant database architectures, cloud scheduling simulations, and practical machine learning applications with clean local reproducibility.",
  skills: [
    {
      category: "Programming Languages",
      items: ["Java", "Python", "TypeScript", "JavaScript", "C", "SQL"],
    },
    {
      category: "Backend Development",
      items: [
        "Spring Boot 3",
        "Spring Data JPA / Hibernate",
        "Django 5 & DRF",
        "FastAPI",
        "Flask",
        "Node.js & Express",
        "REST APIs",
        "JWT Authentication",
      ],
    },
    {
      category: "Frontend Development",
      items: ["React 18/19", "Next.js 15", "Vite", "Tailwind CSS v4", "Three.js", "Recharts"],
    },
    {
      category: "Databases",
      items: [
        "PostgreSQL 16 (Row-Level Security)",
        "MongoDB",
        "SQLite",
        "H2",
        "Redis",
        "IndexedDB",
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "Docker",
        "Docker Compose",
        "Nginx",
        "Celery & Celery Beat",
        "Vercel",
        "Render",
        "GitHub Actions (basics)",
      ],
    },
    {
      category: "AI & Machine Learning",
      items: [
        "scikit-learn",
        "XGBoost",
        "SHAP",
        "SciPy",
        "NumPy",
        "Pandas",
        "Signal Processing (FFT)",
      ],
    },
    {
      category: "Computer Science Fundamentals",
      items: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Graph & Network Flow Algorithms",
        "Dynamic Programming",
        "NP-Completeness & SAT Solvers",
        "Discrete Mathematics",
      ],
    },
    {
      category: "Developer Tools",
      items: ["Git", "GitHub", "Maven", "pytest", "Postman", "Swagger / OpenAPI", "VS Code", "IntelliJ IDEA"],
    },
  ],
  projects: [
    {
      id: "finserve-dsa",
      title: "FinServe-DSA",
      category: "Java Backend · Algorithms",
      problem:
        "Bridges advanced algorithms with financial transaction monitoring, memo signature scanning, and routing optimization through interactive visualizations.",
      implementation:
        "Spring Boot 3 REST backend paired with a React 19/TypeScript frontend organizing algorithmic engines across 7 modular Java packages.",
      achievements: [
        "Implemented 30+ algorithms including Dinic, Edmonds-Karp, Aho-Corasick, SA-IS suffix arrays, Bitmask DP, Miller-Rabin, Blelloch scan, and 3-SAT.",
        "Configured H2 (MySQL compatibility mode) and proxied Vite endpoints for zero-setup local reproducibility.",
      ],
      technologies: ["Java", "Spring Boot 3", "Spring Data JPA", "H2", "React 19", "TypeScript", "Tailwind CSS"],
      github: "https://github.com/tarunkartikeya/FinServe-DSA",
    },
    {
      id: "teamflow",
      title: "TeamFlow",
      category: "Multi-Tenant SaaS · Security",
      problem:
        "Prevents cross-tenant data leakage and quota race conditions in multi-tenant B2B SaaS platforms with async jobs and subscription billing.",
      implementation:
        "Django 5 + DRF backend with PostgreSQL 16 kernel isolation, Celery/Redis background workers, Stripe webhooks, Docker Compose, and React 18 UI.",
      achievements: [
        "Enforces FORCE ROW LEVEL SECURITY across all 13 tenant-owned tables (4 CRUD policies each) using invoker-scoped transaction-local context.",
        "Includes automated RLS policy inventory verification (test_rls_inventory.py) and a 10-thread concurrency quota competition test.",
      ],
      technologies: ["Django 5", "PostgreSQL 16", "Celery", "Redis", "Docker", "Stripe", "React 18"],
      github: "https://github.com/tarunkartikeya/TeamFlow",
      live: "https://teamflow-seven-rho.vercel.app/",
    },
    {
      id: "spotbatch-cloud-simulator",
      title: "SpotBatch-Cloud-Simulator",
      category: "Cloud Computing · Systems",
      problem:
        "Models batch workload scheduling on preemptible Spot VMs versus On-Demand VMs without requiring paid cloud infrastructure.",
      implementation:
        "FastAPI + SQLAlchemy 2.0 discrete-event simulator with a deterministic seeded virtual clock and a 12-view React 19/TypeScript console.",
      achievements: [
        "Implemented 5 distinct scheduling strategies: FCFS, SJF, Priority, Cost-Optimized, and Hybrid Spot + On-Demand escalation.",
        "Supports periodic checkpointing, preemption rollback recovery, lost-work accounting, CSV/JSON exports, and 5 pytest test modules.",
      ],
      technologies: ["FastAPI", "SQLAlchemy 2.0", "Pydantic v2", "SQLite", "React 19", "TypeScript", "Recharts"],
      github: "https://github.com/tarunkartikeya/SpotBatch-Cloud-Simulator",
    },
    {
      id: "loopdoctor-ai",
      title: "LoopDoctor-AI",
      category: "AI/ML · Embedded Systems",
      problem:
        "Enables hardware-free simulation and oscillation diagnosis of closed-loop DC motor PID control systems with explainable diagnostics.",
      implementation:
        "50 Hz coupled electro-mechanical ODE engine, 23-endpoint Flask API, offline-bundled Three.js 3D digital twin, and C PID reference firmware.",
      achievements: [
        "Combines Butterworth filtering, windowed FFT, 9 extracted features, Random Forest classification, rule-based baseline comparison, and safety gating.",
        "Recorded 1.0000 test macro-F1 vs 0.8711 baseline across 180 held-out simulated samples (3 trained classes) at 0.1874 ms average inference latency.",
      ],
      technologies: ["Python", "Flask", "scikit-learn", "SciPy", "Three.js", "Chart.js", "STM32 C"],
      github: "https://github.com/tarunkartikeya/LoopDoctor-AI",
    },
    {
      id: "satisfybite-3sat",
      title: "SatisfyBite-3SAT",
      category: "Algorithms · TypeScript",
      problem:
        "Makes NP-complete Boolean satisfiability tangible by reducing restaurant menu and diner dietary constraints into exact 3-CNF.",
      implementation:
        "100% client-side React 19/TypeScript laboratory with Tseitin transformation, interactive step-through solver visualization, and DIMACS import/export.",
      achievements: [
        "Built 5 SAT solvers from scratch: DPLL, CDCL, WalkSAT, Max-3-SAT, and Brute-Force.",
        "Includes a Benchmark Arena, Kitchen Ticket assignment mapping, and standard .cnf formula parsing.",
      ],
      technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "DPLL / CDCL", "Tseitin 3-CNF"],
      github: "https://github.com/tarunkartikeya/SatisfyBite-3SAT",
    },
    {
      id: "algotrade",
      title: "AlgoTrade",
      category: "Java · Algorithms",
      problem:
        "Applies classical graph, sorting, and dynamic programming algorithms to financial route analysis, risk scoring, and portfolio reporting.",
      implementation:
        "Modular Java console application processing structured market CSV datasets and exporting automated PDF portfolio reports.",
      achievements: [
        "Implemented Dijkstra, Bellman-Ford, Floyd-Warshall, Knapsack, LIS, HeapSort, and MergeSort in Java.",
        "Integrates CSV ingestion with automated portfolio PDF report generation.",
      ],
      technologies: ["Java", "Graph Algorithms", "Dynamic Programming", "CSV", "PDF Reporting"],
      github: "https://github.com/tarunkartikeya/AlgoTrade",
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "KL University, Andhra Pradesh",
      year: "2025 – Present",
      score: "9.81 / 10 CGPA",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (Java)",
        "Problem Solving through C",
        "Discrete Mathematics",
        "Introduction to AI & Machine Learning",
      ],
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Sri Chakra Bhavan, Andhra Pradesh",
      year: "2023 – 2025",
      score: "98.2%",
      coursework: ["Mathematics", "Physics", "Chemistry"],
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Sri Chaitanya Olympiad School, Andhra Pradesh",
      year: "2022 – 2023",
      score: "95%",
      coursework: ["Mathematics", "General Science", "English"],
    },
  ],
  certifications: [
    { name: "Flask API Certification", issuer: "Simplilearn", date: "2025" },
    { name: "React + Vite Framework Developer", issuer: "freeCodeCamp", date: "2025" },
    { name: "Responsive Web Design", issuer: "freeCodeCamp", date: "2024" },
    { name: "API Development with .NET", issuer: "Udemy", date: "2025" },
  ],
  languages: [
    { name: "English", proficiency: "Professional" },
    { name: "Telugu", proficiency: "Native" },
    { name: "Hindi", proficiency: "Conversational" },
  ],
  socials: {
    github: "https://github.com/tarunkartikeya",
    linkedin: "https://www.linkedin.com/in/bhavana-tarun-bala-anjani-kartikeya-8124a5359/",
    portfolio: "https://mycv-umber.vercel.app/",
  },
};
