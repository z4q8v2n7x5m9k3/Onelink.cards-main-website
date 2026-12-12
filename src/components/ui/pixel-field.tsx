import { cn } from "@/lib/utils";

/** Decorative animated pixel grid. Deterministic, so it renders identically on server and client. */
export function PixelField({ cols = 16, rows = 12, density = 0.22, className }: { cols?: number; rows?: number; density?: number; className?: string }) {
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const r = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
    const on = r < density;
    return { on, delay: ((r * 997) % 5.5).toFixed(2) };
  });

  return (
    <div className={cn("ol-pixels", className)} style={{ ["--cols" as string]: cols }} aria-hidden>
      {cells.map((cell, i) => (
        <span key={i} className={cell.on ? "on" : undefined} style={cell.on ? { animationDelay: `${cell.delay}s` } : undefined} />
      ))}
    </div>
  );
}
