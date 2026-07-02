export default function Chip({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-border bg-card/40 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm ${className}`}>
      {children}
    </span>
  );
}