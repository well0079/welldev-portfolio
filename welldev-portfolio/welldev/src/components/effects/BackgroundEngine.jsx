import AuroraLayer from "./AuroraLayer";
import GridLayer from "./GridLayer";
import NoiseLayer from "./NoiseLayer";
import VignetteLayer from "./VignetteLayer";
export default function BackgroundEngine({ className = "" }) {
  return (
    <div aria-hidden className={`absolute inset-0 z-0 overflow-hidden bg-background ${className}`}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 80% at 50% -10%, hsl(var(--primary) / 0.12), transparent 60%)" }} />
      <GridLayer /><AuroraLayer /><NoiseLayer /><VignetteLayer />
    </div>
  );
}