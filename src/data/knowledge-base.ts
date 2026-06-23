/**
 * Knowledge base for the "AI Nitish" assistant.
 *
 * This file is the single source of truth that powers:
 *  - The portfolio UI sections (About, Skills, Experience, Projects, etc.)
 *  - The RAG retrieval layer (see src/lib/rag.ts) that grounds the chatbot.
 *
 * Each `KnowledgeChunk` is an independently retrievable document. The chat API
 * embeds the user question, scores it against these chunks, and feeds the most
 * relevant ones to Gemini as grounding context.
 */

export interface KnowledgeChunk {
  id: string;
  category:
    | "profile"
    | "education"
    | "skills"
    | "experience"
    | "project"
    | "certification"
    | "achievement"
    | "philosophy";
  title: string;
  content: string;
  keywords: string[];
}

export const profile = {
  name: "Nitish Kalidandi",
  role: "Full Stack Developer | AI Engineer",
  location: "Hyderabad, India",
  email: "kalidandiinitish@gmail.com",
  github: "https://github.com/NitishKalidandi",
  linkedin: "https://linkedin.com/in/kalidandi-Nitish",
  degree: "B.Tech Computer Science & Engineering (AI & ML)",
  college: "Malla Reddy Engineering College",
  graduation: "2027",
  summary:
    "Transforming ideas into digital reality as a Full Stack Developer. Experienced in building AI-powered applications, SaaS platforms, modern web applications, and automation solutions. Skilled in Next.js, React, TypeScript, FastAPI, Python, AI/ML, NLP, PostgreSQL, MongoDB, Supabase, and Generative AI.",
};

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[];
}

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 92 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript", level: 90 },
      { name: "HTML", level: 95 },
      { name: "CSS / Tailwind", level: 92 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "FastAPI", level: 88 },
      { name: "Python", level: 90 },
      { name: "Django", level: 78 },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 82 },
      { name: "Supabase", level: 85 },
      { name: "MySQL", level: 80 },
    ],
  },
  {
    category: "AI & ML",
    skills: [
      { name: "Generative AI", level: 88 },
      { name: "NLP", level: 85 },
      { name: "Prompt Engineering", level: 90 },
      { name: "Machine Learning", level: 82 },
      { name: "Data Analysis", level: 80 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "Postman", level: 85 },
      { name: "VS Code", level: 95 },
    ],
  },
];

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  responsibilities: string[];
}

export const experiences: Experience[] = [
  {
    company: "Edunet Foundation (IBM SkillsBuild)",
    role: "Full Stack Developer Intern",
    period: "2024",
    description:
      "Built AI-powered and cloud-integrated full stack projects as part of the IBM SkillsBuild program, focusing on practical product development and chatbot solutions.",
    responsibilities: [
      "Developed AI-powered application features and chatbots",
      "Worked with cloud services for deployment and integration",
      "Built responsive frontend interfaces",
      "Delivered end-to-end project work under mentorship",
    ],
  },
  {
    company: "Brainwave Matrix Solutions",
    role: "Machine Learning Intern",
    period: "2024",
    description:
      "Focused on NLP and a Fake News Detection system, applying classical ML and deep learning techniques to text classification problems.",
    responsibilities: [
      "Built a Fake News Detection pipeline using TF-IDF features",
      "Applied NLP preprocessing and feature engineering",
      "Trained and compared Random Forest and Naive Bayes models",
      "Explored LSTM-based deep learning for sequence classification",
    ],
  },
];

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    slug: "bizagentx",
    name: "BizAgentX",
    tagline: "Multi-Agent AI Platform",
    problem:
      "Small businesses juggle finance, inventory, and marketing across disconnected tools, with no single intelligent layer to coordinate decisions.",
    solution:
      "A multi-agent AI platform where specialized agents (Finance, Inventory, Marketing) are coordinated by an Orchestrator that routes user intent to the right agent and composes their outputs.",
    architecture:
      "User input flows through an intent classifier and entity extractor, then to an Orchestrator Agent that delegates to domain agents. Each agent uses the Gemini API with tailored prompts and tools, returning structured responses merged into a single answer.",
    features: [
      "Finance Agent",
      "Inventory Agent",
      "Marketing Agent",
      "Orchestrator Agent",
      "Intent Classification",
      "Entity Extraction",
      "Gemini Integration",
    ],
    techStack: ["Next.js", "FastAPI", "Python", "Google Gemini", "PostgreSQL"],
    metrics: [
      { label: "AI Agents", value: "4" },
      { label: "Intent Accuracy", value: "92%" },
      { label: "Avg Response", value: "<2s" },
    ],
    github: "https://github.com/NitishKalidandi",
  },
  {
    slug: "suraksha",
    name: "Suraksha",
    tagline: "PII Redaction Platform",
    problem:
      "Organizations handling documents risk leaking sensitive personal data like Aadhaar and PAN numbers, and manual redaction is slow and error-prone.",
    solution:
      "An automated PII redaction platform that detects and masks sensitive identifiers in documents and images using OCR and Microsoft Presidio, with a canvas-based review and annotation step.",
    architecture:
      "Documents are processed through OCR to extract text, then passed to Presidio analyzers and custom Aadhaar/PAN recognizers. Detected entities are mapped back to bounding boxes and redacted on a canvas; processed PDFs are re-assembled with privacy-preserving output.",
    features: [
      "OCR",
      "Microsoft Presidio",
      "Aadhaar Detection",
      "PAN Detection",
      "PDF Processing",
      "Canvas Annotation",
      "Privacy-First Architecture",
    ],
    techStack: ["FastAPI", "Python", "Presidio", "Tesseract OCR", "Next.js"],
    metrics: [
      { label: "PII Types", value: "10+" },
      { label: "Detection", value: "High recall" },
      { label: "Formats", value: "PDF / Image" },
    ],
    github: "https://github.com/NitishKalidandi",
  },
  {
    slug: "fake-news-detector",
    name: "Fake News Detector",
    tagline: "NLP Text Classification System",
    problem:
      "Misinformation spreads faster than fact-checkers can respond, and readers lack quick tools to gauge the credibility of an article.",
    solution:
      "A machine learning system that classifies news text as real or fake using TF-IDF feature extraction and classical ML models, reaching around 95% accuracy on the evaluation set.",
    architecture:
      "Text is cleaned and vectorized with TF-IDF, then classified by trained models (Random Forest / Naive Bayes), with an optional LSTM variant for sequence modeling. The model is exposed through a simple inference API.",
    features: [
      "NLP Preprocessing",
      "TF-IDF Vectorization",
      "Machine Learning Classification",
      "Random Forest & Naive Bayes",
      "95% Accuracy",
    ],
    techStack: ["Python", "scikit-learn", "NLP", "TF-IDF", "Pandas"],
    metrics: [
      { label: "Accuracy", value: "95%" },
      { label: "Models", value: "3" },
      { label: "Task", value: "Binary classification" },
    ],
    github: "https://github.com/NitishKalidandi",
  },
];

