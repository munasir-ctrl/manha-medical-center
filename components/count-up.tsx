'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface CountUpProps {
  end: number;
  start?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
  className?: string;
}

export function CountUp({
  end,
  start = 0,
  prefix = '',
  suffix = '',
  duration = 1.4,
  decimals = 0,
  className = '',
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [value, setValue] = useState(start);

  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || duration <= 0) {
      setValue(end);
      return;
    }

    let frameId: number | null = null;
    let startTime: number | null = null;
    const totalMs = duration * 1000;
    const factor = Math.pow(10, decimals);

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / totalMs, 1);
      // Matches Manha's [0.16, 1, 0.3, 1] deceleration feel
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = start + (end - start) * eased;

      if (progress < 1) {
        setValue(decimals > 0 ? Math.round(current * factor) / factor : Math.floor(current));
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [inView, start, end, duration, decimals]);

  const formatted =
    decimals > 0
      ? value.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.abs(end) >= 1000
        ? Math.round(value).toLocaleString('en-US')
        : String(Math.round(value));

  return (
    <span ref={ref} className={`inline-block tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}