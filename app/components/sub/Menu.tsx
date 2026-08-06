"use client";

import { useMenu } from "@/app/components/sub/MenuContext";

export default function Menu() {
  const { isOpen, closeMenu } = useMenu();



  return (
    <div
      className={`fixed inset-0 z-40 bg-black/90 backdrop-blur-md text-white flex flex-col items-start justify-center gap-8 transition-all duration-500 ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
   
   
   
   
      <ul className="flex flex-col items-start justify-start gap-6 text-3xl font-light">
      
       

       
         <div className="flex flex-row   justify-start group">

       <div className="flex flex-row items-start ml-20">
         <div className="w-0.5 h-25  bg-white/50"></div> 
           <a href="/portfolio" style={{fontFamily: 'var(--font-roboto)'}}
            className="text-5xl pl-3 group-hover:text-white text-gray-400/70 translate-x-0 group-hover:opacity-100 group-hover:translate-x-5 transition-all duration-500 " 
            onClick={closeMenu}>Portfolio</a>
        </div>


        <div className="bg-transparent w-50" ></div>

     <div className="w-0.5 h-0 group-hover:h-25  bg-white/50  group-hover:opacity-100  transition-all duration-500 "></div> 
        <div className="absolute flex-row w-80 items-start  ml-120 group-hover:flex hidden">   
           <a href="/portfolio" style={{fontFamily: 'var(--font-roboto)'}} className="text-lg pl-3 text-white/90" onClick={closeMenu}>view your portfolio of projects we have delivered for various clients across the globe</a>
        </div>



         </div>
       









     <div className="flex flex-row   justify-start group">

       <div className="flex flex-row items-start ml-20">
         <div className="w-0.5 h-25  bg-white/50"></div> 
           <a href="#" style={{fontFamily: 'var(--font-roboto)'}}
            className="text-5xl pl-3 group-hover:text-white text-gray-400/70 translate-x-0 group-hover:opacity-100 group-hover:translate-x-5 transition-all duration-500 " 
            onClick={closeMenu}>Process </a>
        </div>


        <div className="bg-transparent w-50" ></div>

     <div className="w-0.5 h-0 group-hover:h-25  bg-white/50  group-hover:opacity-100  transition-all duration-500 "></div> 
        <div className="absolute flex-row w-80 items-start  ml-120 group-hover:flex hidden">   
           <a href="#" style={{fontFamily: 'var(--font-roboto)'}} className="text-lg pl-3 text-white/90" onClick={closeMenu}>we trust in the process as at it delivers every time. view ours here.</a>
        </div>



         </div>
       























  <div className="flex flex-row   justify-start group">

       <div className="flex flex-row items-start ml-20">
         <div className="w-0.5 h-25  bg-white/50"></div> 
           <a href="#" style={{fontFamily: 'var(--font-roboto)'}}
            className="text-5xl pl-3 group-hover:text-white text-gray-400/70 translate-x-0 group-hover:opacity-100 group-hover:translate-x-5 transition-all duration-500 " 
            onClick={closeMenu}>+1234567890 </a>
        </div>


     


         </div>
       








{/* 
        <li><a href="#" onClick={closeMenu}>About</a></li>
      
      
        <li><a href="#" onClick={closeMenu}>Work</a></li>
      
      
      
        <li><a href="#" onClick={closeMenu}>Contact</a></li> */}
      </ul>
   
   
   
   
   
    </div>
  );
}