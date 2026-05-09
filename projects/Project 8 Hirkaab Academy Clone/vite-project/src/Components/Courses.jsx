import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/asset'
import { CourseContext } from '../context/CourseContext'
import { Link, useParams } from 'react-router-dom'


const Courses = () => {
  // console.log(assets)
  // console.log("this is popular courses", popularCourses)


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
    <>
    <h1 className='text-5xl mb-[50px] font-medium ml-[8%]'>Popular Courses</h1>
    <div className='mx-[8%] grid lg:grid-cols-3  gap-8 mb-[200px]'>
      {/* start  courses */}
      {/* part one  */}
      {assets.slice(0,6).map((info,index)=>(
        <div key={index} className='bg-white shadow-lg  hover:translate-y-[-10px] transition-all duration-700'>
        <Link to={`/courses/${info.name}`}>
        <img src={info.imageCourse} alt="" className='w-[450px] ' style={{borderRadius: "5px 5px 0px 0px"}}/>
        </Link>
        <div className='flex items-center gap-3'>
        <img src={info.star} alt=""  className='w-[105px] mt-4 ml-3'/>
        <p className='mt-4'>{info.startText} <span className='text-gray-400'></span></p>
        </div>
        <h1 className='mt-3 inline-block cursor-pointer text-2xl font-medium ml-3 mb-3 hover:text-[#00cd8e] duration-500'>Protected: Batch1</h1>
        <div className='flex gap-4 items-center mb-4'>
          <img src={info.teacherImage} alt=""  className='w-10 h-10 rounded-full  object-cover ml-3 bg-gray-300  p-[1px] rounded-full w-10 h-10'/>
          <p> <span className='text-gray-400'>By</span> {info.teacher}</p>
        </div>
        <hr className="my-4 border-gray-300" />
        <button className='border-[1px]  mt-2 border-[#00cd8e] rounded py-1 ml-3 mr-3 px-8 w-[307px] mb-4 hover:bg-[#002840] text-[#00cd8e] text-[18px] hover:text-white hover:border-transparent '>Enroll Course</button>
      </div>

      ))}
      

    </div>
    </>
  )
}

export default Courses
