import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";


export default function Communication() {
 
  const [opacity, setOpacity] = useState(0);
 
     const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {

      if (!sectionRef.current) return;

        const rect = sectionRef.current.getBoundingClientRect();
       const elementTop = rect.top + window.scrollY; 
      
      
        const fadeDistance = 300; // how many px of scroll the fade takes — this one's fine as a constant
      const scrolledPast = window.scrollY - elementTop;

       if (scrolledPast > 0) {
        const progress = Math.min(1, scrolledPast / fadeDistance);
        setOpacity(1 - progress);
      } else {
        setOpacity(1);
      }

      //    const currentScrollY = window.scrollY;
      // setScrollY(currentScrollY);



      

      //  const startScroll = 11900;  
      // const endScroll = 12500   ;
      





      
      // if (currentScrollY > startScroll) {
      //   const progress = Math.min(1, (currentScrollY - startScroll) / (endScroll - startScroll));
      //   // Reversed: 1 → 0 (fades out)
      //   const reversedProgress = 1 - progress;
      //   setOpacity(reversedProgress);     
      //   setBgColor('bg-black/70');
      // } else {
      //   setOpacity(1);
      //   setBgColor('bg-transparent');
      // }
    };


    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
     
     
     

        <div   
       className="relative h-[200vh]" 
      ref={sectionRef}
       >





   <section
  className="sticky top-0 h-screen flex items-start justify-start z-10 overflow-hidden pt-20   "
>
    
   
  
  {/* services */}
  <div className="relative z-10 text-white    max-w-3xl transition-opacity duration-500"    style={{ opacity: opacity }}>
     

 















        
         {/* ////03. Communication */}
          <div   className="flex flex-row ml-70 mt-20    transition-opacity duration-500"    style={{ opacity: opacity }}>

       <div className="flex flex-col items-center">
         <div className="w-0.5 h-70 bg-white/50"></div>
  
           </div>


       <div className="flex flex-col ml-5 ">

         < h2 
         
          className="   lg:text-5xl font-normal w-70 text-white/50 mb-12 font-google-sans"
        >
         03.  
          {/* <span className="text-purple-400">pricing plan</span> for you */}
        </ h2>
      



      
       < h2 
          
          className="   lg:text-5xl font-normal w-70 text-white/90  mb-12 font-google-sans"
        >
          Communication
          {/* <span className="text-purple-400">pricing plan</span> for you */}
        </h2>
      

       </div>











         <div className="flex flex-col items-center ml-60">
         <div className="w-0.5 h-70 bg-white/50"></div>
  
           </div>


       <div className="flex flex-col ml-5">

        
        
        
         < h2 
          
          className="   lg:text-2xl font-normal w-70 text-white/50 mb-2 font-google-sans"
        >
        We Deliver
          {/* <span className="text-purple-400">pricing plan</span> for you */}
         </h2>
      
        
        
        

        
        
         < h2 
        
          className="   lg:text-2xl font-normal w-300 text-white/70   font-google-sans"
        >
         Motion Graphics
         </h2>
      
        < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >    
         UX & UI

          </h2>



          
        < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
      Web + Digital Design

 
          </h2>
      
         
        < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
      
      Social Media Marketing

        
          </h2>
         
        < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
       
   Apps


          </h2>
      




          

       </div>

        
        
         </div>



   
       













 







  </div>




  
      </section>







     </div>
     
   




    <section className="h-screen bg-transparent" />
      
      
      
      
      
       <section className=" flex flex-row  transform translate-y-15">
        
       

              <motion.div
       
       className="flex flex-col items-center ml-70 ">
         <div className="w-0.5 h-30 bg-white/50"></div>
  
           </motion.div>










       <div className="flex flex-col ml-5 ">

         <motion.h2 
          
          className=" text-[20px] font-normal w-100 text-white/70 mb-8   font-google-sans"
        >
         Want to work with us on your branding, design or web project?
        </motion.h2>
      
      
      <motion.h2 
      
          className="  text-[18px] font-normal w-70 text-gray-400 mb-15 font-google-sans"
        >
        Email
         
        </motion.h2>

       </div>
























              <motion.div
       
       className="flex flex-col items-center ml-30 ">
         <div className="w-0.5 h-30 bg-white/50"></div>
  
           </motion.div>










       <div className="flex flex-col ml-5 ">

         <motion.h2 
          
          className=" text-[20px] font-normal w-100 text-white/70 mb-15   font-google-sans"
        >
          Want view our portfolio of work?
        </motion.h2>
      
      
      <motion.h2 
      
          className="  text-[18px] font-normal w-70 text-gray-400 mb-15 font-google-sans"
        >
        Portfolio
         
        </motion.h2>

       </div>














       </section>



        
      {/* Spacers for more scrolling */}
      {/* <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" /> */}
    </>
  );
}