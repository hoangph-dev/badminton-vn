"use client";

import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

/** Thanh ngang dài dần tới `percent` khi cuộn tới. */
export function GrowBar({ percent, className }: { percent: number; className?: string }) {
  return (
    <m.div
      aria-hidden
      className={cn("h-full origin-left rounded-full", className)}
      style={{ width: `${percent}%` }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
