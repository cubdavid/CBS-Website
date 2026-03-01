"use client";

import { useRef, useEffect, useState } from "react";

interface AnimateInProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in milliseconds before the animation starts once in view */
  delay?: number;
  /** 'up' slides from below; 'fade' fades in only */
  direction?: "up" | "fade";
}

/**
 * Wraps children in a div that fades (and optionally slides) in
 * when the element enters the viewport. Uses IntersectionObserver;
 * falls back gracefully if unavailable (e.g. SSR).
 */
export function AnimateIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform:
          direction === "up"
            ? visible
              ? "translateY(0)"
              : "translateY(22px)"
            : "none",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
