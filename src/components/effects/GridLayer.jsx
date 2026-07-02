export default function GridLayer({ className = "" }) {
  return (
    <div className={`absolute inset-0 opacity-[0.08] ${className}`}
      style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground) / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground) / 0.5) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage: "radial-gradient(100% 100% at 50% 30%, black, transparent 75%)",
        WebkitMaskImage: "radial-gradient(100% 100% at 50% 30%, black, transparent 75%)",
      }} />
  );
}