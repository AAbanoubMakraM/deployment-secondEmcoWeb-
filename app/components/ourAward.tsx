

"use-client";




import Image from "next/image";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import Think  from '@/app/components/process/Think'

import Create  from '@/app/components/process/Create'
import Produce  from '@/app/components/process/Produce'




export default function OurAward() {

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

   
  let translateYPicture = 0;
  if (scrollY > 0.1) translateYPicture = -20;
  if (scrollY > 0.2) translateYPicture = -40;





    let translateYOurAward = 0;
  if (scrollY > 0.1) translateYOurAward = -30;
  if (scrollY > 0.2) translateYOurAward = -60;
  if (scrollY > 0.4) translateYOurAward = -90;

  return (
    <section 
     ref={sectionRef}
    className=" w-full bg-[#222222]  pt-20 pb-20">


    <div className="flex">

  {/* Left text panel */}
      <motion.div 
      initial={{ opacity: 1, y: 50 }}
  animate={{     
    y: isInView ? translateYOurAward : 50  
  }}
  transition={{ duration: 0.8, delay: 0.2 }}
      className="w-full md:w-[50%] flex flex-col justify-center px-10 md:px-16 z-10">
        <p className="text-sm text-gray-400 tracking-wide mb-6">
          Our Award Winning Methodology
        </p>

        <h2 className="text-4xl md:text-5xl font-light text-white leading-tight">
          Our clients work with us{' '}
          <span className="text-white/50">because</span> we are their{' '}
          <span className="text-white/50">partners, with a process</span>
        </h2>


      </motion.div>



      {/* Right image */}
      <motion.div 
      initial={{ opacity: 1, y: 50 }}
  animate={{     
    y: isInView ? translateYPicture : 50  
  }}
  transition={{ duration: 0.8, delay: 0.2 }}
      className="hidden md:block relative flex-1 h-full">
        <img
          src="/METHODiMAGE.jpg"
          alt="Team collaborating"
          className="  inset-0 w-full h-full object-cover"
        />

        {/* Gradient blend into dark background on the left edge */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#222222] via-[#222222]/40 to-transparent" />
      </motion.div>

    </div>
    


   {/* Bottom row: paragraph text, no buttons */}
        <motion.div 
      initial={{ opacity: 1, y: 50 }}
  animate={{     
    y: isInView ? translateYOurAward : 50  
  }} className="px-10 md:px-16 mt-16">
        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
          As a wise man once said, "you have to trust in the process". You want to know 
          your expert brand partner has the proven methodology to foster collaboration 
          from your stakeholders. We believe in getting the strategy right… before we 
          all get creative. We know clarity of purpose and a project vision ensures we 
          all have the same successful 'end' in mind. Our process delivers results every time.
        </p>
      </motion.div>

  
 <section className="sticky top-0 h-screen pt-15 overflow-hidden lg:text-4xl font-light text-white ml-70 font-google-sans">
  Process:
</section>
    






    <Think />
     <Create />

     <Produce />



    <section className="h-screen bg-transparent" />
      
      
      
      
      
       <section className=" flex flex-row  transform translate-y-15">
        
       

              <motion.div
       
       className="flex flex-col items-center ml-70 ">
         <div className="w-0.5 h-30 bg-white/50"></div>
  
           </motion.div>










       <div className="flex flex-col ml-5 ">

         <motion.h2 
          
          className=" text-[20px] font-normal w-100 text-white/70 mb-8   font-google-sans"
        >
         Want to work with us on your branding, design or web project?
        </motion.h2>
      
      
      <motion.h2 
      
          className="  text-[18px] font-normal w-70 text-gray-400 mb-15 font-google-sans"
        >
        Email
         
        </motion.h2>

       </div>
























              <motion.div
       
       className="flex flex-col items-center ml-30 ">
         <div className="w-0.5 h-30 bg-white/50"></div>
  
           </motion.div>










       <div className="flex flex-col ml-5 ">

         <motion.h2 
          
          className=" text-[20px] font-normal w-100 text-white/70 mb-10   font-google-sans"
        >
        Want to read more into our award winning methodology?




        </motion.h2>
      
      
      <motion.h2 
      
          className="  text-[18px] font-normal w-70 text-gray-400 mb-15 font-google-sans"
        >
        
           Process
         
        </motion.h2>

       </div>














       </section>



    </section>




  );
}