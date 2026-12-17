


"use client";

 import { motion } from "framer-motion";
import Hero from "@/app/components/hero";
import Services from "@/app/components/service";
import Methodology from "@/app/components/Methodology";
import Awards from  "@/app/components/Awards";
import Blog from  "@/app/components/Blogs";
import Navbar from "@/app/components/navBar";
import Footer from  "@/app/components/Footer";
import { ScrollSection } from "@/app/components/sub/ScrollSection";


import { TextReveal } from "@/app/components/sub/TextReveal";
import { ParallaxStackingSection } from "@/app/components/sub/Parallax";
import { OverlapSectionWithHero } from "@/app/components/sub/OverlapSection";


import SecondSection from "@/app/components/secondSection";

import ThirdSection from "@/app/components/thirdSection";
import FourthSection from "./components/fourthSection";
import LearnHowSection from "./components/fifthSection";
import Testimonials from "@/app/components/testimonials";
import CreatedWith from "@/app/components/createdWith";
import OurAward from "@/app/components/ourAward";
import Contact from "./components/Contact";






import Load from '@/app/components/sub/Load'


import ScrollToTop from '@/app/components/sub/ScrollToTop'




export default function Home() {

 
  



  return (
 

     <main>

       <Load />
      
      <section className="sticky top-0 h-screen flex items-center justify-center bg-[#3d3d3d] ">
        <Hero />
      </section>

       <SecondSection />

       <ThirdSection />


 
      <section> 
       <FourthSection />
      </section>
  

           
           
        
        <section className="relative z-10 min-h-screen bg-[#222222]">
          <LearnHowSection />
         
      </section>





     <section className="relative z-10 min-h-screen ">
     <Testimonials />
   </section>







       <section className="relative z-10 min-h-screen ">

    <CreatedWith />
   </section>







       <section className="relative z-10 min-h-screen ">

    <OurAward />
   </section>

   

       <section className="relative z-10 min-h-screen ">

    <Contact />
   </section>







 <ScrollToTop />

 
    </main>



    // <main className="bg-black text-white overflow-x-hidden">
 
      

      
    //   {/* Hero Section - Fixed in place */}
    //   <section className="min-h-screen flex items-center justify-center sticky top-0 z-10 bg-gradient-to-b from-black to-gray-900">
    //     <div className="max-w-5xl mx-auto px-6">
    //       <TextReveal 
    //         text="Strategic Creativity That Builds Award-Winning Brands"
    //         className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white text-center"
    //       />
    //       <p className="text-gray-400 text-center mt-8 text-lg max-w-2xl mx-auto">
    //         Unisono is a strategic branding agency headquartered in Manama, Bahrain,
    //         working with clients across the GCC and the UK for over 20 years.
    //       </p>
    //     </div>
    //   </section>

    //   {/* Services Section - Slides up and overlaps Hero */}
    //   <OverlapSectionWithHero   className="relative z-20">
    //     <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 px-6 md:px-12 py-24">
    //       <div className="max-w-6xl mx-auto">
    //         <TextReveal 
    //           text="Our Services"
    //           className="text-4xl md:text-5xl font-bold mb-4 text-white"
    //         />
    //         <p className="text-gray-400 text-lg mb-16 max-w-2xl">
    //           We deliver strategic, creative, and communication solutions.
    //         </p>
    //         <Services />
    //       </div>
    //     </div>
    //   </OverlapSectionWithHero>

    //   {/* Methodology Section */}
    //   <OverlapSectionWithHero   className="relative z-30">
    //     <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 px-6 md:px-12 py-24 border-t border-white/5">
    //       <div className="max-w-6xl mx-auto">
    //         <TextReveal 
    //           text="Our Award Winning Methodology"
    //           className="text-4xl md:text-5xl font-bold mb-4 text-white"
    //         />
    //         <p className="text-gray-400 text-lg mb-16 max-w-3xl">
    //           Our clients work with us because we are their partners, with a proven process that delivers results.
    //         </p>
    //         <Methodology />
    //       </div>
    //     </div>
    //   </OverlapSectionWithHero>

    //   {/* Awards Section */}
    //   <OverlapSectionWithHero  className="relative z-40">
    //     <div className="min-h-screen bg-black px-6 md:px-12 py-24 border-t border-white/5">
    //       <div className="max-w-6xl mx-auto">
    //         <div className="inline-block mb-4">
    //           <span className="text-xs font-light tracking-[0.3em] border border-white/20 px-4 py-2 rounded-full">
    //             RECOGNITION
    //           </span>
    //         </div>
    //         <TextReveal 
    //           text="157 International Awards"
    //           className="text-5xl md:text-7xl font-bold mb-4"
    //         />
    //         <p className="text-gray-400 text-lg mb-16 max-w-2xl">
    //           We're passionate about creativity and delivering award winning brands.
    //         </p>
    //         <Awards />
    //       </div>
    //     </div>
    //   </OverlapSectionWithHero>

    //   {/* Blog Section */}
    //   <section className="relative z-50 bg-gradient-to-b from-black to-gray-950 px-6 md:px-12 py-24 border-t border-white/5">
    //     <div className="max-w-6xl mx-auto">
    //       <TextReveal 
    //         text="Critical Creative + Strategic Thinking"
    //         className="text-4xl md:text-5xl font-bold mb-4 text-white"
    //       />
    //       <p className="text-gray-400 text-lg mb-12 max-w-2xl">
    //         We think about creativity a lot, sometimes we put those thoughts in our blog.
    //       </p>
    //       <Blog />
    //     </div>
    //   </section>

    //   <Footer />
    // </main>
  );
}




