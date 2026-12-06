"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealCardProps = {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right";
  delayMs?: number;
};

// One observer shared by every card instead of one per card.
const callbacks = new WeakMap<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver() {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            callbacks.get(entry.target)?.();
            callbacks.delete(entry.target);
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );
  }
  return sharedObserver;
}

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

    const observer = getObserver();
    callbacks.set(node, () => setVisible(true));
    observer.observe(node);

    return () => {
      callbacks.delete(node);
      observer.unobserve(node);
    };
  }, []);

  const hiddenClass =
    direction === "right"
      ? "motion-safe:translate-x-16 opacity-0"
      : "motion-safe:-translate-x-16 opacity-0";

  return (
    <div
      ref={ref}
      className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:duration-0 ${
        visible ? "translate-x-0 opacity-100" : hiddenClass
      } ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
