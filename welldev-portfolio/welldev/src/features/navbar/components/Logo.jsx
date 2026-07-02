import { navigation } from "../config/navigation";
export default function Logo() {
  return (
    <a href="#home" aria-label={navigation.brand} className="flex items-center gap-2 text-sm font-bold tracking-tight text-foreground">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-background">W</span>
      <span>{navigation.brand}</span>
    </a>
  );
}