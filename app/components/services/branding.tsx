import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";


export default function Branding() {
 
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


      
      

      //  const startScroll = 11200;  
      // const endScroll = 11900 ;
      


      

      
      // if (currentScrollY > startScroll) {
      //    const progress = Math.min(1, (currentScrollY - startScroll) / (endScroll - startScroll));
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
     

 















        
         {/* ////02. Branding */}
          <div   className="flex flex-row ml-70 mt-20    transition-opacity duration-500"    style={{ opacity: opacity }}>

       <div className="flex flex-col items-center">
         <div className="w-0.5 h-96 bg-white/50"></div>
  
           </div>


       <div className="flex flex-col ml-5 ">

         < h2 
         
          className="   lg:text-5xl font-normal w-70 text-white/50 mb-12 font-google-sans"
        >
         02.  
          {/* <span className="text-purple-400">pricing plan</span> for you */}
        </ h2>
      



      
       < h2 
          
          className="   lg:text-5xl font-normal w-70 text-white/90  mb-12 font-google-sans"
        >
          Branding
          {/* <span className="text-purple-400">pricing plan</span> for you */}
        </h2>
      

       </div>











         <div className="flex flex-col items-center ml-60">
         <div className="w-0.5 h-96 bg-white/50"></div>
  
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
          Naming
         </h2>
      
        < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >    
         Visual Identity™
          </h2>



          
        < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
       Literal Identity
 
          </h2>
      
         
        < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
      
        Slogans
        
          </h2>
         
        < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
       
        Brand Language + Tone of Voice

          </h2>
      




            < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
       
      Brand Management


          </h2>









       < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
       
       Brand Control System


          </h2>







                 < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
       
      Packaging

          </h2>




                 < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
       
       Annual Reports


          </h2>



   < h2 
          className="   lg:text-2xl font-normal w-300 text-white/70  font-google-sans"
        >
  
       
     Print Design + Brochures


          </h2>







       </div>

        
        
         </div>



   
       




  </div>
       </section>







      </div>
      
      
    



      {/* Spacers for more scrolling */}
      {/* <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" />
      <section className="h-screen bg-transparent" /> */}
    </>
  );
}