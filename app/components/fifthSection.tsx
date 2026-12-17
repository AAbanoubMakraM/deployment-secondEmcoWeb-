// app/components/LearnHowSection.tsx
"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";


import Strategy from "./services/stratgey";
import Branding from "./services/branding";

import Services from "@/app/components/sub/servicesList";






export default function LearnHowSection() {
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
      <div className="flex flex-row mx-auto text-start pt-20 pl-20 pr-20">
        
        
        
       <motion.h2 
  initial={{ opacity: 0, y: 50 }}
  animate={{ 
    opacity: isInView ? opacityLearnHow : 0,
    y: isInView ? translateYLearnHow : 50  
  }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="text-[20px] font-light text-white mb-12 font-google-sans leading-relaxed"
>

  
  Human-first marketing: where strategy meets<br />purpose and ads actually matter;{" "}
  <span className="text-[#9ca3af] font-light">
    We rewrite {" "}<br />
    {/* <span className="underline underline-offset-2 text-[#9ca3af]">Work</span>{" "} */}
   marketing rules - building bridges to people.
  </span>
</motion.h2>


      
      
      
      
      
       <motion.div
       initial={{ opacity: 0, y: 50 }}
          animate={{ 
            opacity: isInView ? opacityWantToLoad : 0,
            y: isInView ? translateYWantToLoad : 50  
          }}
          transition={{ duration: 0.8 }}
       className="flex flex-col items-center ml-20">
         <div className="w-0.5 h-30 bg-white/50"></div>
  
           </motion.div>









       <div className="flex flex-col ml-5">

         <motion.h2 
         initial={{ opacity: 0, y: 50 }}
          animate={{ 
            opacity: isInView ? opacityWantToLoad : 0,
            y: isInView ? translateYWantToLoad : 50  
          }}
          transition={{ duration: 0.8 }}
          className=" text-[20px] font-normal w-70 text-white/70 mb-7 font-google-sans"
        >
         Want to load three more projects here and now? <br />
       
        </motion.h2>
      
      
      <motion.h2 
        initial={{ opacity: 0, y: 50 }}
          animate={{ 
            opacity: isInView ? opacityWantToLoad : 0,
            y: isInView ? translateYWantToLoad : 50  
          }}
          transition={{ duration: 0.8  }}
          className="  text-[18px] font-normal w-70 text-gray-400 mb-12 font-google-sans"
        >
         More<br />
         
        </motion.h2>

       </div>

       














           <motion.div
        initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: opacityWantToLoad, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8  }}
       className="flex flex-col items-center">
         <div className="w-0.5 h-30 bg-white/50"></div>
  
           </motion.div>








       <div className="flex flex-col ml-5">

         <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: opacityWantToLoad, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="  text-[20px] font-normal w-70 text-white/70  mb-7 font-google-sans"
        >
         View our complete portfolio of work <br />
         </motion.h2>
      

      
      <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: opacityWantToLoad, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="   text-[18px] font-normal w-80  text-gray-400 mb-12 font-google-sans"
        >
         Portfolio<br />
         </motion.h2>

       </div>










      








 










 
    
    
    
    
    
    
      </div>
   
   
   


     
   
















  
      <section>
            {/* ////service section */}
      




      
      
         <Services />

   
   
   
   
   
   
   
   
   
      </section>
   
   

    




{/* 


      <Strategy />

      <Branding />

          */}


























































































   
    </section>
  );
}