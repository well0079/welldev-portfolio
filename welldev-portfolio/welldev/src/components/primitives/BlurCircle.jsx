export default function BlurCircle({ className = "", color = "primary", opacity = 0.35, shape = "circle" }) {
  return (
    <div aria-hidden className={`absolute rounded-full ${className}`}
      style={{ background: `radial-gradient(${shape}, hsl(var(--${color}) / ${opacity}), transparent 70%)` }} />
  );
}