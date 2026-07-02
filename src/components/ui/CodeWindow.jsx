const toneClass = {
  keyword: "text-primary", ident: "text-foreground", prop: "text-muted-foreground",
  punct: "text-muted-foreground", func: "text-accent", string: "text-chart-2", bool: "text-accent",
};
export default function CodeWindow({ filename = "code.tsx", lines = [] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card/80 shadow-glow backdrop-blur-md">
      <div className="flex items-center gap-2 border-b border-border bg-card/60 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-muted-foreground/50" />
        <span className="h-3 w-3 rounded-full bg-muted-foreground/40" />
        <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">{filename}</span>
      </div>
      <pre className="overflow-hidden p-5 font-mono text-[13px] leading-relaxed">
        <code>
          {lines.map((line, i) => (
            <div key={i} className={line.indent ? "pl-4" : ""}>
              {line.tokens.map((tok, j) => (
                <span key={j} className={toneClass[tok.tone]}>{tok.text}</span>
              ))}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}