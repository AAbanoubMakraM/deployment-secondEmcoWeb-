import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";


export default function Produce() {


  const [bgColor, setBgColor] = useState('bg-transparent');

  const [opacity, setOpacity] = useState(0);
  const [scrollY, setScrollY] = useState(0);



  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });


  useEffect(() => {
    const handleScroll = () => {
         const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);


      
      
      

       const startScroll = 18400;  
      const endScroll = 19400   ;
      




      





      
   console.warn('currentScrollY >>>>>>>', currentScrollY);

   
      

      
      if (currentScrollY > startScroll) {
   const progress = Math.min(1, (currentScrollY - startScroll) / (endScroll - startScroll));
        // Reversed: 1 → 0 (fades out)
        const reversedProgress = 1 - progress;
        setOpacity(reversedProgress);     
        setBgColor('bg-black/70');
      } else {
        setOpacity(1);
        setBgColor('bg-transparent');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>

      <section
  className="sticky top-0 h-screen flex-col flex items-start justify-start z-10 overflow-hidden pt-20"
>
    

        

   
  
  {/* services */}
  <div className="relative z-10 text-white     max-w-3xl transition-opacity duration-500"    style={{ opacity: opacity }}>
     


  


















        
         {/* ////01 strategy */}
         <div   className="flex flex-row ml-70 mt-20    transition-opacity duration-500"    style={{ opacity: opacity }}>

       <div className="flex flex-col items-center">
         <div className="w-0.5 h-60 bg-white/50"></div>
  
           </div>


       <div className="flex flex-col ml-5 ">

         < h2 
         
          className="   lg:text-5xl font-normal w-70 text-white/50 mb-12 font-google-sans"
        >
         03.
          <span className="text-white/90 ">Produce</span>
        </ h2>
      



      
        
      

       </div>











         <div className="flex flex-col items-center ml-60">
         <div className="w-0.5 h-60 bg-white/50"></div>
  
           </div>


       <div className="flex flex-col ml-5">

        
        
        
         < h2 
          
          className="   lg:text-2xl font-normal w-200 text-white/50 mb-2 font-google-sans"
        >
       Before we produce anything

          {/* <span className="text-purple-400">pricing plan</span> for you */}
         </h2>
      
        
        
        

        
         < h2 
        
          className="   lg:text-1xl font-normal w-300 text-white/70   font-google-sans"
        >
       The process concludes once we have finally produced<br/>the work – be it in code, paper, steel or a presentation<br/>deck to the CEO. We work the process for you, from pre-<br/>brief to production.
         </h2>
      
        


      
         
     
         
      

       </div>

        
        
         </div>


   
       




  </div>
</section>



      {/* Spacers for more scrolling */}
      {/* <section className="h-screen bg-transparent" /> */}
      {/* <section className="h-screen bg-transparent" /> */}
  
    </>
  );
}