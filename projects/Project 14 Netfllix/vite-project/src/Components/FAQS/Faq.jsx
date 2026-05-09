import React, { useState } from 'react'
import { FaPlus } from "react-icons/fa6";
import { IoMdClose } from 'react-icons/io';


const Faq = (faq) => {
    let [show, setShow] = useState(false)
  return (
    <>
      <div className='mx-auto flex-col py-[2px] px-2 sm:max-w-screen-md'>
        <div  className='my-[2px] flex justify-between bg-[#303030] py-4 px-[20px] sm:py-5 sm:px-6'>
            <h1 className='text-lg sm:text-2xl'>{faq.title}</h1>
            {show? <IoMdClose  onClick={() => setShow(false)} className='h-6 w-6 cursor-pointer' /> :

            <FaPlus onClick={() => setShow(true)} className='h-6 w-6 cursor-pointer' /> }
            
        </div>
        <div className='bg-[#303030]'>
           {show && (<p className='px-2 py-4 text-lg sm:py-6 sm:px-6 sm:text-xl'>{faq.description}</p>)} 
        </div>
      </div>
    </>
  )
}

export default Faq
