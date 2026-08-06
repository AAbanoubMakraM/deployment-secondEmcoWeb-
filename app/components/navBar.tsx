"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Menu from "./sub/Menu";
import { useMenu } from "./sub/MenuContext";

import { motion } from "framer-motion";



export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  // const [isOpen, setIsOpen] = useState(false);

 const {isOpen , toggleMenu} = useMenu();



  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);








useEffect(() => {
  document.body.style.overflow = isOpen ? "hidden" : "";
  return () => {
    document.body.style.overflow = "";
  };
}, [isOpen])








  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 px-25 py-2 flex justify-between items-center bg-transparent transition-transform duration-900 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      
        



      >



        <motion.div
         animate={{
        y: isOpen ? -300 : 0,
          opacity: isOpen ? 0 : 1,
         filter: isOpen ? "blur(8px)" : "blur(0px)",
       }}


         transition={{ duration: 1.0, ease: "easeOut" }}
        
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
        </motion.div>
        

        <div className="flex flex-row items-center">
          <motion.div 
           animate={{
        y: isOpen ? -300 : 0,
         opacity: isOpen ? 0 : 1,
         filter: isOpen ? "blur(8px)" : "blur(0px)",
        
       }}
  transition={{ duration: 1.0, ease: "easeOut" }}
          
          
          className="hidden md:flex items-center space-x-8 text-sm font-light tracking-wider group">
            <a href="#" className="hover:text-white text-gray-500 transition text-xl flex items-center gap-2 group">
              Email
              <svg
                className="w-5 h-5 transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          <div className="bg-transparent w-2" />

          
          
          
          
          <button
           onClick={toggleMenu}
            // onClick={() => setIsOpen((prev) => !prev)}
            className="pointer-events-auto bg-black/30 backdrop-blur-sm text-white rounded-full p-2 transition-all duration-300 border border-white/70 ml-4 flex items-center justify-center w-12 h-12 group relative z-50"
          >
            <div
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                isOpen ? "opacity-0" : "group-hover:opacity-0"
              }`}
            >
              <div className="w-6 h-[1px] bg-white/70 rounded-full"></div>
            </div>

            <div
              className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 transition-opacity duration-300 ${
                isOpen ? "opacity-0" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              <div className="w-6 h-[1px] bg-white/70 rounded-full"></div>
              <div className="w-6 h-[1px] bg-white/70 rounded-full"></div>
              <div className="w-6 h-[1px] bg-white/70 rounded-full"></div>
            </div>

            <div
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                isOpen ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="relative w-6 h-[1px]">
                <div className="absolute inset-0 bg-white/70 rounded-full rotate-45"></div>
                <div className="absolute inset-0 bg-white/70 rounded-full -rotate-45"></div>
              </div>
            </div>
          </button>
       
       
       
       
       
       
       
       
       
        </div>
      </nav>

      <Menu  />
    </>
  );
}