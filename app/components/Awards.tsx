"use client";
import { AnimatedSection } from "./sub/animatedComponent";




 import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ScrollUp } from "./sub/ScrollUp";
import { StaggerContainer, StaggerItem } from "./sub/StaggerContainer";



const awards = [
  { count: "157", label: "International Awards", detail: "Rebrand Hall of Fame • Top 25 Globally" },
  { count: "36", label: "Rebrand Awards", detail: "12 Gold + 12 Silver" },
  { count: "76", label: "Transform Awards", detail: "20 Gold, 22 Silver + 17 Bronze" }
];

export default function Awards() {
  return (
    <section className="px-6 md:px-12 py-24 bg-black border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <ScrollUp delay={0.1}>
          <div className="inline-block mb-4">
            <span className="text-xs font-light tracking-[0.3em] border border-white/20 px-4 py-2 rounded-full">
              RECOGNITION
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold">
            <span className="text-purple-400">157</span> International Awards
          </h2>
          <p className="text-gray-400 text-lg mt-4 max-w-2xl">
            We're passionate about creativity and delivering award winning brands.
          </p>
        </ScrollUp>

        <StaggerContainer staggerDelay={0.15}>
          {awards.map((item, index) => (
            <StaggerItem key={index} className="md:col-span-1">
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition">
                <motion.div 
                  className="text-4xl font-bold text-white"
                  whileHover={{ scale: 1.1 }}
                >
                  {item.count}
                </motion.div>
                <div className="text-sm font-light text-gray-400 mt-1">{item.label}</div>
                <div className="text-xs text-purple-300 mt-2">{item.detail}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}











// const awards = [
//   { count: "157", label: "International Awards", detail: "Rebrand Hall of Fame • Top 25 Globally" },
//   { count: "36", label: "Rebrand Awards", detail: "12 Gold + 12 Silver" },
//   { count: "76", label: "Transform Awards", detail: "20 Gold, 22 Silver + 17 Bronze" }
// ];





// export default function Awards() {
//   return (
//     <section className="px-6 md:px-12 py-24 bg-black border-t border-white/5">
//       <div className="max-w-6xl mx-auto">
//         <AnimatedSection>
//           <div className="inline-block mb-4">
//             <span className="text-xs font-light tracking-[0.3em] border border-white/20 px-4 py-2 rounded-full">
//               RECOGNITION
//             </span>
//           </div>
//           <h2 className="text-5xl md:text-7xl font-bold">
//             <span className="text-purple-400">157</span> International Awards
//           </h2>
//           <p className="text-gray-400 text-lg mt-4 max-w-2xl">
//             We’re passionate about creativity and delivering award winning brands.
//           </p>
//         </AnimatedSection>

//         <div className="grid md:grid-cols-3 gap-6 mt-16">
//           {awards.map((item, index) => (
//             <AnimatedSection key={index} delay={index * 0.1}>
//               <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
//                 <div className="text-4xl font-bold text-white">{item.count}</div>
//                 <div className="text-sm font-light text-gray-400 mt-1">{item.label}</div>
//                 <div className="text-xs text-purple-300 mt-2">{item.detail}</div>
//               </div>
//             </AnimatedSection>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }