// Generates public/resume.pdf from Nitish Kalidandi's resume content.
// Produces a valid multi-page PDF with correct xref offsets and stream lengths.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, "..", "public", "resume.pdf");

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

// Page content: array of lines per page. Each line = { text, size, bold, gap }
const H = (t) => ({ text: t, size: 13, bold: true, gap: 20 });
const SUB = (t) => ({ text: t, size: 9, gap: 13 });
const P = (t) => ({ text: t, size: 9.5, gap: 13 });
const SP = () => ({ text: "", size: 9, gap: 8 });

const pages = [
  [
    { text: "Nitish Kalidandi", size: 22, bold: true, gap: 26 },
    SUB("Full Stack Developer | AI Engineer  -  Hyderabad, India"),
    SUB("+91 6301584860  -  kalidandiinitish@gmail.com"),
    SUB("linkedin.com/in/kalidandi-Nitish  -  github.com/NitishKalidandi"),
    SP(),
    H("Professional Summary"),
    P("Transforming ideas into digital reality as a Full Stack Developer. With projects across"),
    P("GitHub repositories and a track record of delivering end-to-end solutions, I excel in"),
    P("rapid prototyping, full-stack development, and innovative AI-powered tech solutions."),
    SP(),
    H("Education"),
    P("B.Tech in Computer Science & Engineering (AI & ML)            Expected 2027"),
    P("Malla Reddy Engineering College"),
    SP(),
    H("Skills"),
    P("Languages: Python, Java, JavaScript, TypeScript"),
    P("Web & App Dev: Next.js 14, React, FastAPI, Django, HTML, CSS"),
    P("AI & ML: Generative AI, NLP, Prompt Engineering, Data Analysis"),
    P("Databases: SQL, PostgreSQL, MongoDB, Supabase, MySQL"),
    P("Tools & Other: Git, GitHub, Postman, SaaS/Vibe-Coding, Digital Marketing, Photoshop"),
    SP(),
    H("Experience"),
    { text: "Machine Learning Intern - Brainwave Matrix Solutions      Jul 2025 - Sep 2025", size: 9.5, bold: true, gap: 14 },
    P("- Built a Fake News Detector using NLP, preprocessing, and TF-IDF vectorization."),
    P("- Trained & evaluated Naive Bayes, Random Forest, and LSTM models (up to 95% accuracy)."),
    SP(),
    { text: "Full Stack Developer Intern - Edunet Foundation (IBM)     Jul 2024 - Aug 2024", size: 9.5, bold: true, gap: 14 },
    P("- Hands-on experience in AI, Cloud Computing, and Front-End Development."),
    P("- Built and presented real-world projects; strengthened ML, NLP, and chatbot skills."),
  ],
  [
    H("Projects"),
    { text: "BizAgentX (Agentathon) - Multi-Agent AI Platform          Dec 2025", size: 9.5, bold: true, gap: 14 },
    P("- Multi-agent AI system with 4 agents (Finance, Inventory, Marketing, Orchestrator)."),
    P("- Google Gemini AI with NLP intent classification and entity extraction for routing."),
    SP(),
    { text: "Suraksha - PII Redaction Platform                         Nov 2025", size: 9.5, bold: true, gap: 14 },
    P("- Full-stack PII redaction (Next.js, FastAPI, Microsoft Presidio) detecting 10+ entity"),
    P("  types (Aadhaar, PAN, Email, Phone, Passport, IFSC) from PDFs/images via OCR + regex."),
    P("- HTML5 Canvas viewer, draw-to-redact, entity toggles, Supabase auth; privacy-first."),
    SP(),
    { text: "Fake News Detector - NLP Classification", size: 9.5, bold: true, gap: 14 },
    P("- NLP + TF-IDF with Naive Bayes, Random Forest, and LSTM; up to 95% accuracy."),
    SP(),
    H("Certifications"),
    P("- Google IT Automation with Python (Coursera)"),
    P("- AI Foundations (IBM)   -   AI-900: Azure AI Fundamentals (Microsoft)"),
    P("- J.P. Morgan Software Engineering Job Simulation"),
    P("- AWS Solutions Architecture Job Simulation   -   Cisco Python Essentials 1 & 2"),
    P("- Postman API Fundamentals Student Expert"),
    P("- AWS Foundations of Prompt Engineering   -   IBM Prompt Engineering for Everyone"),
    SP(),
    H("Achievements"),
    P("- Projects in 2 Months: rapid, agile delivery of end-to-end solutions under tight deadlines."),
    P("- Student Ambassador: Wipro DICE, LetsUpgrade."),
  ],
];

function buildContent(lines) {
  let y = 800;
  let s = "BT\n/F1 10 Tf\n";
  for (const ln of lines) {
    const font = ln.bold ? "/F2" : "/F1";
    s += `${font} ${ln.size} Tf\n1 0 0 1 56 ${y} Tm\n(${esc(ln.text)}) Tj\n`;
    y -= ln.gap;
  }
  s += "ET";
  return s;
}

// Assemble objects
const objects = [];
objects.push("<< /Type /Catalog /Pages 2 0 R >>"); // 1
const kids = pages.map((_, i) => `${5 + i * 2} 0 R`).join(" ");
objects.push(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`); // 2
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"); // 3
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"); // 4

pages.forEach((lines, i) => {
  const contentObjNum = 6 + i * 2;
  // page object
  objects.push(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjNum} 0 R >>`
  );
  // content object
  const content = buildContent(lines);
  objects.push(`<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`);
});

// Serialize with xref
let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((body, idx) => {
  offsets[idx] = Buffer.byteLength(pdf, "latin1");
  pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
});
const xrefStart = Buffer.byteLength(pdf, "latin1");
const count = objects.length + 1;
pdf += `xref\n0 ${count}\n`;
pdf += "0000000000 65535 f \n";
offsets.forEach((off) => {
  pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
});
pdf += `trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, pdf, "latin1");
console.log("Wrote", out, "(", Buffer.byteLength(pdf, "latin1"), "bytes,", pages.length, "pages )");
