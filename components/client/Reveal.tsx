"use client";

import { animate, inView, stagger } from "motion";
import { type ReactNode, useEffect, useRef } from "react";

type MotionKeyframes = Record<string, string[] | number[]>;

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return inView(
      element,
      () => {
        animate(
          element,
          { opacity: [0, 1], transform: ["translateY(18px)", "translateY(0px)"] } as MotionKeyframes,
          { duration: 0.45, ease: "easeOut" }
        );
      },
      { margin: "0px 0px -12% 0px" }
    );
  }, []);

  return (
    <div ref={ref} className={className} style={{ opacity: 1 }}>
      {children}
    </div>
  );
}

export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(element.children) as HTMLElement[];
    return inView(
      element,
      () => {
        animate(
          items,
          { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] } as MotionKeyframes,
          { duration: 0.4, delay: stagger(0.07), ease: "easeOut" }
        );
      },
      { margin: "0px 0px -10% 0px" }
    );
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
