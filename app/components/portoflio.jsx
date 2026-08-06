

"use client";

import Image from "next/image";

import { motion, useScroll, useTransform , AnimatePresence } from "framer-motion";
import { useRef  , useState} from "react";












export default function Portfolio() {


  
  










  return (
    <motion.section
    
     initial = {{y: 100 , opacity : 0}}
  whileInView={{y : 0 , opacity : 1}}
 viewport={{once : false}}
 transition={{duration : 0.5 , ease : 'easeOut'}}
    





    className="w-full h-screen bg-[#222222] py-24 px-10 md:px-16 flex flex-row overflow-hidden ">




 


























































  


    
     

    </motion.section>
  );
}