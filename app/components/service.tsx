"use client";
import { AnimatedSection } from "./sub/animatedComponent";

 import { ScrollUp } from "./sub/ScrollUp";
import { StaggerContainer, StaggerItem } from "./sub/StaggerContainer";







const services = [
  {
    id: "01",
    title: "Strategy",
    items: ["Brand Strategy", "Brand Playbook", "C-Suite Workshops", "Brand Narratives"]
  },
  {
    id: "02",
    title: "Branding",
    items: ["Naming", "Visual Identity", "Brand Language", "Brand Management"]
  },
  {
    id: "03",
    title: "Communication",
    items: ["UX & UI", "Web Design", "Packaging", "Print Design"]
  }
];

export default function Services() {
  return (
    <section className="px-6 md:px-12 py-24 bg-amber-600 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <ScrollUp delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Services</h2>
          <p className="text-gray-400 text-lg mb-16 max-w-2xl">
            We deliver strategic, creative, and communication solutions.
          </p>
        </ScrollUp>

        <StaggerContainer staggerDelay={0.15}>
          {services.map((service) => (
            <StaggerItem key={service.id} className="md:col-span-1">
              <div className="border-t border-white/20 pt-6 p-6 rounded-xl hover:bg-white/5 transition">
                <span className="text-4xl font-light text-gray-600">{service.id}</span>
                <h3 className="text-2xl font-bold mt-2 mb-4">{service.title}</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {service.items.map((item) => (
                    <li key={item} className="hover:text-white transition">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}



// const services = [
//   {
//     id: "01",
//     title: "Strategy",
//     items: ["Brand Strategy", "Brand Playbook", "C-Suite Workshops", "Brand Narratives"]
//   },
//   {
//     id: "02",
//     title: "Branding",
//     items: ["Naming", "Visual Identity", "Brand Language", "Brand Management"]
//   },
//   {
//     id: "03",
//     title: "Communication",
//     items: ["UX & UI", "Web Design", "Packaging", "Print Design"]
//   }
// ];

// export default function Services() {
//   return (
//     <section className="px-6 md:px-12 py-24 bg-black border-t border-white/5">
//       <div className="max-w-6xl mx-auto">
//         <AnimatedSection>
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">Services</h2>
//           <p className="text-gray-400 text-lg mb-16 max-w-2xl">
//             We deliver strategic, creative, and communication solutions.
//           </p>
//         </AnimatedSection>

//         <div className="grid md:grid-cols-3 gap-8 md:gap-12">
//           {services.map((service, index) => (
//             <AnimatedSection key={service.id} delay={index * 0.1}>
//               <div className="border-t border-white/20 pt-6">
//                 <span className="text-4xl font-light text-gray-600">{service.id}</span>
//                 <h3 className="text-2xl font-bold mt-2 mb-4">{service.title}</h3>
//                 <ul className="space-y-2 text-gray-400 text-sm">
//                   {service.items.map((item) => (
//                     <li key={item} className="hover:text-white transition">
//                       • {item}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </AnimatedSection>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }