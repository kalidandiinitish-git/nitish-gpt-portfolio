import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chat with AI Nitish",
  description:
    "A ChatGPT-style AI assistant trained on Nitish Kalidandi's profile, projects, internships, and skills. Ask anything.",
};

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return children;
}
