import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";


import { useScreenWidth } from '@/app/components/sub/useScreenWidth';




export default function Strategy() {
 

    const sectionRef = useRef<HTMLDivElement>(null);

  const [opacity, setOpacity] = useState(0);
 

  

  // const screenWidth = useScreenWidth();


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
      
       //  const currentScrollY = window.scrollY;


      //  const startScroll = 11000;  
      // const endScroll = 11100   ;
      
      
  //  console.warn('currentScrollY >>>>>>>', currentScrollY);

  
      
  //     if (currentScrollY > startScroll) {
  //  const progress = Math.min(1, (currentScrollY - startScroll) / (endScroll - startScroll));
  //       // Reversed: 1 → 0 (fades out)
  //       const reversedProgress = 1 - progress;
  //       setOpacity(reversedProgress);     
  //      } else {
  //       setOpacity(1);
  //      }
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
  className="sticky top-0 h-screen flex-col flex items-start justify-start z-10 overflow-hidden pt-20"
>
    

        

   
  
  {/* services */}
  <div className="relative z-10 text-white     max-w-3xl transition-opacity duration-500"    style={{ opacity: opacity }}>
     


  


















        
         {/* ////01 strategy */}
         <div   className="flex flex-row ml-70 mt-20    transition-opacity duration-500"    style={{ opacity: opacity }}>

       <div className="flex flex-col items-center">
         <div className="w-0.5 h-96 bg-white/50"></div>
  
           </div>


       <div className="flex flex-col ml-5 ">

         < h2 
         
          className="   lg:text-5xl font-normal w-70 text-white/50 mb-12 font-google-sans"
        >
         01.  
          {/* <span className="text-purple-400">pricing plan</span> for you */}
        </ h2>
      



      
       < h2 
          
          className="   lg:text-5xl font-normal w-70 text-white/90  mb-12 font-google-sans"
        >
          Offline Marketing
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
          Billboards (Outdoor Ad's)
         </h2>
      
        < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >    
        Roadshow (Bus & Truck)     
          </h2>



          
        < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >
  
       Marketing Campaigns
 
          </h2>
      
         
        < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >
  
      
        Tasting Campaigns
        
          </h2>
         
        < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >
  
       
        Product Awareness Campaigns
          </h2>
      




         < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >
  
       
        Booths
          </h2>


       < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >
  
       
        Giveaways
          </h2>



            < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >
  
       
        Conference Organization
          </h2>





            < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >
  
       
       Merchandising
          </h2>


      < h2 
          className="   lg:text-2xl font-normal w-70 text-white/70  font-google-sans"
        >
  
       
       Event Management
          </h2>






       </div>

        
        
         </div>


   
       




  </div>
      </section>


      </div>





     



      {/* Spacers for more scrolling */}
      {/* <section className="h-screen bg-transparent" /> */}
      {/* <section className="h-screen bg-transparent" /> */}
  
    </>
  );
}