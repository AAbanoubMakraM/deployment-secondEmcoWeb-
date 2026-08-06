
"use client";
import { motion } from "framer-motion";
import { ScrollUp } from "./sub/ScrollUp";

export default function Blog() {
  return (
    <section className="px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <ScrollUp delay={0.1} distance={30}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Critical Creative + Strategic Thinking</h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            We think about creativity a lot, sometimes we put those thoughts in our blog.
          </p>
        </ScrollUp>

        <ScrollUp delay={0.3} distance={20}>
          <div className="mt-12">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-block border border-white/30 px-8 py-4 rounded-full text-sm font-light tracking-wider transition"
            >
              Visit Our Blog →
            </motion.a>
          </div>
        </ScrollUp>
      </div>
    </section>
  );
}






// "use client";
// import { AnimatedSection } from "./sub/animatedComponent";



// export default function Blog() {




//   return (
//     <section className="px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950 border-t border-white/5">
//       <div className="max-w-6xl mx-auto">
//         <AnimatedSection>
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">Critical Creative + Strategic Thinking</h2>
//           <p className="text-gray-400 text-lg max-w-2xl">
//             We think about creativity a lot, sometimes we put those thoughts in our blog.
//           </p>
//           <div className="mt-12">
//             <a
//               href="#"
//               className="inline-block border border-white/30 hover:bg-white/10 px-8 py-4 rounded-full text-sm font-light tracking-wider transition"
//             >
//               Visit Our Blog →
//             </a>
//           </div>
//         </AnimatedSection>
//       </div>
//     </section>
//   );
// }