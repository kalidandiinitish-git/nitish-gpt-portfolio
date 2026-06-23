/**
 * Knowledge base for the "AI Nitish" assistant — sourced from Nitish Kalidandi's resume.
 *
 * Single source of truth that powers both the chat widgets and the RAG layer
 * (src/lib/rag.ts) that grounds the assistant's answers.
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
  phone: "+91 6301584860",
  github: "https://github.com/NitishKalidandi",
  linkedin: "https://linkedin.com/in/kalidandi-Nitish",
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  college: "Malla Reddy Engineering College",
  graduation: "2027",
  summary:
    "Transforming ideas into digital reality as a Full Stack Developer. With projects across GitHub repositories and a track record of delivering end-to-end solutions, Nitish excels in rapid prototyping, full-stack development, and innovative AI-powered tech solutions.",
};

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[];
}

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", level: 92 },
      { name: "Java", level: 78 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 88 },
    ],
  },
  {
    category: "Web & App Development",
    skills: [
      { name: "Next.js 14", level: 90 },
      { name: "React", level: 90 },
      { name: "FastAPI", level: 88 },
      { name: "Django", level: 78 },
      { name: "HTML / CSS", level: 93 },
    ],
  },
  {
    category: "AI & ML",
    skills: [
      { name: "Generative AI", level: 88 },
      { name: "NLP", level: 85 },
      { name: "Prompt Engineering", level: 90 },
      { name: "Data Analysis", level: 80 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 82 },
      { name: "Supabase", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    category: "Tools & Other",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Postman", level: 85 },
      { name: "SaaS / Vibe-Coding", level: 85 },
      { name: "Digital Marketing", level: 75 },
      { name: "Photoshop", level: 70 },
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
    company: "Brainwave Matrix Solutions",
    role: "Machine Learning Intern",
    period: "Jul 2025 – Sep 2025",
    description:
      "Built a machine learning-based Fake News Detector using NLP techniques, comparing classical and deep learning models for text classification.",
    responsibilities: [
      "Developed a Fake News Detector with NLP preprocessing and TF-IDF vectorization",
      "Trained and evaluated Naive Bayes, Random Forest, and LSTM models",
      "Achieved up to 95% classification accuracy",
    ],
  },
  {
    company: "Edunet Foundation (IBM SkillsBuild)",
    role: "Full Stack Developer Intern",
    period: "Jul 2024 – Aug 2024",
    description:
      "Gained hands-on experience in AI, Cloud Computing, and Front-End Development by building and presenting real-world projects.",
    responsibilities: [
      "Built and presented real-world AI and front-end projects",
      "Worked across AI, Cloud Computing, and Front-End Development",
      "Enhanced skills in machine learning, NLP, and chatbots",
      "Strengthened problem-solving through applied project work",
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
    name: "BizAgentX (Agentathon)",
    tagline: "Multi-Agent AI Platform · Open Source · Dec 2025",
    problem:
      "Businesses juggle finance, inventory, and marketing across disconnected tools with no intelligent layer to route and answer queries autonomously.",
    solution:
      "A multi-agent AI system with 4 specialized agents (Finance, Inventory, Marketing, and an Orchestrator) that uses NLP-based intent classification and entity extraction to autonomously route and respond to business queries.",
    architecture:
      "User queries pass through NLP intent classification and entity extraction. An Orchestrator agent routes each query to the right domain agent (Finance, Inventory, or Marketing), each powered by Google Gemini AI, and composes a unified response.",
    features: [
      "Finance Agent",
      "Inventory Agent",
      "Marketing Agent",
      "Orchestrator Agent",
      "Intent Classification",
      "Entity Extraction",
      "Google Gemini AI",
    ],
    techStack: ["Google Gemini AI", "Python", "NLP", "Next.js", "FastAPI"],
    metrics: [
      { label: "AI Agents", value: "4" },
      { label: "Built for", value: "Agentathon" },
      { label: "Type", value: "Open Source" },
    ],
    github: "https://github.com/NitishKalidandi",
  },
  {
    slug: "suraksha",
    name: "Suraksha",
    tagline: "PII Redaction Platform · Open Source · Nov 2025",
    problem:
      "Documents routinely leak sensitive personal data (Aadhaar, PAN, passport, etc.), and manual redaction is slow, error-prone, and risks permanent storage of private files.",
    solution:
      "A full-stack PII redaction tool that automatically detects 10+ sensitive entity types from PDFs and images using OCR plus custom regex recognizers, then applies irreversible black-box redaction — following a privacy-first architecture where no documents are stored permanently.",
    architecture:
      "Next.js frontend + FastAPI backend with Microsoft Presidio and OCR. Detected entities (Aadhaar, PAN, Email, Phone, Passport, IFSC, and more) are highlighted on an interactive HTML5 Canvas viewer with manual draw-to-redact, selective entity toggles, and Supabase authentication.",
    features: [
      "OCR + custom regex recognizers",
      "Microsoft Presidio",
      "10+ PII entity types",
      "HTML5 Canvas viewer",
      "Draw-to-redact + entity toggles",
      "Supabase Auth",
      "Privacy-first (no permanent storage)",
    ],
    techStack: ["Next.js", "FastAPI", "Microsoft Presidio", "OCR", "Supabase"],
    metrics: [
      { label: "PII Types", value: "10+" },
      { label: "Redaction", value: "Irreversible" },
      { label: "Type", value: "Open Source" },
    ],
    github: "https://github.com/NitishKalidandi",
  },
  {
    slug: "fake-news-detector",
    name: "Fake News Detector",
    tagline: "NLP Text Classification · Brainwave Matrix",
    problem:
      "Misinformation spreads faster than fact-checkers can respond, and readers lack quick tools to gauge the credibility of an article.",
    solution:
      "A machine learning system that classifies news as real or fake using NLP preprocessing, TF-IDF vectorization, and classification algorithms, reaching up to 95% accuracy.",
    architecture:
      "Text is cleaned and vectorized with TF-IDF, then classified by trained models. Naive Bayes, Random Forest, and an LSTM deep-learning model were trained and compared on the task.",
    features: [
      "NLP Preprocessing",
      "TF-IDF Vectorization",
      "Naive Bayes & Random Forest",
      "LSTM deep learning",
      "Up to 95% accuracy",
    ],
    techStack: ["Python", "scikit-learn", "NLP", "TF-IDF", "LSTM"],
    metrics: [
      { label: "Accuracy", value: "95%" },
      { label: "Models", value: "3" },
      { label: "Task", value: "Classification" },
    ],
    github: "https://github.com/NitishKalidandi",
  },
];

export interface Certification {
  name: string;
  issuer: string;
}

export const certifications: Certification[] = [
  { name: "IT Automation with Python", issuer: "Google (Coursera)" },
  { name: "AI Foundations", issuer: "IBM" },
  { name: "AI-900: Azure AI Fundamentals", issuer: "Microsoft" },
  { name: "Software Engineering Job Simulation", issuer: "J.P. Morgan" },
  { name: "Solutions Architecture Job Simulation", issuer: "AWS" },
  { name: "Python Essentials 1 & 2", issuer: "Cisco" },
  { name: "API Fundamentals Student Expert", issuer: "Postman" },
  { name: "Foundations of Prompt Engineering", issuer: "AWS" },
  { name: "Prompt Engineering for Everyone", issuer: "IBM" },
];

export interface Achievement {
  label: string;
  value: number;
  suffix: string;
}

export const achievements: Achievement[] = [
  { label: "Open Source Projects", value: 2, suffix: "" },
  { label: "Internships Completed", value: 2, suffix: "" },
  { label: "Certifications Earned", value: 9, suffix: "" },
  { label: "Technologies Used", value: 20, suffix: "+" },
  { label: "Model Accuracy", value: 95, suffix: "%" },
];

export const about = {
  journey:
    "Nitish's journey is defined by rapid, hands-on building — shipping AI-powered, full-stack projects end-to-end across GitHub, from multi-agent systems to privacy tooling.",
  vision:
    "To build AI products that are genuinely useful, accessible, and production-grade — not demos that stay in notebooks.",
  goals:
    "Ship real SaaS and AI products, contribute to open source, and grow into a staff-level engineer who owns ideas from architecture to deployment.",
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
    content: `${profile.name} is a ${profile.role} based in ${profile.location}. ${profile.summary} Reach him at ${profile.email} or ${profile.phone}.`,
    keywords: ["who", "nitish", "about", "summary", "developer", "engineer", "introduction", "contact info"],
  },
  {
    id: "education",
    category: "education",
    title: "Education",
    content: `Nitish is pursuing a ${profile.degree} at ${profile.college}, expected to graduate in ${profile.graduation}. His focus is AI, machine learning, and full stack software engineering.`,
    keywords: ["education", "degree", "college", "study", "graduation", "btech", "malla reddy", "ai ml"],
  },
  {
    id: "skills-overview",
    category: "skills",
    title: "Technical Skills",
    content:
      "Languages: Python, Java, JavaScript, TypeScript. Web & App Development: Next.js 14, React, FastAPI, Django, HTML, CSS. AI & ML: Generative AI, NLP, Prompt Engineering, Data Analysis. Databases: SQL, PostgreSQL, MongoDB, Supabase, MySQL. Tools: Git, GitHub, Postman. Other: SaaS & Vibe-Coding, Digital Marketing, Content Creation, Photoshop. His strongest areas are full-stack development (Next.js/FastAPI) and applied Generative AI.",
    keywords: ["skills", "technologies", "stack", "languages", "python", "java", "frontend", "backend", "database", "ai", "ml", "strongest", "know", "tools"],
  },
  {
    id: "experience-brainwave",
    category: "experience",
    title: "Brainwave Matrix Solutions — Machine Learning Intern",
    content:
      "At Brainwave Matrix Solutions (Jul 2025 – Sep 2025), Nitish was a Machine Learning Intern who built a Fake News Detector using NLP preprocessing and TF-IDF vectorization. He trained and evaluated Naive Bayes, Random Forest, and LSTM models, achieving up to 95% accuracy.",
    keywords: ["experience", "internship", "brainwave", "machine learning", "ml", "nlp", "fake news", "intern", "2025"],
  },
  {
    id: "experience-edunet",
    category: "experience",
    title: "Edunet Foundation (IBM SkillsBuild) — Full Stack Developer Intern",
    content:
      "At Edunet Foundation through IBM SkillsBuild (Jul 2024 – Aug 2024), Nitish was a Full Stack Developer Intern. He gained hands-on experience in AI, Cloud Computing, and Front-End Development by building and presenting real-world projects, enhancing skills in machine learning, NLP, and chatbots.",
    keywords: ["experience", "internship", "edunet", "ibm", "skillsbuild", "full stack", "intern", "cloud", "2024"],
  },
  {
    id: "project-bizagentx",
    category: "project",
    title: "BizAgentX (Agentathon) — Multi-Agent AI Platform",
    content:
      "BizAgentX, built for Agentathon (Dec 2025, open source), is a multi-agent AI system with 4 specialized agents — Finance, Inventory, Marketing, and an Orchestrator. It uses Google Gemini AI with NLP-based intent classification and entity extraction to autonomously route and respond to business queries.",
    keywords: ["project", "projects", "bizagentx", "agentathon", "multi-agent", "agent", "orchestrator", "gemini", "finance", "inventory", "marketing"],
  },
  {
    id: "project-suraksha",
    category: "project",
    title: "Suraksha — PII Redaction Platform",
    content:
      "Suraksha (Nov 2025, open source) is a full-stack PII redaction tool built with Next.js, FastAPI, and Microsoft Presidio. It detects 10+ sensitive entity types (Aadhaar, PAN, Email, Phone, Passport, IFSC, and more) from PDFs and images using OCR plus custom regex recognizers, applies irreversible black-box redaction, and offers an HTML5 Canvas viewer with draw-to-redact, entity toggles, and Supabase auth — a privacy-first design that stores no documents permanently.",
    keywords: ["project", "projects", "suraksha", "pii", "redaction", "privacy", "ocr", "presidio", "aadhaar", "pan", "passport", "ifsc", "document", "canvas"],
  },
  {
    id: "project-fakenews",
    category: "project",
    title: "Fake News Detector",
    content:
      "The Fake News Detector classifies news as real or fake using NLP, TF-IDF, and machine learning (Naive Bayes, Random Forest, LSTM), reaching up to 95% accuracy. Built in Python with scikit-learn during the Brainwave Matrix internship.",
    keywords: ["project", "projects", "fake news", "nlp", "tf-idf", "machine learning", "classification", "accuracy", "lstm"],
  },
  {
    id: "certifications",
    category: "certification",
    title: "Certifications",
    content:
      "Nitish holds 9 certifications: Google IT Automation with Python (Coursera), IBM AI Foundations, Microsoft AI-900 Azure AI Fundamentals, J.P. Morgan Software Engineering Job Simulation, AWS Solutions Architecture Job Simulation, Cisco Python Essentials 1 & 2, Postman API Fundamentals Student Expert, AWS Foundations of Prompt Engineering, and IBM Prompt Engineering for Everyone.",
    keywords: ["certifications", "certificate", "google", "ibm", "azure", "aws", "cisco", "postman", "jp morgan", "prompt engineering"],
  },
  {
    id: "achievements",
    category: "achievement",
    title: "Achievements",
    content:
      "Nitish delivered multiple high-quality, end-to-end projects in just 2 months using agile methodologies for startups and enterprises under tight deadlines. He served as a Student Ambassador for Wipro DICE and LetsUpgrade, completed 2 internships, earned 9 certifications, and shipped 2 open-source AI projects.",
    keywords: ["achievements", "stats", "numbers", "ambassador", "wipro", "letsupgrade", "rapid", "agile", "open source"],
  },
  {
    id: "hire",
    category: "philosophy",
    title: "Why hire Nitish / startup fit",
    content:
      "Nitish should be hired because he ships production-grade, end-to-end solutions fast: full-stack apps, multi-agent AI systems, and ML products, deployed and open-sourced. He delivered multiple projects in 2 months, owns features from architecture to deployment, and thrives in agile, high-velocity environments — making him a strong fit for startups, AI companies, and product teams.",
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
