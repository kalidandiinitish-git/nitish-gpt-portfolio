import { redirect } from "next/navigation";

// The portfolio IS the chat experience now — keep this path working as an alias.
export default function ChatRedirect() {
  redirect("/");
}
