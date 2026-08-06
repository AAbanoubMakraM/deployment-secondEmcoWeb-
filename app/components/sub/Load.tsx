'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lottie from 'lottie-react'
import animationData from '@/public/load.json' 




const Load = () => {
  const [load, setLoad] = useState(true) // Start as true

  useEffect(() => {
    // After 2 seconds, set load to false
    const timer = setTimeout(() => {
      setLoad(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {load && (
         <motion.div
       initial={{ opacity: 1 }}
      animate={{ opacity: load ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="w-full h-full fixed left-0 top-0 flex items-center justify-center bg-[#2d2d2d] z-50"
    >
       <Lottie 
        animationData={animationData}
        loop={true}
        className="w-40 h-40"
      />


    </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Load

