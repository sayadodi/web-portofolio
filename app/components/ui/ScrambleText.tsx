import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/#";

/**
 * Subtle cyber-editorial decode effect on hover: briefly scrambles characters
 * and resolves smoothly to the exact text without shifting layout.
 */
export function ScrambleText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [text]);

  const trigger = () => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    let iteration = 0;
    const total = text.length;
    const step = Math.max(0.45, total / 16);

    const tick = () => {
      iteration += step;
      const next = text
        .split("")
        .map((char, index) => {
          if (char === " " || char === "·" || char === "-") return char;
          if (index < iteration) return text[index];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);

      if (iteration < total) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
        frameRef.current = 0;
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  };

  return (
    <span onPointerEnter={trigger} className={className}>
      {display}
    </span>
  );
}
