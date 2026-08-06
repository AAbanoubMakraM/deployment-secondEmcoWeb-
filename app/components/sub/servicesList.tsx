// app/components/LearnHowSection.tsx
"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";


import Strategy from "@/app/components/services/stratgey";
import Branding from "@/app/components/services/branding";
import Communication from "@/app/components/services/Communication";








export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });


  const [scrollY, setScrollY] = useState(0);
 
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrollProgress = Math.max(0, Math.min(1, -rect.top / window.innerHeight));
        setScrollY(scrollProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

   
  let translateYLearnHow = 0;
  if (scrollY > 0.1) translateYLearnHow = -20;
  if (scrollY > 0.2) translateYLearnHow = -40;
 


  let opacityLearnHow = 1;
  if (scrollY > 0.1) opacityLearnHow = 0.5;
  if (scrollY > 0.2) opacityLearnHow = 0.3;
  if (scrollY > 0.3) opacityLearnHow = 0;
 


  let translateYWantToLoad = 0;
   if (scrollY > 0.1) translateYWantToLoad = -20;
  if (scrollY > 0.2) translateYLearnHow = -40;


    let opacityWantToLoad = 1;
  if (scrollY > 0.1) opacityWantToLoad = 0.5;
  if (scrollY > 0.2) opacityWantToLoad = 0.3;
  if (scrollY > 0.3) opacityWantToLoad = 0;


  return (
    <section 
      ref={sectionRef}
      className="min-h-screen bg-[#222222] "
    >
    
    
    
    
    










    
    
    
      {/* ////////learn more section */}
      <div className="flex flex-row mx-auto text-start p-20">
        
     







 


 








      








 










 
    
    
    
    
    
    
      </div>
   
   
   




















  
      
   
   






 <section className="sticky top-0 h-screen pt-15 overflow-hidden lg:text-5xl font-light text-white ml-70 font-google-sans">
  Services:
</section>





<div className="relative z-10">
  <Strategy />
  <Branding />
  <Communication />
</div>























































































   
    </section>
  );
}