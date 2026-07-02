export default function Dot({ pulse = false, className = "" }) {
  return (
    <span className={`relative flex h-2 w-2 ${className}`}>
      {pulse && <span className="absolute inline-flex h-full w-full animate-glow-pulse rounded-full bg-success opacity-75" />}
      <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
    </span>
  );
}