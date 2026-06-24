"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import {
  Compass, Eye, Target, Code2, BookOpen, Rocket, Briefcase, CheckCircle2,
  Layers, Github, X, Award, Star, GitFork, Users, BookMarked, ArrowUpRight,
  Mail, MapPin, Linkedin, Download, Send, Loader2, ArrowRight, Phone,
} from "lucide-react";
import {
  about, skills, experiences, projects, certifications, achievements,
  type Project,
} from "@/data/knowledge-base";
import { siteConfig } from "@/lib/site-config";
import type { WidgetType } from "@/lib/widgets";

const card =
  "spotlight rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16181F] to-[#111318] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_10px_30px_-18px_rgba(0,0,0,0.8)] transition-colors";

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="mt-3 grid gap-3 sm:grid-cols-2"
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.06 }}
    >
      {children}
    </motion.div>
  );
}

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

/* ---------------- About ---------------- */
function AboutWidget() {
  const cards = [
    { icon: Compass, title: "Journey", body: about.journey },
    { icon: Eye, title: "Vision", body: about.vision },
    { icon: Target, title: "Goals", body: about.goals },
    { icon: Code2, title: "Philosophy", body: about.philosophy },
    { icon: BookOpen, title: "Learning Mindset", body: about.learningMindset },
    { icon: Rocket, title: "Career Objectives", body: about.careerObjectives },
  ];
  return (
    <Grid>
      {cards.map((c) => (
        <motion.div key={c.title} variants={item} className={card}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
            <c.icon size={17} />
          </span>
          <h4 className="mt-2 text-sm font-semibold text-white">{c.title}</h4>
          <p className="mt-1 text-[13px] leading-relaxed text-[#A6A7AF]">{c.body}</p>
        </motion.div>
      ))}
    </Grid>
  );
}

