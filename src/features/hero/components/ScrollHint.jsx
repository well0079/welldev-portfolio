import { heroContent } from "../config/hero-content";
export default function ScrollHint() {
  return (
    <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground">
      <span className="text-[11px] font-medium uppercase tracking-[0.2em]">{heroContent.scrollHint}</span>
      <div className="flex h-9 w-5 justify-center rounded-full border border-border pt-1.5">
        <span className="h-2 w-1 animate-scroll-dot rounded-full bg-primary" />
      </div>
    </div>
  );
}