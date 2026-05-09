import React from 'react'
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  let date = new Date().getFullYear()
  return (
    <div >
      {/* footer  */}
      <div  className=' flex px-[7%] items-center justify-between bg-[#002840] h-[220px]'>
        {/* part one  */}
        <div>
          <img src="./logo white.png" alt="" className='w-[170px]'/>
        </div>
        {/* part two  */}
        <div>
          <h2 className='text-white'>Copyright &copy;  {date}. All Rigths Reserved</h2>
          <p className='text-[#364b5f] text-center text-[22px]'>developed by Somify</p>
        </div>
        {/* part three  */}
        <div className='flex items center gap-4'>
          <i class="fa-brands fa-facebook text-white bg-[#28415a;] w-[45px] h-[45px] pt-3 cursor-pointer hover:bg-[#f06272] duration-700 " style={{borderRadius: "100px", fontSize: "22px"}}></i>
          <i class="fa-brands fa-twitter text-white bg-[#28415a;] w-[45px] h-[45px] pt-3 cursor-pointer hover:bg-[#f06272] duration-300 " style={{borderRadius: "100px", fontSize: "22px"}}></i>
          <i class="fa-brands fa-instagram text-white bg-[#28415a;] w-[45px] h-[45px] pt-3 cursor-pointer hover:bg-[#f06272] duration-300 " style={{borderRadius: "100px", fontSize: "22px"}}></i>
          <i class="fa-brands fa-linkedin-in text-white bg-[#28415a;] w-[45px] h-[45px] pt-3 cursor-pointer hover:bg-[#f06272] duration-300 " style={{borderRadius: "100px", fontSize: "22px"}}></i>
        </div>
      </div>
  
  {/* whatsapp  */}
  <a
  href="https://wa.me/252614459166"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-5 right-5 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all duration-300 animate-pulseShadow"
>
  <FaWhatsapp size={30} />
</a>


    </div>
  )
}

export default Footer
