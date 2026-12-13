import { useEffect, useRef } from "react";

export default function UnlockGlow({ locked }) {
  const previous = useRef(locked);
  const ring = useRef(null);
  useEffect(() => {
    if (previous.current && !locked && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ring.current?.animate?.([
        { opacity: 0, transform: "scale(.55)" },
        { opacity: 1, transform: "scale(.9)", offset: .25 },
        { opacity: 0, transform: "scale(1.45)" },
      ], { duration: 720, easing: "ease-out" });
    }
    previous.current = locked;
  }, [locked]);
  return <span aria-hidden="true" ref={ring} style={{ position: "absolute", inset: "8%", borderRadius: "50%", opacity: 0, pointerEvents: "none", border: "3px solid #fff4ad", boxShadow: "0 0 16px #ffda44, inset 0 0 15px #59ffd1" }} />;
}
