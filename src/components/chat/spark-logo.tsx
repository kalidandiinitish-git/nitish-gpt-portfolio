"use client";

/**
 * Branded gradient "spark" mark (4-point star), inspired by modern AI apps.
 * Uses a premium teal→green→cyan gradient that ties to Nitish's brand color.
 */
export function SparkLogo({ size = 28, className = "" }: { size?: number; className?: string }) {
  const id = `spark-grad-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="0.5" stopColor="#10A37F" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5c.4 4.9 4.1 8.6 9 9-4.9.4-8.6 4.1-9 9-.4-4.9-4.1-8.6-9-9 4.9-.4 8.6-4.1 9-9Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}
