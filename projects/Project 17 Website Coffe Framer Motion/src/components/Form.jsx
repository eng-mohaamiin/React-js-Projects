import React from 'react'
import { animate, AnimatePresence, motion } from "framer-motion";



const Form = () => {
  return (
    <>
      <div className='lg:flex justify-between items-center mb-[50px]  md:px-[100px] px-[10px]'>
      <div>
          <motion.h1
           whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 100}}
            transition={{ 
                type: "spring",
                stiffness: 150,
                damping: 10,
                delay: 0.1,
             }}
          
          className='md:text-2xl font-medium mb-8 '>Buy Our Products from  anywhere</motion.h1>
        <form>
            <motion.div 

             whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 100}}
            transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.2,
             }}
            className='flex items-center gap-5  mb-5'
            >
                <input
                    className="w-[160px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"type="text" placeholder='Name'/>
                <input
                    className="md:w-[300px] w-[160px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"

                 type="text" placeholder='Name'/>
            </motion.div>
            <motion.div 

             whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 100}}
            transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.4,
             }}
            className='flex items-center gap-5  mb-5'
            >
                <input
                    className="md:w-[300px] w-[160px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"type="text" placeholder='Name'/>
                <input
                    className="w-[160px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"

                 type="text" placeholder='Name'/>
            </motion.div>
            <motion.button
            
             whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 100}}
            transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.6,
             }}
            className='bg-orange-500 w-full p-2 rounded-md text-white'>Order Now</motion.button>




           
            
        </form>
      </div>

         {/* left  */}
            <div 
>
                <motion.img
                
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{opacity: 1, scale: 1}}
                        transition={{
                          type: "spring",
                          stiffness: 100,
                          damping: 10,
                          delay: 0.3,
                        }}
                className='w-[500px]' src="https://coders-coffee.netlify.app/assets/world-map-CpXg2haz.png" alt=""/>
            </div>
      </div>
    </>
  )
}

export default Form
