/**
 * Widget system for the conversational portfolio.
 *
 * Assistant replies can carry an optional `widget` that renders rich,
 * interactive portfolio content inline (instead of plain text). Widgets are
 * triggered by intent detection, sidebar items, suggestion chips, or ⌘K.
 */

export type WidgetType =
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "certifications"
  | "achievements"
  | "github"
  | "contact"
  | "resume";

export const ASK_WIDGET_EVENT = "ask-widget";

/** Short, friendly intro the assistant "says" before rendering a widget. */
export const widgetIntro: Record<WidgetType, string> = {
  about:
    "Here's a quick look at who Nitish is — his journey, vision, and how he approaches building software.",
  skills:
    "These are Nitish's core skills across frontend, backend, databases, AI/ML, and tooling.",
  projects:
    "Here are Nitish's featured projects. Tap any card to open the full case study.",
  experience:
    "Here's Nitish's hands-on experience across two internships.",
  certifications:
    "Nitish has earned these certifications across cloud, AI, automation, and APIs.",
  achievements: "A quick snapshot of Nitish's work, by the numbers.",
  github: "Here's Nitish's live GitHub activity — repos, languages, and pinned work.",
  contact:
    "Here's how to reach Nitish. You can also send a message right here.",
  resume: "You can preview or download Nitish's resume below.",
};

const RULES: { widget: WidgetType; re: RegExp }[] = [
  { widget: "projects", re: /\b(project|projects|bizagentx|suraksha|fake\s*news|built|case\s*stud|portfolio work|what.*build)\b/i },
  { widget: "experience", re: /\b(experience|internship|interns?|edunet|brainwave|work history|where.*work)\b/i },
  { widget: "certifications", re: /\b(certificat|credential|course|aws|azure|cisco|postman cert)\b/i },
  { widget: "github", re: /\b(github|git hub|repo|repos|repositor|open source|commit)\b/i },
  { widget: "achievements", re: /\b(achievement|stats|statistics|numbers|metrics|by the numbers)\b/i },
  { widget: "skills", re: /\b(skill|skills|technolog|tech stack|stack|languages?|tools?|frameworks?|what.*know)\b/i },
  { widget: "contact", re: /\b(contact|email|reach|get in touch|connect|message him|hire process)\b/i },
  { widget: "resume", re: /\b(resume|cv|curriculum)\b/i },
  { widget: "about", re: /\b(about|who is|who's|story|journey|background|introduce|tell me about nitish)\b/i },
];

/** Detect whether a question should render a rich widget. */
export function detectWidget(text: string): WidgetType | null {
  for (const rule of RULES) {
    if (rule.re.test(text)) return rule.widget;
  }
  return null;
}
