import { useState, useEffect, useRef } from 'react';

export default function FourthSection() {
  const [bgColor, setBgColor] = useState('bg-transparent');

  const [opacity, setOpacity] = useState(0);
  const [scrollY, setScrollY] = useState(0);






  useEffect(() => {
    const handleScroll = () => {
         const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);




       const startScroll = 7000;  
      const endScroll = 7500;
      
      if (currentScrollY > startScroll) {
        const progress = Math.min(1, (currentScrollY - startScroll) / (endScroll - startScroll));
        setOpacity(progress);
        setBgColor('bg-black/70');
      } else {
        setOpacity(0);
        setBgColor('bg-transparent');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <section
  className="sticky top-0 h-screen flex items-start justify-start z-10 overflow-hidden"
>
  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
    style={{ 
      backgroundImage: "url('/pirelli 1.jpg')",
    }}
  />

  
  
  {/* Color Overlay */}
  <div
    className={`absolute inset-0 ${bgColor} transition-colors duration-500`}
  />
  
  {/* Content - Top Left */}
  <div className="relative z-10 text-white p-8 md:pl-40 mt-10 max-w-3xl transition-opacity duration-500"    style={{ opacity: opacity }}>
    <p className="text-2xl text-white/80 mb-2">
      GFH. Annual Report 2024
    </p>
     
    <p className="text-2xl   text-gray-400 mt-4">
      It's 2025 and our annual report work for leading investment bank GFH is looking app-solutely stunning! Enjoy.
    </p>
  </div>
</section>



      {/* Spacers for more scrolling */}
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
    </>
  );
}