// export default function Home() {
//   return (



    

//   <main className="bg-black text-white overflow-x-hidden">
//       <Navbar />
      
//       {/* Hero Section - Stacking Layer 1 */}
//       <ParallaxStackingSection  
//         zIndex={10}
//         className="bg-gradient-to-b from-black to-gray-900 flex items-center justify-center"
//       >
//         <div className="max-w-5xl mx-auto px-6">
//           <TextReveal 
//             text="Strategic Creativity That Builds Award-Winning Brands"
//             className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white text-center"
//           />
//           <p className="text-gray-400 text-center mt-8 text-lg max-w-2xl mx-auto">
//             Unisono is a strategic branding agency headquartered in Manama, Bahrain,
//             working with clients across the GCC and the UK for over 20 years.
//           </p>
//         </div>
//       </ParallaxStackingSection >

//       {/* Services Section - Stacking Layer 2 (covers hero) */}
//       <ParallaxStackingSection  
//         zIndex={20}
//         // overlapAmount={0.3}
//         className="bg-gradient-to-b from-black to-gray-950"
//       >
//           <Services />
//         {/* <div className="max-w-6xl mx-auto px-6 py-24">
//           <TextReveal 
//             text="Our Services"
//             className="text-4xl md:text-5xl font-bold mb-4 text-white"
//           />
//           <p className="text-gray-400 text-lg mb-16 max-w-2xl">
//             We deliver strategic, creative, and communication solutions.
//           </p>
        
//         </div> */}
//       </ParallaxStackingSection >

//       {/* Methodology Section - Stacking Layer 3 (covers services) */}
//       <ParallaxStackingSection  
//         zIndex={30}
//         // overlapAmount={0.35}
//         className="bg-gradient-to-b from-black to-gray-950"
//       >
//         <div className="max-w-6xl mx-auto px-6 py-24">
//           <TextReveal 
//             text="Our Award Winning Methodology"
//             className="text-4xl md:text-5xl font-bold mb-4 text-white"
//           />
//           <p className="text-gray-400 text-lg mb-16 max-w-3xl">
//             Our clients work with us because we are their partners, with a proven process that delivers results.
//           </p>
//           <Methodology />
//         </div>
//       </ParallaxStackingSection >

//       {/* Awards Section - Stacking Layer 4 */}
//       <ParallaxStackingSection  
//         zIndex={40}
//         overlapAmount={0.25}
//         className="bg-black"
//       >
//         <div className="max-w-6xl mx-auto px-6 py-24">
//           <div className="inline-block mb-4">
//             <span className="text-xs font-light tracking-[0.3em] border border-white/20 px-4 py-2 rounded-full">
//               RECOGNITION
//             </span>
//           </div>
//           <TextReveal 
//             text="157 International Awards"
//             className="text-5xl md:text-7xl font-bold mb-4"
//           />
//           <p className="text-gray-400 text-lg mb-16 max-w-2xl">
//             We're passionate about creativity and delivering award winning brands.
//           </p>
//           <Awards />
//         </div>
//       </ParallaxStackingSection >

//       {/* Blog Section - Stacking Layer 5 */}
//       <ParallaxStackingSection  
//         zIndex={50}
//         // overlapAmount={0.2}
//         className="bg-gradient-to-b from-black to-gray-950"
//       >
//         <div className="max-w-6xl mx-auto px-6 py-24">
//           <TextReveal 
//             text="Critical Creative + Strategic Thinking"
//             className="text-4xl md:text-5xl font-bold mb-4 text-white"
//           />
//           <p className="text-gray-400 text-lg mb-12 max-w-2xl">
//             We think about creativity a lot, sometimes we put those thoughts in our blog.
//           </p>
//           <Blog />
//         </div>
//       </ParallaxStackingSection >

//       {/* Footer - Final Section */}
//       <section className="relative z-50 bg-black border-t border-white/5">
//         <Footer />
//       </section>
//     </main>





//     // <main className="bg-black text-white overflow-x-hidden">
//     //   <Navbar />
      
//     //   {/* Hero Section with Text Animation */}
//     //   <section className="min-h-screen flex items-center justify-center px-4">
//     //     <TextReveal 
//     //       text="Strategic Creativity That Builds Award-Winning Brands"
//     //       className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#A6AEBF] text-center"
//     //     />
//     //   </section>
      
