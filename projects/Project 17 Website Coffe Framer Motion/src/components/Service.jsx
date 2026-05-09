import React from 'react'
import coffeData from "../assets/coffeData.json"
import { animate, AnimatePresence, motion } from "framer-motion";


const Service = () => {
  return (
    <>
      <div className='mt-16 '>
        <motion.h1
        
         whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 100}}
            transition={{ 
                type: "spring",
                stiffness: 150,
                damping: 10,
                delay: 0.2,
             }}

        className='text-center font-bold text-3xl'>Fresh and <span className='text-[#f19509]'>Tasty coffee</span></motion.h1>
        <motion.p
         whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 100}}
            transition={{ 
                type: "spring",
                stiffness: 150,
                damping: 10,
                delay: 0.4,
             }}
        className='text-center  max-w-xl mx-auto mt-4 opacity-50'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos reprehenderit eum ducimus, distinctio cum eaque totam voluptatem ex dolorem fuga.</motion.p>
      </div>

      {/* start grid  */}

     <div className='grid mb-[140px] md:grid-cols-3 grid-cols-1 md:justify-items-center px-5  mt-20'>
  {
    coffeData.map((data,index) => (
      <motion.div
        whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 60}}
            transition={{ 
                type: "spring",
                stiffness: 60,
                damping: 10,
                delay: index * 0.6,
             }}
      >
        <img className='w-[250px] mx-auto hover:scale-110  duration-300' src={data.image} alt=""/>
        <h1  className='text-center text-3xl font-medium text-[#f19509]'>{data.name}</h1>
        <p className='text-center md:pb-0 pb-[80px]'>{data.des}</p>
      </motion.div>
    ))
  }
</div>

    </>
  )
}

export default Service
