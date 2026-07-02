export default function GradientText({ children, className = "" }) {
  return (
    <span className={`animate-gradient-pan bg-gradient-to-r from-primary via-accent to-primary bg-clip-text bg-[length:200%_auto] text-transparent ${className}`}>
      {children}
    </span>
  );
}