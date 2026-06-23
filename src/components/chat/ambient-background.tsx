"use client";

/**
 * Subtle animated ambient backdrop for the chat app: drifting gradient orbs
 * plus a faint grid. Fixed behind all content, pointer-events disabled.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* faint grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
        }}
      />
      {/* drifting orbs */}
      <div className="absolute -left-32 top-[-10%] h-[420px] w-[420px] animate-float rounded-full bg-primary/15 blur-[130px]" />
      <div
        className="absolute right-[-10%] top-[30%] h-[380px] w-[380px] animate-float rounded-full bg-accent/10 blur-[130px]"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-[-15%] left-1/3 h-[360px] w-[360px] animate-float rounded-full bg-primary/10 blur-[140px]"
        style={{ animationDelay: "4s" }}
      />
    </div>
  );
}
