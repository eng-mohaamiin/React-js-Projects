import React from 'react'
import { SiTailwindcss, SiRedux, SiRider } from "react-icons/si";
import { FaNode, FaNodeJs } from "react-icons/fa";
import { DiJavascript, DiGitMerge } from "react-icons/di";
import { FiCode } from "react-icons/fi";
import { MdLocalAirport, MdNature } from "react-icons/md";
import { BsFillBookFill, BsFillBoxFill } from "react-icons/bs";
import { GiSelfLove } from "react-icons/gi";
import Service from './Service';
import {motion} from "framer-motion"

const About = () => {
    
  return (
    <>
      <motion.div className='grid grid-cols-1 md:grid-cols-2 mt-24'
       initial={{x: -100}}
        animate={{x: 0}}
      >
       <div className="flex items-center flex-wrap relative justify-center h-max ">
         <div className='w-3/4 h-3/4 rounded-3xl shadow-slate-400'>
            <img  className="w-full h-full object-cover" src="https://avatars.githubusercontent.com/u/177255633?v=4" alt=""/>
        </div>
       </div>
        {/* right  */}
        <div className='p-5 md:p-0 md:text-left text-center'>
            <h1 className='font-semibold text-3xl'>About Me</h1>
            <p className='text-lg pt-4'>i am student bootcarmp, freelancer, i have 3+ years of work experiance i am your next web developer</p>
            {/* tools  */}
            <div className='mt-4'>
                <h2 className='text-2xl'>Tools</h2>
                <div className='flex items-center flex-wrap w-full'>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <DiJavascript />Javascript
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <DiJavascript />Javascript
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <FaNodeJs />Node js
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <SiTailwindcss />Tailwind css
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <SiRedux  />Redux
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <DiGitMerge />Git
                    </div>
                    
                </div>
            </div>

        {/* interest  */}
         <div className='mt-2'>
                <h2 className='text-2xl'>Interests</h2>
                <div className='flex items-center flex-wrap w-full'>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <FiCode />Coding
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <MdLocalAirport />Trvaling
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <MdNature />Natural
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <GiSelfLove />Decipline
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <BsFillBookFill  />Learning
                    </div>
                    <div className='m-3 flex items-center text-center rounded-xl bg-gray-300 w-28 justify-centerh-7 text-lg '>
                        <BsFillBoxFill />Learning
                    </div>
                    
                </div>
            </div>
        </div>

        
      </motion.div>

      <Service />
    </>
  )
}

export default About
