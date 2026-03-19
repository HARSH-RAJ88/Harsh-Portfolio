import { Achievement, BuildStep, ContactItem, Experience, NavItem, Project, SkillCategory } from "@/lib/types";

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "ai-systems", label: "How I Build" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" }
];

export const heroContent = {
  badge: "IIIT Guwahati CSE '26 | Open to AI, Backend, and Applied AI roles",
  headlinePrimary: "Turning real workflows",
  headlineAccent: "into usable AI software",
  description:
    "I'm a B.Tech Computer Science student who has built a multi-agent pipeline across 20+ data sources, a healthcare system that reduced manual work by 40%, and a native commerce SDK for Android. I also completed a 4-month internship at PayZoll focused on backend automation and payroll query tools.",
  snapshot: [
    {
      label: "Education",
      value: "B.Tech Computer Science, IIIT Guwahati",
      detail: "Graduating July 2026"
    },
    {
      label: "Experience",
      value: "Backend AI Intern, PayZoll",
      detail: "4-month internship in backend automation and PostgreSQL work"
    }
  ]
};

export const aboutContent = {
  title: "Growing through hands-on AI and backend work",
  description:
    "I am in the final year of B.Tech CSE at IIIT Guwahati. Most of my learning has come from building systems across data processing, healthcare workflows, commerce, and backend automation.",
  cards: [
    {
      id: "approach",
      title: "How I like to work",
      detail:
        "I do my best work when a project starts with a clear workflow problem, not just a tech idea. That usually means understanding the steps first, then building the backend and interface pieces needed to make the process simpler for the user."
    },
    {
      id: "builds",
      title: "What I have built",
      detail:
        "AI Samajh handles data from 20+ sources. Healthcare AI covers scheduling, triage, and insurance tasks and reduced manual effort by 40%. Smart Retail brings shopping into Android apps, and at PayZoll I worked on automation flows, payroll queries, and PostgreSQL-backed services."
    },
    {
      id: "next-role",
      title: "What I want next",
      detail:
        "I am looking for an AI, backend, or applied engineering role where I can keep learning from a strong team and contribute to product features that go all the way from API logic to the user experience."
    }
  ]
};

export const experience: Experience = {
  company: "PayZoll",
  role: "Backend AI Developer Intern",
  duration: "Mar 2025 - Jun 2025",
  location: "Remote",
  summary:
    "Worked on backend automation workflows, payroll query handling, and PostgreSQL-based reporting during a 4-month internship at PayZoll.",
  impact: [
    "Developed backend automation workflows using Python and APIs to streamline internal content generation and support processes.",
    "Implemented chat-based query handling for payroll information, reducing manual support effort and improving response time.",
    "Worked with PostgreSQL for structured data storage, querying, and reporting."
  ],
  technologies: ["Python", "FastAPI", "REST APIs", "PostgreSQL"]
};

export const featuredProject: Project = {
  name: "Smart Retail",
  tag: "Native Android Commerce SDK",
  period: "Mar 2026",
  description:
    "A native commerce SDK for Android that keeps shopping inside the app instead of pushing users through external web redirects.",
  outcomes: [
    "Built a native commerce SDK that lets any Android app launch an in-app shopping overlay through a single integration.",
    "Designed an SDUI renderer so merchants can update product layouts from backend configuration.",
    "Developed a FastAPI merchant backend for catalog, order management, and UPI deep-link payments.",
    "Kept the SDK stateless so merchant systems retain ownership of user and transaction data."
  ],
  tech: ["Android Jetpack", "React Native", "FastAPI (Python)", "SDUI", "UPI Deep Links"],
  github: "https://github.com/HARSH-RAJ88/Smart_Retail",
  demo: "https://youtube.com/shorts/WTMJ4ouFlCk",
  demoLabel: "Watch Demo",
  flow: ["Feed", "Product", "Address", "Checkout", "Payment", "Success"],
  codeSnippet: 'CommerceSDK.launch(productId = "SKU_12345")'
};

