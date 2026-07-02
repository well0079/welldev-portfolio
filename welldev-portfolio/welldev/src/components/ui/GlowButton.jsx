export default function GlowButton({ href, children, variant = "primary", className = "", ...props }) {
  const base = "group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5";
  const styles = variant === "primary"
    ? "bg-gradient-to-r from-primary to-accent text-background shadow-glow"
    : "border border-border bg-card/50 text-foreground backdrop-blur-sm transition-colors hover:border-primary/50 hover:bg-card/70";
  return (
    <a href={href} className={`${base} ${styles} ${className}`} {...props}>{children}</a>
  );
}