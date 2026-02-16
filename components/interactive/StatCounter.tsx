"use client";

import { useRef, useEffect, useState } from "react";

interface StatCounterProps {
  target: number;
  suffix: string;
  label: string;
}

export default function StatCounter({ target, suffix, label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(`0${suffix}`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);

    function animate() {
      const duration = 1400;
      const start = performance.now();

      function tick(now: number) {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 4);
        setDisplay(Math.floor(ease * target) + suffix);
        if (t < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    }

    return () => observer.disconnect();
  }, [target, suffix]);

  return (
    <div className="stat" ref={ref} data-reveal>
      <span className="stat__number">{display}</span>
      <span className="stat__label">{label}</span>
    </div>
  );
}
