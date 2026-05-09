import React from "react";
import { CiMenuBurger } from "react-icons/ci";
import HeroSection from "./HeroSection";
import { animate, AnimatePresence, motion } from "framer-motion";

// bg-[#f97316]
// bg-[#64748b]
// bg-[#f1dabf]
//
// bg-[#e86f00]
//  bg-[#f19509]

const Header = () => {
  return (
    <>
      <div className="header md:h-screen ">
        <div className="text-center md:px-[100px] px-[20px] md:pt-[40px] pt-[30px]  text-white">
          <motion.div
            whileInView={{opacity: 1, y: 0}}
            initial={{opacity:0, y: -60}}
            transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.3,
             }}
          className=" flex items-center justify-between">
            <h2 className="md:text-2xl text-xl font-medium ">
              <span className="text-[#f97316] ">CODERS</span> COFFEE.
            </h2>
            <CiMenuBurger className="text-3xl font-bold" />
          </motion.div>
        </div>

        <HeroSection />
      </div>

    
    </>
  );
};

export default Header;
