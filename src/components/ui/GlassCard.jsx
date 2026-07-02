export default function GlassCard({ children, className = "", ...props }) {
  return (
    <div className={`rounded-xl border border-border bg-card/50 backdrop-blur-md ${className}`} {...props}>
      {children}
    </div>
  );
}