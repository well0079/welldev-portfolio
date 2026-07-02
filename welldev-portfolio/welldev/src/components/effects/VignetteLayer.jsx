export default function VignetteLayer({ className = "" }) {
  return (
    <div className={`absolute inset-0 ${className}`}
      style={{ background: "radial-gradient(100% 100% at 50% 50%, transparent 50%, hsl(var(--background) / 0.85))" }} />
  );
}