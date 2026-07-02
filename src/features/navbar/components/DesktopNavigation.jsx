import { useState } from "react";
import NavItem from "./NavItem";
import { navigation } from "../config/navigation";
export default function DesktopNavigation() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(null);
  const current = hovered ?? active;
  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {navigation.links.map((link, i) => (
        <NavItem key={link.href} link={link} isActive={current === i}
          onHover={(h) => setHovered(h ? i : null)} onClick={() => setActive(i)} />
      ))}
    </nav>
  );
}