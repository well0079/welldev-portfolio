import { useState, useEffect } from "react";
export default function Parallax({ children, strength = 8, className = "" }) {
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  useEffect(() => {
    const handleMove = (e) => {
      const rx = ((e.clientY / window.innerHeight) - 0.5) * -strength * 0.5;
      const ry = ((e.clientX / window.innerWidth) - 0.5) * strength * 0.5;
      setTransform(`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [strength]);
  return (
    <div className={className} style={{ transform, transition: "transform 0.2s ease-out", willChange: "transform" }}>
      {children}
    </div>
  );
}