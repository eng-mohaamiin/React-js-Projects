import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenuAlt3 } from "react-icons/hi";
import { GrClose } from "react-icons/gr";


const Header = () => {
    let [open,setOpen] = useState(false)
    
  return (
    <>
      <div className="flex items-center justify-between pt-2 ">
        <div className="md:text-2xl font-bold">
          <Link to="/">Amiin Designer</Link>
        </div>
        {/* large screen navigation  */}
        {/* 768px haduu ka yaryahay qari navigation  */}
        <div className="hidden md:flex items-center gap-6 font-medium text-gray-600">
          <Link to="/">Home</Link>
          <Link to="about">About</Link>
          <Link to="project">Project</Link>
          <div className="bg-blue-600 text-white hover:-translate-y-1 duration-100 px-3 py-1 rounded-lg">
            <Link to="contact">Contact</Link>
          </div>
         
        </div>

         {/* mobile navigaiton  */}
          <div className={`
          fixed top-0 z-50 bg-white w-60 h-screen 
          ${open? 'right-0': 'right-[-100%]'}
             shadow-2xl md:hidden flex flex-col
             gap-10 space-y-6 font-medium text-gray-600 pt-20 p-6 duration-100 `}>
            <Link to="/">Home</Link>
          <Link to="about">About</Link>
          <Link to="project">Projects</Link>
          <div className="bg-blue-600 w-24 text-white hover:-translate-y-1 duration-100 px-3 py-1 rounded-lg">
            <Link to="contact">Contact</Link>
          </div>
          </div>
          {/* menu bar  */}
          <div className="text-2xl md:hidden z-50">
            {
                open ? (
                    <GrClose onClick={()=> setOpen(!open)} className="h-7 text-2xl cursor-pointer" />
                ):
                (
                <HiMenuAlt3 onClick={()=> setOpen(!open)}className=" text-[34px] cursor-pointer"/>
                )
            }
            
        </div>
        
      </div>
    </>
  );
};

export default Header;
