import { useEffect, useRef, useState } from "react";
export function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });
  const frame = useRef(null);
  const next = useRef(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const flush = () => {
      frame.current = null;
      if (!next.current) return;
      const { x, y } = next.current;
      setPos((p) => (p.x === x && p.y === y ? p : { x, y, active: true }));
    };
    const onMove = (e) => {
      next.current = { x: e.clientX, y: e.clientY };
      if (frame.current === null) frame.current = window.requestAnimationFrame(flush);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); if (frame.current) window.cancelAnimationFrame(frame.current); };
  }, []);
  return pos;
}