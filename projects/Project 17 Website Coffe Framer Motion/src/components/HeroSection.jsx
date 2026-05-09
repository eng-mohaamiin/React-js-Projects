import React from 'react'
import { animate, AnimatePresence, motion } from "framer-motion";

const HeroSection = () => {
  return (
    <>
      <div className='text-white md:grid grid-cols-3 items-center '>
        <div className=''>
          <motion.h1

           whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: -100}}
            transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 1.5,
             }}

          className='text-7xl mt-[45px] md:px-[175px] md:leading-[100px] leading-[70px] font-bold text-[#f1dabf] px-[70px]'>
            Blvck <br/> Tumbler
          </motion.h1>
          


          <motion.div 
           whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 100}}
            transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 1.8,
             }}
          
          >
            <h4 className='mt-[100px] md:px-[100px] px-6 text-2xl font-medium text-[#f1dabf]'>
            Black Lifestyle Lovers,
          </h4>
          <p className='mt-4 md:px-[100px] px-6 leading-[30px] text-[#c7baaa] text-sm max-w-xl'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus aspernatur, cumque eos neque dolorem architecto deserunt quis voluptatibus in quisquam quia ducimus
          </p>
          </motion.div>
        </div>

        {/* start coffe */}
        <div
        
        className='md:ml-[100px] ml-[70px] relative'>
            
            <motion.img

            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.6,
            }}
              className='relative z-40 h-[400px] md:h-[700px] image-coffe'
              src="https://coders-coffee.netlify.app/assets/black-Dl2umTo2.png"
              alt=""
            />

          {/* orange circle */}
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 100 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.9,
            }}
            className='h-[180px] w-[180px] absolute top-24 right-16 border-primary rounded-full border-[20px] border-[#f19509]'
          >
          </motion.div>
        </div>













        {/* another */}
        <motion.div
         whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: 100}}
            transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 1.8,
             }}
             
        className='md:pr-[75px] hidden md:flex flex-col'>
          <h3 className='mt-[340px] text-2xl font-medium text-[#f1dabf]'>
            Blvck Tumbler
          </h3>
          <p className='mt-4 leading-[30px] text-[#c7baaa] text-sm '>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus aspernatur,Delectus aspernatur, Delectus aspernatur,Delectus aspernatur,
          </p>
        </motion.div>
      </div>
    </>
  )
}

export default HeroSection
