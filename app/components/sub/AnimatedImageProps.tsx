// "use client";




// import { motion } from "framer-motion";

// interface AnimatedImageProps {
//   src: string;
//   alt: string;
//   width: number;
//   height: number;
// }



// export default function AnimatedImage({ src, alt, width, height }: AnimatedImageProps) {
//   return (
//     <motion.div
//       initial={{ y: 100, opacity: 0 }}
//       whileInView={{ y: 0, opacity: 1 }}
//       viewport={{ once: false,   margin: "0px 0px -100px 0px" }}
//       transition={{ duration: 0.5, ease: "easeOut" }}
//       className="w-full px-10 md:px-16"
//       style={{ willChange: "transform, opacity" }}
//     >
//       <img
//         src={src}
//         alt={alt}
//         width={width}
//         height={height}
//         className="w-full h-auto object-cover"
//         loading="lazy"
//         decoding="async"
//       />
//     </motion.div>
//   );
// }


"use client";

import { useRef , ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface AnimatedImageProps {
  src: string;
  alt: string;
  className?: string;
   children?: ReactNode; 
}





export default function AnimatedImage({ src, alt, className = "w-full px-10 md:px-16",children }: AnimatedImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"] // Element enters and leaves viewport
  });

  // EXACT same effect as whileInView:
  // - Starts at y:100, opacity:0
  // - Ends at y:0, opacity:1
const y = useTransform(scrollYProgress, [0, 0.15], [100, 0]);
const opacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);




  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
           className={className}>

    
      
   {children ? (
        children
      ) : (
        <img
          src={src}
          alt={alt}
          className="w-full h-auto object-cover"
          loading="lazy"
          decoding="async"
        />
      )}

      

    </motion.div>
  );
}