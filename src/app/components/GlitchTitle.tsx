"use client";

import { MotionValue, motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

type GlitchTitleProps = {
  text: string;
  intensity?: number;
  className?: string;
};

export function GlitchTitle({ text, intensity = 12, className }: GlitchTitleProps) {
  const [hovered, setHovered] = useState(false);
  const progress = useSpring(hovered ? intensity : 0, { stiffness: 260, damping: 18 });
  const skew = useTransform(progress as MotionValue<number>, [0, intensity], [0, 1.4]);
  const blur = useTransform(progress, [0, intensity], ["0px", "4px"]);

  useEffect(() => () => progress.stop(), [progress]);

  return (
    <motion.h1
      className={`gradient-text text-balance text-5xl font-semibold leading-tight md:text-7xl ${className ?? ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ skewY: skew, filter: blur }}
    >
      {text}
    </motion.h1>
  );
}
