"use client";
import { AnimatedSection } from "./sub/animatedComponent";

const steps = [
  { number: "01", title: "Think", desc: "We get the right people in the room so we all understand all project stakeholder requirements." },
  { number: "02", title: "Create", desc: "The fun starts here. We sketch and collaborate with you before we start to lock down the final solutions." },
  { number: "03", title: "Produce", desc: "The process concludes once we have finally produced the work – be it in code, paper, or steel." }
];


 import { ScrollUp } from "./sub/ScrollUp";
import { StaggerContainer, StaggerItem } from "./sub/StaggerContainer";

 
export default function Methodology() {
  return (
    <section className="px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <ScrollUp delay={0.1} distance={40}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Award Winning Methodology</h2>
          <p className="text-gray-400 text-lg max-w-3xl">
            Our clients work with us because we are their partners, with a proven process that delivers results.
          </p>
        </ScrollUp>

        <StaggerContainer staggerDelay={0.2}>
          {steps.map((step, index) => (
            <StaggerItem key={step.number} className="md:col-span-1">
              <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition hover:scale-105 duration-300">
                <span className="text-5xl font-light text-purple-400">{step.number}</span>
                <h3 className="text-2xl font-bold mt-4 mb-3">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}


// export default function Methodology() {
//   return (
//     <section className="px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950 border-t border-white/5">
//       <div className="max-w-6xl mx-auto">
//         <AnimatedSection>
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Award Winning Methodology</h2>
//           <p className="text-gray-400 text-lg max-w-3xl">
//             Our clients work with us because we are their partners, with a proven process that delivers results.
//           </p>
//         </AnimatedSection>

//         <div className="grid md:grid-cols-3 gap-8 mt-16">
//           {steps.map((step, index) => (
//             <AnimatedSection key={step.number} delay={index * 0.15}>
//               <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition">
//                 <span className="text-5xl font-light text-purple-400">{step.number}</span>
//                 <h3 className="text-2xl font-bold mt-4 mb-3">{step.title}</h3>
//                 <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
//               </div>
//             </AnimatedSection>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }