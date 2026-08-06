

"use client";



import { motion } from "framer-motion";





export default function Contact() {
  return (
    <section className="w-full h-screen bg-[#222222] py-24 px-10 md:px-16">

     






      <motion.p
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false}}
        transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-sm text-gray-400 tracking-wide mb-8">
        Everything starts with a simple chat
      </motion.p>
 







      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false}}
        transition={{ duration: 0.6, ease: "easeOut" }}
      
      className="text-4xl md:text-5xl font-light leading-tight mb-16">
        <span className="text-white">So why don't we start with "hello"</span>
        <br />
        <span className="text-white/50">and lets talk about your brand</span>
      </motion.h2>











      
      <div className="flex flex-col md:flex-row items-start justify-start">

        {/* Column 1 */}
        <div className="flex-1 border-l border-white/20 pl-6">
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            Want to share the ideas, work or love<br/>on your social platforms?
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex-2 border-l border-white/20 pl-6">
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            Call now and lets talk about your brand<br/>new project
          </p>
          <p className="text-white/80 text-lg">
            +20 22404 7545
          </p>
        </div>

      </div>

    </section>
  );
}