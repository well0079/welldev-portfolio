import Dot from "@/components/primitives/Dot";
export default function StatusBadge({ text }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/50 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur-sm">
      <Dot pulse />{text}
    </div>
  );
}