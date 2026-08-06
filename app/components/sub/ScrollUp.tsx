"use client";
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, ReactNode } from "react";

interface ScrollUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

export const ScrollUp = ({ 

  children, 
  className = "", 
  delay = 0, 
  duration = 0.6,
  distance = 60,
  once = true 
}: ScrollUpProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.2 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else if (!once) {
      controls.start("hidden");
    }
  }, [isInView, controls, once]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { 
          opacity: 0, 
          y: distance,
          scale: 0.95
        },
        visible: { 
          opacity: 1, 
          y: 0,
          scale: 1,
          transition: {
            duration: duration,
            delay: delay,
            ease: [0.25, 0.1, 0.25, 1] // Custom easing for smooth effect
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};