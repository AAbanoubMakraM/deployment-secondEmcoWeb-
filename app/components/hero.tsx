




"use client";
 import { ScrollUp } from "./sub/ScrollUp";

import Navbar from "@/app/components/navBar";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMenu } from "./sub/MenuContext";






export default function Hero() {


  const { scrollY } = useScroll();
  
  // Transform scroll position to translateY value
  // Starts at 30px, moves up to -20px as you scroll
  const translateY = useTransform(scrollY, [0, 500], [100, -20]);




  const {isOpen} = useMenu();


  

  return (
    <section  className="h-screen w-screen sticky top-0 flex items-center justify-start bg-[#222222] text-white text-4xl">
   
   
   
     <Navbar />




      <motion.div 
        className="m-25 inline-block"
        style={{ y: translateY ,fontFamily: 'var(--font-roboto)'}}
          initial={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        animate= {{
           y: isOpen ? 50 : 100,
           opacity: isOpen ? 0 : 1,
         filter: isOpen ? "blur(8px)" : "blur(0px)",
        }}
       transition={{ duration: 1.0, ease: "easeOut" }}
      >    
      
      
        <span className=" ml-2 text-6xl text-start font-light tracking-wide "  >
        Strategic Creativity™  {("")}
        </span>
         
          <span className="text-6xl font-light  text-gray-300 tracking-wide leading-20" >
          for marketing
        </span>
         <br />
        <span className="ml-2 text-6xl font-light tracking-wide text-gray-300"  >
         you can see, feel, and remember.
        </span>
     
     
     
      </motion.div>

   

      {/* <div className="max-w-5xl mx-auto">
        <ScrollUp delay={0.1} distance={30}>
          <div className="mb-6 inline-block">
            <span className="text-xs font-light tracking-[0.3em] border border-white/20 px-4 py-2 rounded-full">
              STRATEGIC CREATIVITY™
            </span>
          </div>
        </ScrollUp>

        <ScrollUp delay={0.2} distance={40}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
            We apply Strategic
            <br />
            Creativity™ to build the
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              amazing, award-winning
            </span>
            <br />
            brands your audience loves.
          </h1>
        </ScrollUp>

        <ScrollUp delay={0.3} distance={30}>
          <p className="mt-8 text-gray-400 text-lg max-w-2xl leading-relaxed">
            Unisono is a strategic branding agency headquartered in Manama, Bahrain, 
            working with clients across the GCC and the UK for over 20 years.
          </p>
        </ScrollUp>

        <ScrollUp delay={0.4} distance={20}>
          <div className="mt-12">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-black font-medium px-8 py-4 rounded-full hover:bg-gray-200 transition"
            >
              Explore Our Work →
            </motion.a>
          </div>
        </ScrollUp>
      </div> */}
    
    
    
    
    
    
    
    </section>
  );
}





// "use client";
// import { motion } from "framer-motion";
// import { AnimatedSection } from "./sub/animatedComponent";



// export default function Hero() {
//   return (
//     <section className="min-h-screen flex items-center px-6 md:px-12 pt-24 pb-16 bg-gradient-to-b from-black to-gray-900">
//       <div className="max-w-5xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 1 }}
//           className="mb-6 inline-block"
//         >
//           <span className="text-xs font-light tracking-[0.3em] border border-white/20 px-4 py-2 rounded-full">
//             STRATEGIC CREATIVITY™
//           </span>
//         </motion.div>

//         <AnimatedSection>
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
//             We apply Strategic
//             <br />
//             Creativity™ to build the
//             <br />
//             <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
//               amazing, award-winning
//             </span>
//             <br />
//             brands your audience loves.
//           </h1>
//         </AnimatedSection>

//         <AnimatedSection delay={0.2}>
//           <p className="mt-8 text-gray-400 text-lg max-w-2xl leading-relaxed">
//             Unisono is a strategic branding agency headquartered in Manama, Bahrain, 
//             working with clients across the GCC and the UK for over 20 years.
//           </p>
//         </AnimatedSection>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.6, delay: 0.4 }}
//           className="mt-12"
//         >
//           <a
//             href="#"
//             className="inline-block bg-white text-black font-medium px-8 py-4 rounded-full hover:bg-gray-200 transition"
//           >
//             Explore Our Work →
//           </a>
//         </motion.div>
//       </div>
//     </section>
//   );
// }