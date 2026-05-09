import React, { useContext, useEffect, useState } from 'react'
import { test } from '../assets/asset'
import { CourseContext } from '../context/CourseContext'
import { Link, useParams } from 'react-router-dom'
import { FaBars, FaUserGraduate } from "react-icons/fa"

const SingleCourse = () => {
      
    let {assets} = useContext(CourseContext)

     let [course, setCourses] = useState([])

  let { name } = useParams()
  console.log(course)

//   console.log(category)

let courseFilter = ()=>{
  if(name){
        // course walbo categorigeeda haduu la mid noqdo category  aan click soo siiyay isoo bandhig category inta isku midka ay y
    setCourses(assets.filter(aset =>aset.name === name))
  }
  else{
    setCourses(assets)
  }
}

useEffect(()=>{
  courseFilter()
},[assets, name])










  return (
    <div>
      {/* hero  */}
        {course.map((single)=>(
            <div className='w-full mt-[40px] h-[430px] overflow-hidden relative lg:mb-[200px]'>
                <div className='absolute top-0 right-0 w-full h-full opacity-30 bg-black'>
                </div>
                <div className='pt-32 pl-64 absolute top-0 right-0 w-full h-full'>
                    <h1 className='text-[50px] font-semibold text-white'>Course Details</h1>
                    <p className='w-[440px] mt-5 bg-white py-2 px-5 text-slate-500'>  <Link to="/" className='cursor-pointer'>Hirkaab Academy </Link>    <Link to="/courses" className='cursor-pointer'>Courses &gt;</Link>    <Link to={`/courses/course-category/${single.category}`}>{single.category}  &gt; </Link>  <span className='font-medium text-black'>{single.name} </span>    </p>
                </div>
                <img src="/coverimage.jpg" alt="" className='-mt-96'/>
          </div>
        ))}

          {/* start couorse information  */}
          {course.map((test,index)=>(
            <div key={index} className="w-[90%]px-3 sm:px-0 mx-4 sm:mx-[3%] mt-24">
                    {/* {filterCourse.map((item, index) => ( */}
                        <div  className="rounded overflow-hidden">
                            <img className=' w-24' src="/start one.png"alt='image' />
                            <p className='text-2xl font-bold mt-5'>{test.name}</p>
                            {/* info  */}
                            <div className='flex gap-2 items-center text-sm text-slate-500 mt-5'>
                                <img src={test.teacherImage} alt="" style={{  width: "40px", height: "40px",  objectFit: "cover" , borderRadius: "100px"}} className="  mr-3 " /> by<span  className='text-black font-medium'>{test.teacher}</span>Categories: <span className='text-black font-medium'>   <Link  to={`/courses/course-category/${test.category}`} className='hover:text-[#00cd8e] hover:duration-500'>{test.category}</Link>   </span>
                            </div>
                            
                            {/* course cover and side  */}
                            <div className='flex gap-10 mt-10'>
                                {/* cover image  */}
                                <img className='bg-blue-50 w-[700px] rounded' src={test.imageCourse} />
                                <div className="border-gray-300 border-[1.5px] w-[500px] bg-[#F4F6F9] h-[350px] rounded-lg overflow-hidden">
                                    {/* price  */}
                                    <div className='p-8'>
                                        <p className="font-semibold text-4xl">
                                        <span className="ml-4 text-xl font-light text-black font-medium ">{test.Free ? "Free" : test.fees}</span>
                                        </p>
                                       <button className='bg-[#01CD8E] text-white w-full p-3 font-medium hover:bg-black hover:duration-500 hover:text-white rounded-md mt-5 text-sm'>Add to Cart</button>
                                    </div>
                                    <div className='flex flex-col gap-7 bg-white p-5 mt-[110px] '>
                                        <div className='flex gap-3 items-center text-[#888a8d]'>
                                             <img src="/enroll image.png" alt="image" className='w-[30px] inline-block '/>
                                            <p>Intermeditae</p>
                                        </div>
                                       
                                    </div>
                                </div>
                            </div>

                            {/* about  */}
                            <div className='mt-8 mb-64'>
                                <h2 className='text-2xl font-bold text-slate-700'>About Course</h2>
                                <p className='text-sm font-light text-slate-700 mt-5'>{test.about}</p>
                            </div>
                        </div>
                    {/* ))} */}
            </div>
          ))}
    </div>
  )
}

export default SingleCourse
