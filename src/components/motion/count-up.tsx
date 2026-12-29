"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Số chạy từ 0 khi cuộn tới. HTML ban đầu luôn là số thật (cho Google và khi tắt JS). */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString("vi-VN")),
    });
    return () => {
      controls.stop();
      el.textContent = value.toLocaleString("vi-VN");
    };
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("vi-VN")}
    </span>
  );
}