export const projects: Project[] = [
  {
    name: "AI Samajh",
    tag: "Multi-Agent Data Pipeline",
    period: "Feb 2026 - Present",
    description:
      "A data processing system that turns multi-source inputs into dashboard-ready outputs through FastAPI services and modular agent workflows.",
    outcomes: [
      "Built automated pipelines for data mining, extraction, cleaning, and transformation across 20+ structured and unstructured sources.",
      "Built scalable FastAPI services to manage secure API integrations for processing pipelines across multiple agents.",
      "Designed modular multi-agent workflows for extraction, summarization, localization, validation, and monitoring."
    ],
    tech: ["Python", "FastAPI", "GCP", "ETL Pipelines", "Multi-Agent Systems", "API Integrations"],
    demo: "https://ai-samajh.vercel.app/",
    demoLabel: "Visit App"
  },
  {
    name: "Healthcare AI",
    tag: "Healthcare Workflow Automation",
    period: "Oct 2025 - Dec 2025",
    description:
      "A healthcare assistant for scheduling, triage, insurance verification, and workflow monitoring with retrieval-backed automation.",
    outcomes: [
      "Designed a multi-agent workflow for scheduling, triage, and insurance verification, reducing manual processing effort by 40%.",
      "Integrated retrieval and Supabase-backed storage to manage user context, task data, and agent handoffs reliably.",
      "Developed FastAPI services and a Streamlit dashboard to orchestrate agents, monitor workflows, and keep the process usable."
    ],
    tech: ["RAG", "ChromaDB", "FastAPI", "Streamlit", "Supabase", "Multi-Agent Systems"],
    github: "https://github.com/HARSH-RAJ88/Healthcare_AI"
  },
  {
    name: "Green Wallet",
    tag: "Blockchain Portfolio Analytics",
    description:
      "An analytics engine for wallet behavior, risk signals, and portfolio insight generation with low-latency API endpoints.",
    outcomes: [
      "Built ETL jobs that normalized on-chain event data and exposed trend summaries through REST APIs.",
      "Implemented anomaly detection to flag concentration risk and volatility exposure across wallet portfolios."
    ],
    tech: ["Python", "Next.js", "PostgreSQL", "GCP", "TensorFlow", "REST APIs"],
    github: "https://github.com/HARSH-RAJ88/GreenWallet"
  }
];

export const buildSteps: BuildStep[] = [
  {
    title: "1. Understand the Workflow",
    description:
      "I start by mapping the real process first. In projects like Healthcare AI and AI Samajh, that means identifying the steps that are repetitive, slow, or difficult to manage manually.",
    output: "A clear workflow to improve."
  },
  {
    title: "2. Break the System into Parts",
    description:
      "I split the work into data handling, backend services, model or retrieval logic, and the interface that people will actually use.",
    output: "A simple system plan."
  },
  {
    title: "3. Build the Backend First",
    description:
      "Most of my projects begin with FastAPI services, database connections, and the APIs that move data through the system.",
    output: "Working APIs and data flow."
  },
  {
    title: "4. Add AI Where It Helps",
    description:
      "I use retrieval, prompting, or agent-based flows when they make the workflow more useful, not just more complicated.",
    output: "AI features tied to a real task."
  },
  {
    title: "5. Connect the Product Surface",
    description:
      "I pair the backend with dashboards, web interfaces, or SDK flows so the system can be used and reviewed in a practical way.",
    output: "A usable product surface."
  },
  {
    title: "6. Test and Refine",
    description:
      "I run the system against realistic inputs, fix rough edges, and keep improving the flow until the output is stable and understandable.",
    output: "A more reliable final build."
  }
];

export const skillCategories: SkillCategory[] = [
  {
    name: "AI / ML",
    items: ["LangChain", "LLMs", "Prompt Engineering", "RAG", "Vector Databases", "Fine-tuning"]
  },
  {
    name: "Backend",
    items: ["FastAPI", "Flask", "RESTful APIs", "API Integration", "Streamlit"]
  },
  {
    name: "Frontend",
    items: ["React.js", "HTML", "CSS", "UI Components", "State Management"]
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "ChromaDB"]
  },
  {
    name: "Programming",
    items: ["Python", "C", "C++", "Java", "SQL"]
  },
  {
    name: "Tools",
    items: ["Git", "Docker", "Vercel", "Google Cloud (Basics)", "AWS (Basics)"]
  }
];

export const achievements: Achievement[] = [
  {
    title: "AI Samajh",
    detail: "Built automated pipelines across 20+ structured and unstructured sources."
  },
  {
    title: "Healthcare AI",
    detail: "Built a healthcare workflow system that reduced manual processing effort by 40%."
  },
  {
    title: "Oracle Generative AI",
    detail: "Completed Oracle's Generative AI certification."
  }
];

export const contacts: ContactItem[] = [
  {
    label: "Email",
    value: "rishu02468@gmail.com",
    href: "mailto:rishu02468@gmail.com"
  },
  {
    label: "LinkedIn",
    value: "www.linkedin.com/in/harsh-raj88",
    href: "https://www.linkedin.com/in/harsh-raj88"
  },
  {
    label: "GitHub",
    value: "github.com/HARSH-RAJ88",
    href: "https://github.com/HARSH-RAJ88"
  }
];
