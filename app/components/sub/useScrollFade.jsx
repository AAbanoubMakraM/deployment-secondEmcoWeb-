import { useEffect, useRef, useState } from 'react';



export function useScrollFade(startOffset = 0, endOffset = 300) {
  const ref = useRef(null);
  const [opacity, setOpacity] = useState(1);
  const [bgColor, setBgColor] = useState('bg-transparent');

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      // distance from top of viewport to top of this element
      const triggerPoint = rect.top;

      // start fading when element's top is `startOffset` px below viewport top,
      // finish fading by the time it's `endOffset` px below
      if (triggerPoint < startOffset) {
        const progress = Math.min(
          1,
          (startOffset - triggerPoint) / (startOffset - endOffset === 0 ? 1 : startOffset - endOffset)
        );
        setOpacity(1 - progress);
        setBgColor('bg-black/70');
      } else {
        setOpacity(1);
        setBgColor('bg-transparent');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [startOffset, endOffset]);

  return { ref, opacity, bgColor };
}


