"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";


import { motion } from "framer-motion";







export default function InnerNavbar() {






    

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={` top-0 left-0 w-full z-50 px-15 py-2 flex justify-between items-center bg-transparent transition-transform duration-900
        `}
    >
     
     
     
      <Link href="/" className="flex items-center">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={150}
          height={50}
          className="transition-all duration-300"
          loading="eager"
          fetchPriority="high"
          priority
        />
      </Link>




       <div className="flex flex-row  items-center">




    <div className="hidden md:flex items-center space-x-8 text-sm font-light tracking-wider group">
  <a href="#" className="hover:text-white text-gray-500 transition text-base flex items-center gap-2 group">
    Email
    <svg 
      className="w-5 h-5 transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M9 5l7 7-7 7"  
      />
    </svg>
  </a>
</div>



         <div className="bg-transparent w-2"/>





<button
  className="pointer-events-auto bg-black/30 backdrop-blur-sm text-white rounded-full p-2 transition-all duration-300 border border-white/70 ml-4 flex items-center justify-center w-8 h-8 group relative"
>
  {/* Single thin wide line */}
  <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300">
    <div className="w-3 h-[1px] bg-white/70 rounded-full"></div>
  </div>
  
  {/* Three thin lines (hamburger) */}
  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <div className="w-3 h-[1px] bg-white/70 rounded-full"></div>
    <div className="w-3 h-[1px] bg-white/70 rounded-full"></div>
    <div className="w-3 h-[1px] bg-white/70 rounded-full"></div>
  </div>
</button>



       </div>


      

    </motion.nav>
  );
}