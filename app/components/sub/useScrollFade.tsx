// hooks/useSectionFade.ts
"use client";
import { useEffect, useRef, useState } from "react";








export function useSectionFade(fadeDistance = 300) {
  const sectionRef = useRef<HTMLElement>(null);
  const [opacity, setOpacity] = useState(1);
  const [bgColor, setBgColor] = useState("bg-transparent");

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      // how far the section's top has scrolled above the viewport top
      const scrolledPast = -rect.top;

      if (scrolledPast > 0) {
        const progress = Math.min(1, scrolledPast / fadeDistance);
        const reversedProgress = 1 - progress;
        setOpacity(reversedProgress);
        setBgColor("bg-black/70");
      } else {
        setOpacity(1);
        setBgColor("bg-transparent");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fadeDistance]);

  return { sectionRef, opacity, bgColor };
}