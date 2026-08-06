



"use client";

import InnerNavbar from "@/app/components/innerNavBar";

import { motion, useScroll, useTransform , AnimatePresence } from "framer-motion";
import AnimatedImageProps from "@/app/components/sub/AnimatedImageProps";

import { useRef ,useState } from "react";


import Contact from "@/app/components/Contact";

import FirstProjectsDisplay from "@/app/components/firstProjectsDisplay";



export default function AnotherPage() {
//    const ref = useRef(null);
  

   
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"] // ← Element enters and leaves viewport
//   });

//   // EXACT same effect as whileInView:
//   // - Starts at y:100, opacity:0
//   // - Ends at y:0, opacity:1
//   // - Stays at y:0, opacity:1 while in view
// const y = useTransform(scrollYProgress, [0, 0.15], [100, 0]);
// const opacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  const [showMore, setShowMore] = useState(false);


  return (
    <main className="min-h-screen bg-[#222222]  ">
     
     
       <InnerNavbar />
     


     
         <motion.div 
           initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
         className="px-10 md:px-16 pt-10 pb-12">
        <h1 className="text-4xl md:text-5xl font-light">
          <span className="text-white">EMCO</span>{' '}
          <span className="text-white/50">World Cup Finalists Celebration 2026</span>
        </h1>
      </motion.div>



     
      <motion.div
         initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full px-10 md:px-16">
        <img
          src="/IMG_5651.png"
          alt="GFH Annual Report 2024"
          className="w-full h-auto object-cover"
        />
      </motion.div>
     
     

     







   
      {/* <motion.div
      ref={ref}
      style={{ y, opacity }}
      className="w-full px-10 md:px-16"
    >
      <img
        src="/pro2.webp"
        alt="GFH Annual Report 2024"
        className="w-full h-auto object-cover"
      />
    </motion.div>
    */}

 


 
      <AnimatedImageProps  src="/secondwc.PNG" alt="Image 1" />

 












  <AnimatedImageProps 
      className="w-1/2 px-10 md:px-16 flex flex-row"
      src="/thirdwc.jpeg"
      alt="GFH Annual Report 2024"
    >
      <img
        src="/thirdwc.jpeg"
        alt="GFH Annual Report 2024"
        className="w-full h-auto object-cover"
      />
      
      <div className="w-full md:w-1/2 h-[560px] bg-[#222222] flex flex-col justify-between p-12">
       
       







       <AnimatePresence mode="wait">
  {!showMore ? (
    <motion.div
      key="normal"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col justify-between h-full"
    >
      <div>
        <h2 className="text-3xl font-light text-white mb-6 w-70">
          Perfect Work.
        </h2>
        <p className="text-sm text-gray-400">
          Hisham Alrayes. CEO. GFH.
        </p>
      </div>

      <div 
        onClick={() => setShowMore(true)} 
        className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors w-fit cursor-pointer"
      >
        <span className="text-lg transition-transform duration-300 group-hover:rotate-90">+</span>
        <span className="hidden group-hover:inline">View</span>
        <span className="group-hover:hidden">Details</span>
      </div>
    </motion.div>
  ) : (
   
    






<motion.div
  key="expanded"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -30 }}
  transition={{ duration: 0.4 }}
  className="flex flex-col justify-between h-full"
>

  <div className="w-150 h-full border-l border-white/20 pl-6 overflow-y-auto overflow-x-hidden scrollbar-hide">
   

   

    <p className="text-white/80 text-4xl leading-normal mb-8 w-150">
      A perfect platform for tasty print design
    </p>
   
    <div className="flex gap-6 text-sm text-gray-400 w-150">
       We’ve been proud partners of GFH since 2015, working alongside their team to help define and evolve their brand through the years. From our original rebrand in 2013 to today, we’ve created all of GFH’s annual report designs. With each year, we have pursued the outer edge of graphic design, storytelling and brand expression. In 2025 we raised the bar again, with a prestigious new report based on the theme of Platforms for Performance.

The creative challenge
We were appointed to create GFH’s 2025 Annual Report after another successful year and the client wanted to apply the same Platforms for Performance theme from the calendar project without it feeling repetitive. The creative team at Unisono took on this challenge and set to work creating an annual report that was infused with platform design cues in a manner that avoided a “seen this before somewhere” reaction.
    </div>




     <div className="flex gap-6 text-sm text-gray-400 w-150">
       We’ve been proud partners of GFH since 2015, working alongside their team to help define and evolve their brand through the years. From our original rebrand in 2013 to today, we’ve created all of GFH’s annual report designs. With each year, we have pursued the outer edge of graphic design, storytelling and brand expression. In 2025 we raised the bar again, with a prestigious new report based on the theme of Platforms for Performance.

The creative challenge
We were appointed to create GFH’s 2025 Annual Report after another successful year and the client wanted to apply the same Platforms for Performance theme from the calendar project without it feeling repetitive. The creative team at Unisono took on this challenge and set to work creating an annual report that was infused with platform design cues in a manner that avoided a “seen this before somewhere” reaction.
    </div>


     <div className="flex gap-6 text-sm text-gray-400 w-150">
       We’ve been proud partners of GFH since 2015, working alongside their team to help define and evolve their brand through the years. From our original rebrand in 2013 to today, we’ve created all of GFH’s annual report designs. With each year, we have pursued the outer edge of graphic design, storytelling and brand expression. In 2025 we raised the bar again, with a prestigious new report based on the theme of Platforms for Performance.

The creative challenge
We were appointed to create GFH’s 2025 Annual Report after another successful year and the client wanted to apply the same Platforms for Performance theme from the calendar project without it feeling repetitive. The creative team at Unisono took on this challenge and set to work creating an annual report that was infused with platform design cues in a manner that avoided a “seen this before somewhere” reaction.
    </div>
  </div>







  <div 
    onClick={() => setShowMore(false)} 
    className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors w-fit cursor-pointer"
  >
    <span className="text-lg transition-transform duration-300 group-hover:rotate-90">×</span>
    <span className="hidden group-hover:inline">Close</span>
    <span className="group-hover:hidden">Back</span>
  </div>
</motion.div>






  )}
