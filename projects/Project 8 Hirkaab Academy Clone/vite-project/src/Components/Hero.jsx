import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  
  return (
    <div>
       {/* start hero section  */}


    <div className='flex mt-[7%] items-center  mx-[13%] justify-between '>
      <div className='  '>
        <h1 className='text-4xl font-bold'>Hirkaab Academy</h1>
        <p className='w-[70%] text-1xl text-gray-500 leading-normal '>Hirkaab Academy waa Madal Online oo aad ka baranaysid Graphic Desing, Web Design, . Vedio  Editing iyo Luuqadda English-ka</p>
        <button className=' text-white w-24  h-12 mt-5 ' style={{borderRadius: "6px", backgroundColor: "#002840"}}>Register</button>
      <Link to="/courses"> <button className='bg-green-500 text-white w-[110px]  h-12 mt-5 ml-3 ' style={{borderRadius: "6px", backgroundColor: " #00cd8e"}}>All Courses</button></Link> 
      </div>
      <div>
        <img src="./image hero.png" alt="" className=''/>
      </div>
    </div>


    {/* start features  */}
    <div className='mt-20 text-center mb-20'>
      <h1 className='text-6xl font-bold mb-5'>Free Features</h1>
      <p className='text-gray-500'>Start Your Learning Journey with our free tools  and resources and skill up You Skillset</p>
    </div>
    {/* features  */}

   <div className='flex items-center mx-[10%] mb-40'>
  {/* part one */}
  <div className='flex flex-col items-center mx-4'>
    <img src="./f one.png" alt="" className="duration-300 hover:scale-90"/>
    <h2 className='text-2xl font-bold text-center mt-4'>Free Course  <br/> Access </h2>
    <p className='text-center mt-2'>Start learning with our free courses and resources</p>
  </div>
  {/* part two */}
  <div className='flex flex-col items-center mx-4'>
    <img src="./f two.png" alt="" className="duration-300 hover:scale-90"/>
    <h2 className='text-2xl font-bold text-center mt-4'>Free Course  <br/> Access </h2>
    <p className='text-center mt-2'>Start learning with our free courses and resources</p>
  </div>
  {/* part three */}
  <div className='flex flex-col  items-center mx-4'>
    <img src="./f three.png" alt="" className="duration-300 hover:scale-90"/>
    <h2 className='text-2xl font-bold text-center mt-4'>Free Course  <br/> Access </h2>
    <p className='text-center mt-2'>Start learning with our free courses and resources</p>
  </div>
  {/* part four */}
  <div className='flex flex-col  items-center mx-4'>
    <img src="./f four.png" alt="" className="duration-300 hover:scale-90"/>
    <h2 className='text-2xl font-bold text-center mt-4'>Free Course  <br/> Access </h2>
    <p className='text-center mt-2'>Start learning with our free courses and resources</p>
  </div>
</div>

    </div>
  )
}

export default Hero
