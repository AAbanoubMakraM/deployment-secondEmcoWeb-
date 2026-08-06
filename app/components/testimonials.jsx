import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import Image from 'next/image';




export default function Testimonials() {
  const sectionRef = useRef(null); // wraps sticky + spacer
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"], // 0 when pinned starts, 1 when spacer ends
  });



  // Drive horizontal movement by total scrollable width (3 panels here)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-200%"]);

  return (
    <div ref={sectionRef}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          ref={containerRef}
          className="flex h-full"
          style={{ x }}
        >
         
         
        
          {/* Section 1 */}
          <div className="relative min-w-full h-full flex-shrink-0 bg-[#222222]">
           

           
           
            <div className="flex items-center justify-center h-full text-white text-4xl">
                <div 
                className="flex shrink-0 w-screen snap-start select-none pointer-events-none  "
              >
                

          <div className="flex flex-row items-start justify-center pl-6 h-80 w-full bg-transparent">


                 {/* Circle Image */}
                  <div className="rounded-full relative h-70 w-70  flex shrink-0 overflow-hidden">
                    <Image
                      src='/MPS1.jpg'
                      alt='image'
                      fill
                      className="object-cover pointer-events-none"
                    />
                  </div>

                   

                    
                           <div
                        
                          className="flex flex-col items-center ml-5">
                            <div className="w-0.5 h-60 bg-white/50"></div>
                     
                           </div>
                   








                  {/* Titles */}
                  <div className="flex flex-col items-start justify-center ml-5  ">
                    <h1 className="text-bold text-4xl font-google-sans text-gray-200/70 leading-tight pb-8">
                     Our long-standing partnership has been a resounding success, and we deeply value collaboration with 
                   
                   
                    <span className='text-bold text-4xl text-white'> a company that consistently fulfills our marketing and advertising requirements.</span>
                    </h1>
                    <p className="transform translate-y-9 font-light text-[18px] text-white">
                     Nouna - Walid. Chairman
                    </p>
                     
                  </div>
               

              </div>
            </div>
       
            </div>

       
       
       
          </div>










          {/* Section 2 */}
           <div className="relative min-w-full h-full flex-shrink-0 bg-[#222222]">
           
           
           
            <div className="flex items-center justify-center h-full text-white text-4xl">
                <div 
                className="flex shrink-0 w-screen snap-start select-none pointer-events-none  "
              >
                

          <div className="flex flex-row items-start justify-center pl-6 h-80 w-full bg-transparent">


                 {/* Circle Image */}
                  <div className="rounded-full relative h-70 w-70  flex shrink-0 overflow-hidden">
                    <Image
                      src='/MPS2.jpg'
                      alt='image'
                      fill
                      className="object-cover pointer-events-none"
                    />
                  </div>

                   

                    
                           <div
                        
                          className="flex flex-col items-center ml-5">
                            <div className="w-0.5 h-60 bg-white/50"></div>
                     
                           </div>
                   








                  {/* Titles */}
                  <div className="flex flex-col items-start justify-center ml-5  ">
                    <h1 className="text-bold text-5xl font-google-sans text-gray-200/70 leading-tight">
                    It was a fantastic experience with a touch of creativity 
                   

                   <span className='text-bold text-5xl text-white font-google-sans'> and a great impact on the practical level.</span>

                    </h1>
                    <p className="transform translate-y-9 font-light text-[18px] text-white">
                     Elwaha for dates
                    </p>
                     
                  </div>
               

              </div>
            </div>
       
            </div>

       
       
       
          </div>

        
        
        
        
        
          {/* Section 3 */}
          <div className="relative min-w-full h-full flex-shrink-0 bg-[#222222]">
           
           
           
            <div className="flex items-center justify-center h-full text-white text-4xl">
                <div 
                className="flex shrink-0 w-screen snap-start select-none pointer-events-none  "
              >
                

          <div className="flex flex-row items-start justify-center pl-6 h-80 w-full bg-transparent">


                 {/* Circle Image */}
                  <div className="rounded-full relative h-70 w-70  flex shrink-0 overflow-hidden">
                    <Image
                      src='/MPS3.jpg'
                      alt='image'
                      fill
                      className="object-cover pointer-events-none"
                    />
                  </div>

                   

                    
                           <div

                        
                          className="flex flex-col items-center ml-5">
                            <div className="w-0.5 h-60 bg-white/50"></div>
                     
                           </div>
                   








                  {/* Titles */}
                  <div className="flex flex-col items-start justify-center ml-5  ">
                    <h1 className="text-bold text-4xl font-google-sans text-gray-200/70 leading-tight">
                   We just tell them what we're looking for, and they<br/>expertly craft the marketing plan 
                    
                    <span className='text-bold text-4xl text-white font-google-sans'> and implement<br/>successful campaigns. It's truly impressive, there's<br/>no doubt about it.</span>

                    </h1>
                    <p className="transform translate-y-9 font-light text-[18px] text-white">
                   Land Foods
                    </p>
                     
                  </div>
               

              </div>
            </div>
       
            </div>

       
       
       
          </div>
        
        
        
        
        
        
        
        
        </motion.div>
      </div>

      {/* Vertical spacer — this is what "unpins" the section; length controls scroll speed */}
      <div className="h-[200vh]" />



             <section className=" flex flex-row  transform translate-y-15">
              
             
      
                    <motion.div
             
             className="flex flex-col items-center ml-40 ">
               <div className="w-0.5 h-37 bg-white/50"></div>
        
                 </motion.div>
      
      
      
      
      
      
      
      
      
      
             <div className="flex flex-col ml-5 ">
      
               <motion.h2 
                
                className=" text-[20px] font-normal w-100 text-white/70 mb-8   font-google-sans"
              >
             We’ve worked with some great clients over the years, many of them are now global award winners.
              </motion.h2>
            
            
            <motion.h2 
            
                className="  text-[18px] font-normal w-70 text-gray-400 mb-15 font-google-sans"
              >
              Client List
 
               
              </motion.h2>
      
             </div>
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
       
      
      
      
      
      
       
      
      
      
      
      
      
      
      
      
      
             </section>
      
    </div>
  );
}