import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div>


  {/* {course.map((single)=>( */}
            <div className='w-full mt-[40px] h-[430px] overflow-hidden relative lg:mb-[200px]'>
                <div className='absolute top-0 right-0  w-full h-full opacity-30 bg-black'>
                    
                </div>
                <div className='pt-32 pl-64 absolute top-0 right-0 w-full h-full'>
                    <h1 className='text-[50px] font-semibold text-white '>Page Not Found</h1>
                    <p className='w-[300px] mt-5 bg-white py-2  text-slate-500 text-2xl text-center'>   Hirkaab Academy    404       </p>
                </div>
                <img src="/coverimage.jpg" alt="" className='-mt-96'/>
          </div>
        {/* ))} */}


        <div class="flex  justify-center items-center flex-col mb-64">
            <img src="/logo.png" alt=""/>
            <h1 className='text-[#02840] text-5xl font-medium mt-20 mb-10'>Page Not  found</h1>
            <p className='text-gray-500'>Oops! The Page you are looking for does not exist. it might  have been moved or deleted.</p>
           <Link to="/"> <button className='bg-[#00cd8e] p-2 w-[140px] h-14 hover:bg-[#002840] text-white duration-300  mt-5 rounded'>Back To Home</button></Link>
        </div>


    </div>
  )
}

export default NotFound
