"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollSectionProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // Higher = moves faster
  offset?: string[]; // Start and end offset
}




export const ScrollSection = ({ 
  children, 
  className = "", 
  speed = 0.5,
  offset = ["start end", "end start"]
}: ScrollSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as any // ["start end", "end start"]
  });

  // Transform scroll progress to Y movement
  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  );
};