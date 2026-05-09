import React, { useState } from "react";
import assets from "../assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";


const Navbar = ({theme, setTheme}) => {


    let [sidebarOpen, setSidebarOpen] = useState(false)




  return (
    <>
      <div
        className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px py-4 sticky
       top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70
       
       "
      >
        <img src={theme === "dark" ? assets.logo_dark : assets.logo} 
        className="w-32 sm:w-40"
        alt=""/>
        
        
        <div className="  text-gray-700 dark:text-white sm:text-sm max-sm:w-60 
        max-sm:pl-10 max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col 
        max-sm:bg-[#5044e5]  max-sm:pt-20 flex sm:text-center gap-5 transition-all
        
        "

        >
            <img src={assets.close_icon}  className="w-5 absolute right-4 top-5 sm:hidden" alt=""/>

            
            <a href="#" className="sm:hover:border-b sm:hover:border-gray-700">Home</a>
            <a href="services" className="sm:hover:border-b sm:hover:border-gray-700">Services</a>
            <a href="our-work" className="sm:hover:border-b sm:hover:border-gray-700">Our Work</a>
            <a href="contact-us" className="sm:hover:border-b sm:hover:border-gray-700">Contact Us</a>
        
        </div>

{/* contact us  */}
        <div>

            <ThemeToggleBtn theme={theme}  setTheme={setTheme} />

            <a
            className="text-sm max-sm:hidden flex items-center gap-2 bg-[#5044e5] text-white px-6 py-2 rounded-full 
             cursor-pointer hover:scale-103 transition-all
            "
             href="contact-us">Contact <img src={assets.arrow_icon} width={14} alt=""/></a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
