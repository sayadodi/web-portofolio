import { useRef, type ReactNode } from "react";

import { cx } from "@/lib/cx";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
}

/**
 * Mouse-tracking spotlight container that projects a subtle surface sheen and
 * illuminated border trace directly around the pointer with zero React re-renders.
 */
export function SpotlightCard({
  children,
  className,
  as = "div",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    el.style.setProperty("--spot-opacity", "1");
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
  };

  const Tag = as as "div";

  return (
    <Tag
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cx("spotlight-card", className)}
    >
      {children}
    </Tag>
  );
}
