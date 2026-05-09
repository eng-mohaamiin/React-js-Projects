import React from 'react'
import { Link } from 'react-router-dom'
import { BsGithub, BsTwitter, BsInstagram } from "react-icons/bs";
import Testimonials from './Testimonials';
import {motion} from "framer-motion"


const ShowCase = () => {
  return (
    <>
    {/* 768px wixii ka yar flex-col-reverse ka dhig  */}
      <motion.div className='flex flex-col-reverse md:flex-row mt-24 items-center justify-between'
      
      initial={{y: 100}}
      animate={{y: 0}}
      
      
      >
        <div className='space-y-6 text-center  md:text-left'>
            <h1 className='font-bold text-gray-600 text-3xl  '>Amiin Khan</h1>
            <p className='text-gray-400 text-xl'>i am front-end developer with couple of experiance <br/> design websites convert into funtion web page</p>
            <div className='flex space-x-4 text-center justify-center md:justify-start '>
                <h1 className='cursor-pointer text-2xl transition-all hover:text-blue-600'><Link to="https://github.com/eng-mohaamiin"><BsGithub /> </Link></h1>
                <h1 className='cursor-pointer text-2xl transition-all hover:text-blue-600'><Link to="https://github.com/eng-mohaamiin"><BsInstagram /> </Link></h1>
                <h1 className='cursor-pointer text-2xl transition-all hover:text-blue-600'><Link to="https://github.com/eng-mohaamiin"><BsTwitter /> </Link></h1>
            </div>
            {/* download  */}
            <button className='bg-blue-600 text-white p-2 hover:-translate-y-1 duration-100 rounded-lg'>
                <a href="resume.pdf" download={true}>Download Resume</a>
            </button>
        </div>

        {/* right  */}
        <div className='w-80 mb-10 md:0'>
            <img className='rounded-full object-cover' src="https://avatars.githubusercontent.com/u/177255633?v=4" alt=""/>
        </div>
      </motion.div>
      <Testimonials />
    </>
  )
}

export default ShowCase