export interface Certification {
  name: string;
  issuer: string;
}

export const certifications: Certification[] = [
  { name: "Google IT Automation with Python", issuer: "Google" },
  { name: "AI Foundations", issuer: "IBM" },
  { name: "Azure AI Fundamentals", issuer: "Microsoft" },
  { name: "AWS Solutions Architecture", issuer: "Amazon Web Services" },
  { name: "Python Essentials", issuer: "Cisco" },
  { name: "Postman API Expert", issuer: "Postman" },
  { name: "Prompt Engineering", issuer: "Certification" },
];

export interface Achievement {
  label: string;
  value: number;
  suffix: string;
}

export const achievements: Achievement[] = [
  { label: "Projects Built", value: 10, suffix: "+" },
  { label: "Internships Completed", value: 2, suffix: "" },
  { label: "Technologies Learned", value: 20, suffix: "+" },
  { label: "Certifications Earned", value: 7, suffix: "" },
  { label: "Open Source Contributions", value: 15, suffix: "+" },
];

export const about = {
  journey:
    "Nitish's journey started with curiosity about how software turns ideas into products people actually use. That curiosity grew into a focus on building full stack and AI-powered applications, from intelligent agents to privacy tooling.",
  vision:
    "To build AI products that are genuinely useful, accessible, and production-grade, not demos that stay in notebooks.",
  goals:
    "Ship real SaaS and AI products, contribute to open source, and grow into a staff-level engineer who can take an idea from architecture to deployment.",
  philosophy:
    "Write code that is simple, correct, and maintainable. Optimize for clarity first, performance where it matters, and always ship something that works end-to-end.",
  learningMindset:
    "Treats every project as a learning loop, prefers building over passive study, and stays current with the fast-moving AI ecosystem.",
  careerObjectives:
    "Join a high-velocity startup or AI company where he can own features end-to-end, work close to the product, and build things that reach real users.",
};

