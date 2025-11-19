import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0, xRatio: 0.5, yRatio: 0.5 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setPosition({
        x: event.clientX,
        y: event.clientY,
        xRatio: innerWidth ? event.clientX / innerWidth : 0.5,
        yRatio: innerHeight ? event.clientY / innerHeight : 0.5
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return position;
}

export { motion };
