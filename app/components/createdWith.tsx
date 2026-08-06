




"use client";
 import { ScrollUp } from "./sub/ScrollUp";

import Navbar from "@/app/components/navBar";
import { motion, useScroll, useTransform } from "framer-motion";

import Image from "next/image";
import { useState } from 'react';








export default function CreatedWith() {

  
 

  const images = [
  '/logo1.png',
  '/logo2.png',
  '/logo3.png',
  '/logo4.png',
  
];


  const [activeIndex, setActiveIndex] = useState(0);



  return (
    <section  className=" sticky top-0 flex flex-col items-start justify-start  bg-[#222222] text-white text-4xl">
   
   
    


<motion.div className="pt-50 pl-7 flex items-center gap-4">
  <span className="text-5xl font-light  tracking-wide leading-3">
    Created* with 
  </span>
  <span className="text-gray-300/70 text-5xl font-light   leading-3">
    EMCO
  </span>
 
</motion.div>
     


     
    
    
    
   <div className=" justify-center flex  flex-col items-center w-full h-full pt-15">


     {/* Image Container */}
      <div className="relative h-full w-full overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Slide ${index + 1}`}
              className="h-full w-full object-cover flex-shrink-0"
            />
          ))}
        </div>
      </div>




   {/* Dots */}
      <div className="flex gap-3 mt-8">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-3.5 h-3.5 rounded-full transition-colors duration-300 ${
              index === activeIndex ? 'bg-white' : 'bg-white/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

   </div>

 

 

  

    
    
    
    
    
    </section>
  );
}




 