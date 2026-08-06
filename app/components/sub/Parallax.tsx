"use client";
import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";




export const ParallaxStackingSection = ({ 
  children, 
  className = "",
  zIndex = 50,
  speed = 0.5, // Higher = faster overlap
}: { 
  children: ReactNode;
  className?: string;
  zIndex?: number;
  speed?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Multiple transforms for more complex stacking
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, `-${speed * 50}vh`]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 1],
    [1, 1.02, 0.95]
  );

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["0px", "0px", "20px"]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1, 0.2]
  );

  return (
    <motion.section
      ref={ref}
      style={{ 
        y,
        scale,
        borderRadius,
        opacity,
        position: "sticky",
        top: 0,
        zIndex,
        originY: 0,
      }}
      className={`w-full min-h-screen overflow-hidden ${className}`}
    >
      {children}
    </motion.section>
  );
};