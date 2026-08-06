"use client";
import { useRef } from "react";
import { useScroll, motion, useTransform, useMotionTemplate } from "motion/react";

interface TextRevealProps {
  text: string;
  className?: string;
}



export const TextReveal = ({ text, className = "" }: TextRevealProps) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.4", "center center"] // Triggers when 40% of section enters viewport
  });

  const words = text.split(" ");

  return (
    <div 
      ref={container}
      className={`flex items-center justify-center min-h-screen ${className}`}
    >
      <div className="w-[85%] max-w-6xl mx-auto flex flex-wrap justify-center gap-x-4 gap-y-2">
        {words.map((word, index) => {
          const start = index / words.length;
          const end = start + 1 / words.length;
          
          return (
            <Word
              key={index}
              word={word}
              start={start}
              end={end}
              scrollProgress={scrollYProgress}
            />
          );
        })}
      </div>
    </div>
  );
};

interface WordProps {
  word: string;
  start: number;
  end: number;
  scrollProgress: any;
}

const Word = ({ word, start, end, scrollProgress }: WordProps) => {
  const letters = word.split("");
  const amount = end - start;
  const step = amount / letters.length;

  return (
    <span className="inline-block whitespace-nowrap">
      {letters.map((letter, i) => {
        // Stagger the animation for each letter
        const begin1 = start - step * (i + 3);
        const stop1 = start + step * (i + 1);
        
        const begin2 = start - step * i;
        const stop2 = start + step * (i + 1);

        // Scale transforms (starts big and compressed)
        const scaleX = useTransform(scrollProgress, [begin1, stop1], [1.8, 1]);
        const scaleY = useTransform(scrollProgress, [begin1, stop1], [0.1, 1]);
        
        // Blur and brightness transforms
        const blur = useTransform(scrollProgress, [begin2, stop2], [12, 0]);
        const brightness = useTransform(scrollProgress, [begin2, stop2], ["20%", "100%"]);
        
        const filter = useMotionTemplate`blur(${blur}px) brightness(${brightness})`;

        return (
          <motion.span
            key={i}
            className="inline-block will-change-transform"
            style={{
              filter,
              scaleX,
              scaleY,
              willChange: 'filter, transform',
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        );
      })}
    </span>
  );
};