'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

export function CountUp({
  end,
  suffix = '',
  duration = 1.6,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || duration <= 0) {
      setCount(end);
      return;
    }

    let frameId: number | null = null;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(progress < 1 ? Math.floor(eased * end) : end);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [inView, end, duration]);

  const formatted = Math.abs(end) >= 1000 ? count.toLocaleString() : String(count);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}