import { useState, useEffect, useRef } from 'react';
import Link from "next/link";
import { useRouter } from 'next/navigation';





export default function SecondSection() {
  const [bgColor, setBgColor] = useState('bg-transparent');

  const [opacity, setOpacity] = useState(0);
  const [scrollY, setScrollY] = useState(0);


  useEffect(() => {
    const handleScroll = () => {
         const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);


      const startScroll = 1000;
      const endScroll = 1500;
      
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



  const router = useRouter();


  
  





  return (
    <>
      



        <Link  href="/firstRealProject" className=" cursor-pointer group">
        


        
         <section
  className="sticky top-0 h-screen flex items-start justify-start z-10 overflow-hidden"
>
  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
    style={{ 
      backgroundImage: "url('/IMG_5651.PNG')",
    }}
  />
  
  {/* Color Overlay */}
  <div
    className={`absolute inset-0 ${bgColor} transition-colors duration-500`}
  />
  
  {/* Content - Top Left */}
  <div className="relative z-10 text-white p-8 md:pl-40 mt-10 max-w-3xl transition-opacity duration-500"    style={{ opacity: opacity }}>
    <p className="text-2xl text-white/80 mb-2">
      EMCO World Cup Finalists Celebration 
    </p>
     


<p className="text-2xl text-gray-400 mt-4">2026 was the year Egypt reached the final and celebrated like champions.  EMCO opened its doors—and its double-decker bus—to host our national heroes in a victory parade that the world won't forget.</p>


    {/* <p className="text-2xl   text-gray-400 mt-4">
      It's 2025 and our annual report work for leading Bahraini bank GFH is 
      another platform of performance for the team and client.
    </p> */}
  </div>
       </section>

        
        </Link>
      
      
     














      {/* Spacers for more scrolling */}
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
    </>
  );
}