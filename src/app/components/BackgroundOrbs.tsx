/* eslint-disable react/no-array-index-key */
"use client";

import { motion, useMousePosition } from "@/app/components/useMousePosition";
import { useMemo } from "react";

type Orb = {
  color: string;
  size: number;
  top: string;
  left: string;
  delay: number;
  opacity: number;
};

const generateOrbs = (): Orb[] => [
  { color: "rgba(57,73,171,0.45)", size: 480, top: "8%", left: "10%", delay: 0, opacity: 0.6 },
  { color: "rgba(124,77,255,0.35)", size: 380, top: "62%", left: "75%", delay: 0.4, opacity: 0.7 },
  { color: "rgba(249,168,38,0.3)", size: 420, top: "35%", left: "68%", delay: 0.2, opacity: 0.5 },
  { color: "rgba(13,148,136,0.25)", size: 360, top: "70%", left: "12%", delay: 0.6, opacity: 0.55 }
];

export function BackgroundOrbs() {
  const { xRatio, yRatio } = useMousePosition();
  const orbs = useMemo(() => generateOrbs(), []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className="rounded-full blur-3xl"
          style={{
            background: orb.color,
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            opacity: orb.opacity
          }}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: orb.opacity,
            x: (xRatio - 0.5) * 60,
            y: (yRatio - 0.5) * 60
          }}
          transition={{ duration: 2, delay: orb.delay, type: "spring" }}
        />
      ))}
    </div>
  );
}
