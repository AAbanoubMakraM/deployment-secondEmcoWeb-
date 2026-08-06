

"use client";

import Image from "next/image";

import { motion, useScroll, useTransform , AnimatePresence } from "framer-motion";
import { useRef  , useState} from "react";











export default function FirstProjectsDisplay() {


  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);



  

 // Mouse drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftStart(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = "grabbing";
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftStart - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = "grab";
    }
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftStart(scrollContainerRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftStart - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Arrow scroll functions
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -500,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 500,
        behavior: "smooth",
      });
    }
  };













  return (
    <motion.section
       ref={scrollContainerRef}
     initial = {{y: 100 , opacity : 0}}
  whileInView={{y : 0 , opacity : 1}}
 viewport={{once : false}}
 transition={{duration : 0.5 , ease : 'easeOut'}}
    





    className="w-full h-screen bg-[#222222] py-24 px-10 md:px-16 flex flex-row overflow-hidden ">






     <div className="relative">

    






        <div  
        
      
            className="bg-[#222222] flex overflow-x-auto gap-8 snap-x snap-mandatory scroll-smooth pb-4 hide-scrollbar cursor-grab select-none"
            style={{ scrollBehavior: "smooth" }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        
        
        >



<div



className=" group relative flex flex-row  w-[400px] h-full overflow-hidden   cursor-pointer">



    <div className="w-0.5 h-82 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 "></div>



  <div className="flex flex-col">


 <p className="text-1xl text-gray-400 tracking-wide mb-8 group-hover:translate-x-10 
                       transition-all duration-500">
        Bahrain Rugby.<br/>Branding
      </p>



   <div className="group relative ">



      
     <Image
     src='/ig1.jpeg'
     alt="first"
     width={400}
     height={100}
     />


        <div className="absolute inset-0 bg-black/0 group-hover:bg-[#222222]/70 transition-colors duration-500" />


   <p className="absolute bottom-6 left-6 right-6 text-sm text-gray-200 leading-relaxed
                       opacity-0 
                       group-hover:opacity-100 group-hover:translate-x-3 
                       transition-all duration-500 z-10">
          Transform Award winning identity for Bahrain Rugby Federation launched
          designed by Unisono. The fast-paced logo and collaterals are helping the
          nation's sporting endeavors to score big.
        </p>


   </div>

  </div>








</div>









   <div className="w-5"></div>











<div



className=" group relative flex flex-row  w-[400px] h-full overflow-hidden   cursor-pointer">



    <div className="w-0.5 h-82 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 "></div>



  <div className="flex flex-col">


 <p className="text-1xl text-gray-400 tracking-wide mb-8 group-hover:translate-x-10 
                       transition-all duration-500">
        Bahrain Rugby.<br/>Branding
      </p>



   <div className="group relative ">



      
     <Image
     src='/ig1.jpeg'
     alt="first"
     width={400}
     height={100}
     />


        <div className="absolute inset-0 bg-black/0 group-hover:bg-[#222222]/70 transition-colors duration-500" />


   <p className="absolute bottom-6 left-6 right-6 text-sm text-gray-200 leading-relaxed
                       opacity-0 
                       group-hover:opacity-100 group-hover:translate-x-3 
                       transition-all duration-500 z-10">
          Transform Award winning identity for Bahrain Rugby Federation launched
          designed by Unisono. The fast-paced logo and collaterals are helping the
          nation's sporting endeavors to score big.
        </p>


   </div>

  </div>








</div>












   <div className="w-5"></div>











<div



className=" group relative flex flex-row  w-[400px] h-full overflow-hidden   cursor-pointer">



    <div className="w-0.5 h-82 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 "></div>



  <div className="flex flex-col">


 <p className="text-1xl text-gray-400 tracking-wide mb-8 group-hover:translate-x-10 
                       transition-all duration-500">
        Bahrain Rugby.<br/>Branding
      </p>



   <div className="group relative ">



      
     <Image
     src='/ig1.jpeg'
     alt="first"
     width={400}
     height={100}
     />


        <div className="absolute inset-0 bg-black/0 group-hover:bg-[#222222]/70 transition-colors duration-500" />


   <p className="absolute bottom-6 left-6 right-6 text-sm text-gray-200 leading-relaxed
                       opacity-0 
                       group-hover:opacity-100 group-hover:translate-x-3 
                       transition-all duration-500 z-10">
          Transform Award winning identity for Bahrain Rugby Federation launched
          designed by Unisono. The fast-paced logo and collaterals are helping the
          nation's sporting endeavors to score big.
        </p>


   </div>

  </div>








</div>




















   <div className="w-5"></div>











<div



className=" group relative flex flex-row  w-[400px] h-full overflow-hidden   cursor-pointer">



    <div className="w-0.5 h-82 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 "></div>



  <div className="flex flex-col">


 <p className="text-1xl text-gray-400 tracking-wide mb-8 group-hover:translate-x-10 
                       transition-all duration-500">
        Bahrain Rugby.<br/>Branding
      </p>



   <div className="group relative ">



      
     <Image
     src='/ig1.jpeg'
     alt="first"
     width={400}
     height={100}
     />


        <div className="absolute inset-0 bg-black/0 group-hover:bg-[#222222]/70 transition-colors duration-500" />


   <p className="absolute bottom-6 left-6 right-6 text-sm text-gray-200 leading-relaxed
                       opacity-0 
                       group-hover:opacity-100 group-hover:translate-x-3 
                       transition-all duration-500 z-10">
          Transform Award winning identity for Bahrain Rugby Federation launched
          designed by Unisono. The fast-paced logo and collaterals are helping the
          nation's sporting endeavors to score big.
        </p>


   </div>

  </div>








</div>

















        </div>











     </div>



























































  


    
     

    </motion.section>
  );
}