</AnimatePresence>


       
       
       
     
     
     
     
     
     
     
      </div>
    </AnimatedImageProps>








      <AnimatedImageProps  src="/fourthwc.jpeg" alt="Image 1" />

 
      <AnimatedImageProps  src="/fourthonewc.jpeg" alt="Image 1" />

 
      <AnimatedImageProps  src="/fifthwc.PNG" alt="Image 1" />

 

      <AnimatedImageProps  src="/siixthonewc.jpeg" alt="Image 1" />


 
      {/* <AnimatedImageProps  src="/sixthwc.jpeg" alt="Image 1" /> */}

 
 
      <AnimatedImageProps  src="/seventhwc.jpeg" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/eighthwc.jpeg" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/ninthwc.jpeg" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/tenthwc.jpeg" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/eleventhwc.jpeg" alt="Image 1" />

 
{/*  
 
      <AnimatedImageProps  src="/pro12.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro13.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro14.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro15.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro16.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro17.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro18.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro19.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro20.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro21.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro22.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro23.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro24.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro25.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro26.webp" alt="Image 1" />

 
 
      <AnimatedImageProps  src="/pro27.webp" alt="Image 1" />





 */}

     <motion.div     

      initial = {{y: 100 , opacity: 0}}
      whileInView = {{y : 0 , opacity : 1}}
      transition={{duration :  0.5, ease : 'easeOut'  }} 
      viewport={{ once: false  , amount : 0.5 }}
      >


    <p   style={{ fontFamily: 'var(--font-roboto)'}}className=" pl-25 text-4xl pt-10">Annual report projects are<br/>the best platform for our graphic<br/>design skills .</p>
 
      <p   style={{ fontFamily: 'var(--font-roboto)'}}className=" pl-25 pt-10 text-xl">Liam Farrell. Creative Director & Partner.</p>



     </motion.div>



 



    <div className="h-30"></div>








<motion.div
 initial= {{y: 100 , opacity : 0}}
 whileInView = {{y : 0 , opacity : 1}}
transition={{duration : 0.5 , ease : 'easeOut'}}
viewport={{once : false}}
className="flex  flex-row"   
 >
  
  <motion.div
        
       className="flex flex-col items-center ml-20">
         <div className="w-0.5 h-36 bg-white/50"></div>
  
           </motion.div>









       <div className="flex flex-col ml-5">

         <motion.h2 
          
          className=" text-[20px] font-normal w-70 text-white/70 mb-7 font-google-sans"
        >
        Want to work with us on your startegic brand, design or digital project? <br />
       
        </motion.h2>
      
      
      <motion.h2 
         
          className="  text-[18px] font-normal w-70 text-gray-400 mb-12 font-google-sans"
        >
         More<br />
         
        </motion.h2>

       </div>

</motion.div>








   
  

  <FirstProjectsDisplay />










  <Contact />









{/* 

  <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false  }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full px-10 md:px-16">
        <img
          src="/pro4.webp"
          alt="GFH Annual Report 2024"
          className="w-full h-auto object-cover"
        />
      </motion.div>
    */}

















    </main>
  );
}