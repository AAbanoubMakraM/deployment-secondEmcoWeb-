"use client";
import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";




export const OverlapSectionWithHero = ({ 
  children, 
  className = ""
}: { 
  children: ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // The section slides up from below
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["30vh", "0vh"] // Starts 30vh below, ends at 0
  );

  // Optional: slightly scale down the hero as it gets covered
  const heroScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1, 0.9]
  );

  return (
    <motion.section
      ref={ref}
      style={{ 
        y,
        scale: heroScale,
        position: "relative",
        zIndex: 20,
        transformOrigin: "top center"
      }}
      className={`w-full ${className}`}
    >
      {children}
    </motion.section>
  );
};