//     //   {/* Services Section */}
//     //   <ScrollSection speed={0.3} className="relative z-10">
//     //      <Services />
//     //     {/* <section className="min-h-screen px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950 border-t border-white/5">
        
//     //       <div className="max-w-6xl mx-auto">
//     //         <div className="mb-16">
//     //           <TextReveal 
//     //             text="Our Services"
//     //             className="text-4xl md:text-5xl font-bold mb-4 text-white"
//     //           />
//     //           <p className="text-gray-400 text-lg max-w-2xl">
//     //             We deliver strategic, creative, and communication solutions.
//     //           </p>
//     //         </div>
            
           
//     //       </div>
//     //     </section> */}
//     //   </ScrollSection>
      
//     //   {/* Methodology Section */}
//     //   <ScrollSection speed={0.4} className="relative z-10">
//     //     <section className="min-h-screen px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950 border-t border-white/5">
//     //       <div className="max-w-6xl mx-auto">
//     //         <div className="mb-16">
//     //           <TextReveal 
//     //             text="Our Award Winning Methodology"
//     //             className="text-4xl md:text-5xl font-bold mb-4 text-white"
//     //           />
//     //           <p className="text-gray-400 text-lg max-w-3xl">
//     //             Our clients work with us because we are their partners, with a proven process that delivers results.
//     //           </p>
//     //         </div>
            
//     //         <Methodology />
//     //       </div>
//     //     </section>
//     //   </ScrollSection>
      
//     //   {/* Awards Section */}
//     //   <ScrollSection speed={0.35} className="relative z-10">
//     //     <section className="min-h-screen px-6 md:px-12 py-24 bg-black border-t border-white/5">
//     //       <div className="max-w-6xl mx-auto">
//     //         <div className="mb-16">
//     //           <div className="inline-block mb-4">
//     //             <span className="text-xs font-light tracking-[0.3em] border border-white/20 px-4 py-2 rounded-full">
//     //               RECOGNITION
//     //             </span>
//     //           </div>
//     //           <TextReveal 
//     //             text="157 International Awards"
//     //             className="text-5xl md:text-7xl font-bold"
//     //           />
//     //           <p className="text-gray-400 text-lg mt-4 max-w-2xl">
//     //             We're passionate about creativity and delivering award winning brands.
//     //           </p>
//     //         </div>
            
//     //         <Awards />
//     //       </div>
//     //     </section>
//     //   </ScrollSection>
      
//     //   {/* Blog Section */}
//     //   <ScrollSection speed={0.25} className="relative z-10">
//     //     <section className="min-h-screen px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950 border-t border-white/5">
//     //       <div className="max-w-6xl mx-auto">
//     //         <div className="mb-16">
//     //           <TextReveal 
//     //             text="Critical Creative + Strategic Thinking"
//     //             className="text-4xl md:text-5xl font-bold mb-4 text-white"
//     //           />
//     //           <p className="text-gray-400 text-lg max-w-2xl">
//     //             We think about creativity a lot, sometimes we put those thoughts in our blog.
//     //           </p>
//     //         </div>
            
//     //         <Blog />
//     //       </div>
//     //     </section>
//     //   </ScrollSection>
      
//     //   <Footer />
//     // </main>
//   );
// }








// export default function Home() {
//   return (

//         <main className="bg-black text-white">
//       {/* Hero Section with Text Animation */}
//       <section className="min-h-screen flex items-center justify-center">
//         <TextReveal 
//           text="Strategic Creativity That Builds Award-Winning Brands"
//           className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#A6AEBF]"
//         />
//       </section>
      
//       {/* Your other sections here */}
//       <section className="min-h-screen px-6 py-24 bg-gradient-to-b from-black to-gray-900">
//         {/* Rest of your content */}
//       </section>
//     </main>


//     // <main className="bg-black text-white overflow-x-hidden">
//     //   <Navbar />

//     //    <Hero />

//     //    {/* Services section moves up on scroll */}
//     //   <ScrollSection speed={0.3} className="relative z-10">
//     //     <Services />
//     //   </ScrollSection>
      
//     //   {/* Methodology section moves up on scroll */}
//     //   <ScrollSection speed={0.4} className="relative z-10">
//     //     <Methodology />
//     //   </ScrollSection>
      
//     //   {/* Awards section moves up on scroll */}
//     //   <ScrollSection speed={0.35} className="relative z-10">
//     //     <Awards />
//     //   </ScrollSection>
      
//     //   {/* Blog section moves up on scroll */}
//     //   <ScrollSection speed={0.25} className="relative z-10">
//     //     <Blog />
//     //   </ScrollSection>
      


//     //   {/* 
//     //   <Services />
       
//     //   <Methodology />
//     //   <Awards />
//     //   <Blog />
//     //  */}
//     //  <Footer />

//     // </main>
//   );
// }