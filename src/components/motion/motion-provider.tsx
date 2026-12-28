"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/** Nạp tính năng animation theo kiểu lazy; tự tắt chuyển động nếu người dùng bật "reduce motion". */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
