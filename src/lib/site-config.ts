export const siteConfig = {
  name: "Nitish Kalidandi",
  role: "Full Stack Developer | AI Engineer",
  tagline: "Building AI-Powered Software Products",
  description:
    "Nitish Kalidandi is a Full Stack Developer and AI Engineer based in Hyderabad, India. He builds AI-powered applications, SaaS platforms, and intelligent automation with Next.js, FastAPI, and Generative AI.",
  location: "Hyderabad, India",
  email: "kalidandiinitish@gmail.com",
  phone: "+91 6301584860",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nitishkalidandi.vercel.app",
  github: "https://github.com/NitishKalidandi",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "NitishKalidandi",
  linkedin: "https://linkedin.com/in/kalidandi-Nitish",
  resumeUrl: "/resume.pdf",
  rotatingTitles: [
    "Full Stack Developer",
    "AI Engineer",
    "Next.js Developer",
    "Generative AI Builder",
    "Problem Solver",
  ],
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "GitHub", href: "#github" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
