import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center" aria-busy="true" aria-label="Loading">
      <Loader2 className="animate-spin text-primary" size={32} />
    </main>
  );
}
