"use client";

/**
 * Refined editorial backdrop: a soft top vignette, a single restrained accent
 * glow, and a fine dot-grid. Deliberately subtle — depth without the typical
 * "AI gradient" look. Fixed behind content, pointer-events disabled.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* warm-to-cool top vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, rgba(16,163,127,0.10), transparent 55%), radial-gradient(90% 60% at 100% 0%, rgba(25,195,125,0.05), transparent 50%)",
        }}
      />
      {/* fine dot grid, faded toward edges */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse 70% 55% at 50% 35%, #000 20%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 55% at 50% 35%, #000 20%, transparent 80%)",
        }}
      />
      {/* one slow, very soft accent orb */}
      <div className="absolute -top-24 left-1/2 h-[380px] w-[680px] -translate-x-1/2 animate-float rounded-full bg-primary/[0.07] blur-[120px]" />
      {/* soft glow rising from the composer area */}
      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{
          background:
            "radial-gradient(80% 100% at 50% 100%, rgba(16,163,127,0.10), transparent 70%)",
        }}
      />
    </div>
  );
}