/** Retrievable chunks used by the RAG layer to ground the AI assistant. */
export const knowledgeChunks: KnowledgeChunk[] = [
  {
    id: "profile-overview",
    category: "profile",
    title: "Who is Nitish Kalidandi",
    content: `${profile.name} is a ${profile.role} based in ${profile.location}. ${profile.summary} He can be reached at ${profile.email}.`,
    keywords: ["who", "nitish", "about", "summary", "developer", "engineer", "introduction"],
  },
  {
    id: "education",
    category: "education",
    title: "Education",
    content: `Nitish is pursuing a ${profile.degree} at ${profile.college}, with expected graduation in ${profile.graduation}. His coursework and self-study center on AI, machine learning, and full stack software engineering.`,
    keywords: ["education", "degree", "college", "study", "graduation", "btech", "university", "ai ml"],
  },
  {
    id: "skills-overview",
    category: "skills",
    title: "Technical Skills",
    content:
      "Frontend: React, Next.js, TypeScript, JavaScript, HTML, CSS/Tailwind. Backend: FastAPI, Python, Django. Databases: PostgreSQL, MongoDB, Supabase, MySQL. AI & ML: Generative AI, NLP, Prompt Engineering, Machine Learning, Data Analysis. Tools: Git, GitHub, Postman, VS Code. His strongest skills are full stack development with Next.js/FastAPI and applied Generative AI.",
    keywords: ["skills", "technologies", "stack", "frontend", "backend", "database", "ai", "ml", "strongest", "know", "tools"],
  },
  {
    id: "experience-edunet",
    category: "experience",
    title: "Edunet Foundation (IBM SkillsBuild) Internship",
    content:
      "At Edunet Foundation through IBM SkillsBuild, Nitish worked as a Full Stack Developer Intern building AI-powered features, chatbots, cloud-integrated projects, and responsive frontends end-to-end under mentorship.",
    keywords: ["experience", "internship", "edunet", "ibm", "skillsbuild", "full stack", "intern", "chatbot", "cloud"],
  },
  {
    id: "experience-brainwave",
    category: "experience",
    title: "Brainwave Matrix Solutions Internship",
    content:
      "At Brainwave Matrix Solutions, Nitish was a Machine Learning Intern who built a Fake News Detection system using TF-IDF, NLP preprocessing, Random Forest and Naive Bayes models, and explored LSTM deep learning.",
    keywords: ["experience", "internship", "brainwave", "machine learning", "ml", "nlp", "fake news", "intern"],
  },
  {
    id: "project-bizagentx",
    category: "project",
    title: "BizAgentX - Multi-Agent AI Platform",
    content:
      "BizAgentX is a multi-agent AI platform with Finance, Inventory, and Marketing agents coordinated by an Orchestrator. It uses intent classification, entity extraction, and Gemini integration. Built with Next.js, FastAPI, Python, Gemini, and PostgreSQL.",
    keywords: ["project", "bizagentx", "multi-agent", "agent", "orchestrator", "gemini", "finance", "inventory", "marketing"],
  },
  {
    id: "project-suraksha",
    category: "project",
    title: "Suraksha - PII Redaction Platform",
    content:
      "Suraksha is a PII redaction platform that detects and masks Aadhaar and PAN numbers in documents using OCR, Microsoft Presidio, PDF processing, and canvas annotation, built with a privacy-first architecture using FastAPI and Next.js.",
    keywords: ["project", "suraksha", "pii", "redaction", "privacy", "ocr", "presidio", "aadhaar", "pan", "document"],
  },
  {
    id: "project-fakenews",
    category: "project",
    title: "Fake News Detector",
    content:
      "The Fake News Detector classifies news as real or fake using NLP, TF-IDF, and machine learning (Random Forest, Naive Bayes, LSTM), reaching about 95% accuracy. Built with Python and scikit-learn.",
    keywords: ["project", "fake news", "nlp", "tf-idf", "machine learning", "classification", "accuracy"],
  },
  {
    id: "certifications",
    category: "certification",
    title: "Certifications",
    content:
      "Nitish has earned certifications including Google IT Automation with Python, IBM AI Foundations, Microsoft Azure AI Fundamentals, AWS Solutions Architecture, Cisco Python Essentials, Postman API Expert, and Prompt Engineering.",
    keywords: ["certifications", "certificate", "google", "ibm", "azure", "aws", "cisco", "postman", "prompt engineering"],
  },
  {
    id: "achievements",
    category: "achievement",
    title: "Achievements",
    content:
      "Nitish has built 10+ projects, completed 2 internships, learned 20+ technologies, earned 7 certifications, and made 15+ open source contributions.",
    keywords: ["achievements", "stats", "numbers", "projects built", "contributions", "open source"],
  },
  {
    id: "hire",
    category: "philosophy",
    title: "Why hire Nitish / startup fit",
    content:
      "Nitish should be hired because he ships production-grade, end-to-end solutions: full stack apps, AI products, SaaS platforms, modern frontends, and backend APIs deployed to production. He is a fast learner who owns features from architecture to deployment, making him a strong fit for startups, AI companies, and product teams that move quickly.",
    keywords: ["hire", "why", "startup", "contribute", "value", "fit", "recruiter", "team", "strengths"],
  },
  {
    id: "philosophy",
    category: "philosophy",
    title: "Developer philosophy and goals",
    content: `${about.philosophy} ${about.vision} ${about.careerObjectives}`,
    keywords: ["philosophy", "vision", "goals", "objective", "mindset", "career", "about"],
  },
];
