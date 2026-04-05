"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealCardProps = {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right";
  delayMs?: number;
};

export default function RevealCard({
  children,
  className = "",
  direction = "left",
  delayMs = 0,
}: RevealCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    direction === "right"
      ? "translate-x-16 opacity-0"
      : "-translate-x-16 opacity-0";

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? "translate-x-0 opacity-100" : hiddenClass
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