/* ---------------- Skills ---------------- */
function SkillsWidget() {
  return (
    <Grid>
      {skills.map((group) => (
        <motion.div key={group.category} variants={item} className={card}>
          <h4 className="mb-3 text-sm font-semibold text-primary">{group.category}</h4>
          <ul className="space-y-2.5">
            {group.skills.map((s) => (
              <li key={s.name}>
                <div className="mb-1 flex justify-between text-[13px]">
                  <span className="text-white">{s.name}</span>
                  <span className="text-[#74757E]">{s.level}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#282D38]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${s.level}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </Grid>
  );
}

/* ---------------- Experience ---------------- */
function ExperienceWidget() {
  return (
    <div className="mt-3 space-y-3">
      {experiences.map((e) => (
        <motion.div key={e.company} variants={item} initial="hidden" animate="visible" className={card}>
          <div className="flex items-center gap-2 text-[#74757E]">
            <Briefcase size={15} className="text-primary" />
            <span className="text-xs uppercase tracking-wide">{e.period}</span>
          </div>
          <h4 className="mt-1.5 text-sm font-semibold text-white">{e.role}</h4>
          <p className="text-[13px] text-primary">{e.company}</p>
          <p className="mt-2 text-[13px] leading-relaxed text-[#A6A7AF]">{e.description}</p>
          <ul className="mt-2 space-y-1">
            {e.responsibilities.map((r) => (
              <li key={r} className="flex items-start gap-2 text-[13px] text-white/85">
                <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-accent" /> {r}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------------- Projects ---------------- */
function ProjectsWidget() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <>
      <Grid>
        {projects.map((p) => (
          <motion.button
            key={p.slug}
            variants={item}
            onClick={() => setActive(p)}
            className={`${card} text-left transition-colors hover:border-primary/50`}
          >
            <div className="flex items-start justify-between">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
                <Layers size={17} />
              </span>
              <ArrowUpRight size={16} className="text-[#74757E]" />
            </div>
            <h4 className="mt-2 text-sm font-semibold text-white">{p.name}</h4>
            <p className="text-[13px] text-primary">{p.tagline}</p>
            <p className="mt-1 line-clamp-2 text-[13px] text-[#A6A7AF]">{p.problem}</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {p.techStack.slice(0, 3).map((t) => (
                <span key={t} className="rounded-md border border-[#282D38] px-1.5 py-0.5 text-[11px] text-[#74757E]">
                  {t}
                </span>
              ))}
            </div>
          </motion.button>
        ))}
      </Grid>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActive(null)} role="dialog" aria-modal="true"
          >
            <motion.div
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#282D38] bg-[#0F1116] p-6"
              initial={{ scale: 0.96, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{active.name}</h3>
                  <p className="text-primary">{active.tagline}</p>
                </div>
                <button onClick={() => setActive(null)} aria-label="Close" className="text-[#74757E] hover:text-white">
                  <X size={20} />
                </button>
              </div>
              <div className="mt-4 space-y-4 text-[13px] leading-relaxed">
                {[["Problem", active.problem], ["Solution", active.solution], ["Architecture", active.architecture]].map(
                  ([h, b]) => (
                    <div key={h}>
                      <h4 className="mb-1 font-semibold text-white">{h}</h4>
                      <p className="text-[#A6A7AF]">{b}</p>
                    </div>
                  )
                )}
                <div>
                  <h4 className="mb-2 font-semibold text-white">Features</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {active.features.map((f) => (
                      <span key={f} className="rounded-md bg-primary/10 px-2 py-1 text-[11px] text-primary">{f}</span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 border-t border-[#282D38] pt-3">
                  {active.metrics.map((m) => (
                    <div key={m.label} className="text-center">
                      <p className="text-lg font-bold text-primary">{m.value}</p>
                      <p className="text-[11px] text-[#74757E]">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              {active.github && (
                <a href={active.github} target="_blank" rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-medium text-white hover:bg-accent">
                  <Github size={16} /> View on GitHub
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------------- Certifications ---------------- */
function CertificationsWidget() {
  return (
    <Grid>
      {certifications.map((c) => (
        <motion.div key={c.name} variants={item} className={`${card} flex items-center gap-3`}>
          <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
            <Award size={18} />
          </span>
          <div>
            <h4 className="text-[13px] font-semibold leading-tight text-white">{c.name}</h4>
            <p className="text-[11px] text-[#74757E]">{c.issuer}</p>
          </div>
        </motion.div>
      ))}
    </Grid>
  );
}

/* ---------------- Achievements ---------------- */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1200, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <p ref={ref} className="text-3xl font-bold text-white">{n}{suffix}</p>;
}

function AchievementsWidget() {
  return (
    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {achievements.map((a) => (
        <div key={a.label} className={`${card} text-center`}>
          <Counter value={a.value} suffix={a.suffix} />
          <p className="mt-1 text-[12px] text-[#74757E]">{a.label}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------------- GitHub ---------------- */
interface GitHubData {
  available?: boolean;
  reason?: string;
  profile: { publicRepos: number; followers: number; following: number };
  stats: { totalStars: number; totalRepos: number };
  languages: { name: string; count: number }[];
  pinned: { name: string; description: string | null; url: string; language: string | null; stars: number; forks: number }[];
}

function GitHubWidget() {
  const { data, isLoading } = useQuery<GitHubData>({
    queryKey: ["github"],
    queryFn: async () => (await fetch("/api/github")).json(),
  });

  const live = data && data.available !== false;

  // Curated repositories — always shown so this section is never empty.
  const featured = projects.map((p) => ({
    name: p.name,
    description: p.tagline,
    url: p.github || siteConfig.github,
    language: p.techStack[0],
    extra: p.metrics[0]?.value,
  }));

  const stats = live
    ? [
        { icon: BookMarked, label: "Repos", value: data!.profile.publicRepos },
        { icon: Star, label: "Stars", value: data!.stats.totalStars },
        { icon: Users, label: "Followers", value: data!.profile.followers },
        { icon: GitFork, label: "Following", value: data!.profile.following },
      ]
    : [];

  return (
    <div className="mt-3 space-y-3">
      {/* Profile header */}
      <a
        href={siteConfig.github}
        target="_blank"
        rel="noopener noreferrer"
        className={`${card} flex items-center justify-between hover:border-primary/50`}
      >
        <span className="flex items-center gap-2 text-[13px] text-white">
          <Github size={16} className="text-primary" />
          github.com/{siteConfig.githubUsername}
        </span>
        <ArrowUpRight size={15} className="text-[#74757E]" />
      </a>

      {/* Live stats when the account is reachable */}
      {isLoading && <p className="text-[12px] text-[#74757E]">Loading live GitHub activity…</p>}
      {live && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className={`${card} text-center`}>
              <s.icon size={15} className="mx-auto text-primary" />
              <p className="mt-1 text-base font-bold text-white">{s.value}</p>
              <p className="text-[11px] text-[#74757E]">{s.label}</p>
            </div>
          ))}
        </div>
      )}
      {live && data!.languages.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {data!.languages.map((l) => (
            <span key={l.name} className="rounded-full border border-[#282D38] px-2.5 py-1 text-[12px] text-[#A6A7AF]">
              {l.name} · {l.count}
            </span>
          ))}
        </div>
      )}

      {/* Featured repositories (live pinned if available, else curated projects) */}
      <p className="pt-1 text-[12px] font-medium text-[#74757E]">
        {live ? "Pinned repositories" : "Featured repositories"}
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {live && data!.pinned.length > 0
          ? data!.pinned.map((r) => (
              <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className={`${card} hover:border-primary/50`}>
                <div className="flex items-center justify-between">
                  <span className="truncate text-[13px] font-semibold text-primary">{r.name}</span>
                  <ArrowUpRight size={14} className="flex-shrink-0 text-[#74757E]" />
                </div>
                <p className="mt-1 line-clamp-2 text-[12px] text-[#A6A7AF]">{r.description || "No description."}</p>
                <div className="mt-2 flex gap-3 text-[11px] text-[#74757E]">
                  {r.language && <span>{r.language}</span>}
                  <span className="flex items-center gap-1"><Star size={11} /> {r.stars}</span>
                  <span className="flex items-center gap-1"><GitFork size={11} /> {r.forks}</span>
                </div>
              </a>
            ))
          : featured.map((r) => (
              <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className={`${card} hover:border-primary/50`}>
                <div className="flex items-center justify-between">
                  <span className="truncate text-[13px] font-semibold text-primary">{r.name}</span>
                  <ArrowUpRight size={14} className="flex-shrink-0 text-[#74757E]" />
                </div>
                <p className="mt-1 line-clamp-2 text-[12px] text-[#A6A7AF]">{r.description}</p>
                <div className="mt-2 flex gap-3 text-[11px] text-[#74757E]">
                  {r.language && (
                    <span className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-primary" /> {r.language}
                    </span>
                  )}
                  {r.extra && <span>{r.extra}</span>}
                </div>
              </a>
            ))}
      </div>
    </div>
  );
}

/* ---------------- Contact ---------------- */
function ContactWidget() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setStatus("error"); setMsg(data.error || "Please check the fields."); return; }
      setStatus("success"); setMsg(data.message); setForm({ name: "", email: "", message: "" });
    } catch { setStatus("error"); setMsg("Network error — email directly instead."); }
  }

  const links = [
    { icon: Mail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
    { icon: Linkedin, label: "LinkedIn", href: siteConfig.linkedin },
    { icon: Github, label: `github.com/${siteConfig.githubUsername}`, href: siteConfig.github },
    { icon: MapPin, label: siteConfig.location, href: undefined },
  ];

  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      <div className="space-y-2">
        {links.map((l) =>
          l.href ? (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={`${card} flex items-center gap-3 hover:border-primary/50`}>
              <l.icon size={16} className="text-primary" />
              <span className="truncate text-[13px] text-white">{l.label}</span>
            </a>
          ) : (
            <div key={l.label} className={`${card} flex items-center gap-3`}>
              <l.icon size={16} className="text-primary" />
              <span className="text-[13px] text-white">{l.label}</span>
            </div>
          )
        )}
      </div>
      <form onSubmit={submit} className={`${card} space-y-2`}>
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name"
          className="w-full rounded-lg border border-[#282D38] bg-[#0B0D10] px-3 py-2 text-[13px] text-white outline-none focus:border-primary" />
        <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Your email"
          className="w-full rounded-lg border border-[#282D38] bg-[#0B0D10] px-3 py-2 text-[13px] text-white outline-none focus:border-primary" />
        <textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Message"
          className="w-full resize-none rounded-lg border border-[#282D38] bg-[#0B0D10] px-3 py-2 text-[13px] text-white outline-none focus:border-primary" />
        <button type="submit" disabled={status === "loading"}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2 text-[13px] font-medium text-white hover:bg-accent disabled:opacity-50">
          {status === "loading" ? <Loader2 className="animate-spin" size={15} /> : <Send size={15} />} Send
        </button>
        {status === "success" && <p className="text-[12px] text-accent">{msg}</p>}
        {status === "error" && <p className="text-[12px] text-red-400">{msg}</p>}
      </form>
    </div>
  );
}

/* ---------------- Resume ---------------- */
function ResumeWidget() {
  return (
    <div className={`${card} mt-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-between`}>
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
          <Download size={20} />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">Nitish Kalidandi — Resume</p>
          <p className="text-[12px] text-[#74757E]">PDF · Full Stack Developer | AI Engineer</p>
        </div>
      </div>
      <a href={siteConfig.resumeUrl} download
        className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-[13px] font-medium text-white hover:bg-accent">
        Download <ArrowRight size={15} />
      </a>
    </div>
  );
}

const MAP: Record<WidgetType, () => React.ReactElement> = {
  about: AboutWidget,
  skills: SkillsWidget,
  projects: ProjectsWidget,
  experience: ExperienceWidget,
  certifications: CertificationsWidget,
  achievements: AchievementsWidget,
  github: GitHubWidget,
  contact: ContactWidget,
  resume: ResumeWidget,
};

export function WidgetRenderer({ type }: { type: WidgetType }) {
  const Component = MAP[type];
  return Component ? <Component /> : null;
}
