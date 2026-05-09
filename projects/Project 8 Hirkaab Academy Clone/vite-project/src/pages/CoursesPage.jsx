import React, { useContext, useEffect, useState } from 'react'
import { CourseContext } from '../context/CourseContext'
import { Link, useNavigate, useParams } from 'react-router-dom'
// import { assets } from '../assets/asset'

// filter waa in wixii wax laga soo bixiyo 
const CoursesPage = () => {
  // loading 
  let [loading, setLoading] = useState(false)

  // searching 
const [searchText, setSearchText] = useState('');
const [sortOption, setSortOption] = useState("");


// assets waa coursooyinka oo dhan ayuu kuu haya datadooda
  let {assets} = useContext(CourseContext)
  let [course, setCourses] = useState([])
  let navigate = useNavigate()

  let { category } = useParams()
  console.log(category)

// course filter 
let courseFilter = () => {
  setLoading(true);

  setTimeout(() => {
    let filtered = assets;

    if (category) {
      filtered = filtered.filter(aset => aset.category === category);
    }
  //  searching 
    if (searchText) {
      filtered = filtered.filter(aset =>
        aset.name.toLowerCase().includes(searchText.toLowerCase())
      );
    }
  

    // options 
     if (sortOption === "asc") {
      // localeCompare
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "desc") {
      filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    setCourses(filtered);
    setLoading(false);
  }, 2000);
};


useEffect(()=>{
  courseFilter()
},[assets, category,searchText,sortOption])

  return (

    
    <div>
       <div className='w-full mt-[40px] h-[430px] overflow-hidden relative mb-[100px] '>
                <div className='absolute top-0 right-0  w-full h-full opacity-30 bg-black'>
                    
                </div>
                <div className='pt-32 pl-64 absolute top-0 right-0 w-full h-full'>
                    <h1 className='text-[50px] font-semibold text-white '>Archives: Course</h1>
                    <p className='w-[340px] mt-5 bg-white py-2  text-slate-500 text-2xl text-center'>   Hirkaab Academy   &gt;  Courses       </p>
                </div>
                <img src="/coverimage.jpg" alt="" className='-mt-96'/>
          </div>
      {/* searching and select options  */}
      <div className='flex justify-between items-start mx-[60px]'>
      <div className='border border-gray-300 mt-[0px] inline-block rounded-lg  '>
        <i className='fa fa-search ml-[5px]'></i>

        <input
          type="text"
          placeholder="Search..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full md:w-64 px-4 py-2 rounded-lg focus:outline-none"
        />

      </div>


      {/* select options  */}
      <div  className=''>
      <select class="block  md:w-64 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring--500"
      
      onChange={(e)=> setSortOption(e.target.value)}
          value={sortOption}

      
      >
        <option value="">Release Date(newest first)</option>
        <option value="asc">Course Title (a-z)</option>
        <option value="desc">Course Title (z-a)</option>
      </select>
      </div>
</div>


{/* ----------------start checkboxes------------------------  */}

<div className='absolute top-[740px] left-[150px] '>
  <h1 className='text-2xl font-bold'>Categories</h1>
  <div>
    {/* part one  */}
   <div class="flex items-center gap-2 mt-7">
            <input type="checkbox" id="input-1" className="check-input"/>
            <label htmlFor='input-1'  className="checkbox">
               <svg viewBox="0 0 22 16" fill="none">
                <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
                </svg>

            </label>
            <label htmlFor='input-1' className='catagory cursor-pointer'  onClick={()=>{
              category === "Graphic Design" ? navigate('/courses') : navigate('/courses/course-category/Graphic Design')
            }}>Graphic Design</label>
      </div>

      {/* part two  */}
     
       <div class="flex items-center gap-2 mt-7">
            <input type="checkbox" id="input-2" className="check-input"/>
            <label htmlFor='input-2'  className="checkbox">
               <svg viewBox="0 0 22 16" fill="none">
                <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
                </svg>

            </label>
            <label htmlFor='input-2' className='cursor-pointer'  onClick={()=>{
              category === "Video Editing" ? navigate('/courses') : navigate('/courses/course-category/Video Editing')
            }}>Video Editing</label>
      </div>

      {/* part three  */}

      <div class="flex items-center gap-2 mt-7">
            <input type="checkbox" id="input-2" className="check-input"/>
            <label htmlFor='input-3'  className="checkbox">
               <svg viewBox="0 0 22 16" fill="none">
                <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
                </svg>

            </label>
            <label htmlFor='input-3' className='cursor-pointer'  onClick={()=>{
              category === "Video Editing" ? navigate('/courses') : navigate('/courses/course-category/Front End')
            }}>Front End</label>
      </div>
      
       {/* part four  */}

      <div class="flex items-center gap-2 mt-7">
            <input type="checkbox" id="input-4" className="check-input"/>
            <label htmlFor='input-4'  className="checkbox">
               <svg viewBox="0 0 22 16" fill="none">
                <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
                </svg>

            </label>
            <label htmlFor='input-4' className='cursor-pointer'  onClick={()=>{
              category === "Video Editing" ? navigate('/courses') : navigate('/courses/course-category/Back End')
            }}>Back End</label>
      </div>

        {/* part five  */}

      <div class="flex items-center gap-2 mt-7">
            <input type="checkbox" id="input-5" className="check-input"/>
            <label htmlFor='input-5'  className="checkbox">
               <svg viewBox="0 0 22 16" fill="none">
                <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
                </svg>

            </label>
            <label htmlFor='input-5' className='cursor-pointer'  onClick={()=>{
              category === "Web Design" ? navigate('/courses') : navigate('/courses/course-category/Web Design')
            }}>Web Design</label>
      </div>
        {/* part six  */}

      <div class="flex items-center gap-2 mt-7">
            <input type="checkbox" id="input-6" className="check-input"/>
            <label htmlFor='input-6'  className="checkbox">
               <svg viewBox="0 0 22 16" fill="none">
                <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
                </svg>

            </label>
            <label htmlFor='input-6' className='cursor-pointer'  onClick={()=>{
              category === "FullStack" ? navigate('/courses') : navigate('/courses/course-category/FullStack')
            }}>FullStack</label>
      </div>
        {/* part seven  */}

      <div class="flex items-center gap-2 mt-7">
            <input type="checkbox" id="input-7" className="check-input"/>
            <label htmlFor='input-7'  className="checkbox">
               <svg viewBox="0 0 22 16" fill="none">
                <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
                </svg>

            </label>
            <label htmlFor='input-7' className='cursor-pointer'  onClick={()=>{
              category === "FullStack" ? navigate('/courses') : navigate('/courses/course-category/Framework')
            }}>Framework</label>
      </div>
    
  </div>


{/* 
  <button   className="mt-10  py-1 border border-[#00cd8e] text-[#00cd8e] rounded hover:bg-[#002840] hover:border-transparent w-[170px] hover:text-white transition duration-300"

  onClick={()=>{
  setSearchText("")
  setCourses("")
  navigate("/courses");
}}> <i className='fa fa-close'></i> Clear All Filters </button> */}


</div>















      
      {/*-------------------------------------- start  courses--------------------------------------- */}




{loading ? (
  <div className="col-span-3 flex justify-center items-center mt-[100px] mb-[600px]">
    <p className=" spinner text-center text-xl font-semibold text-gray-500">
      {/* Loading courses... */}
    </p>
  </div>
) : 

// hadii searching oo qaldanyahay 
 course.length === 0 ? (
  <div className="col-span-3 text-center mt-[100px] mb-[300px] text-xl text-gray-500 font-semibold">
   <p className='mb-[1000px]'> coulrd'nt load {searchText}</p>
  </div>
) : 
(

  








       <div className='mx-[2%] grid lg:grid-cols-3 lg:ml-[340px] mt-[50px]   mb-[200px]'>
      {/* part one  */}
      {course.map((info,index)=>(
        <div key={index} className='bg-white border-[1px]  border-gray-300 w-[320px]   mb-8 ' style={{borderRadius:  "5px"}}>
          <Link to={`/courses/${info.name}`}>
        <img src={info.imageCourse} alt="" className='w-[320px] cursor-pointer ' style={{borderRadius: "5px 5px 0px 0px"}}/>
        </Link>
        <div className='flex items-center gap-3'>
        <img src={info.star} alt=""  className='w-[105px] mt-4 ml-3'/>
        <p className='mt-4'>{info.startText} <span className='text-gray-400'></span></p>
        </div>
        <h1 className='mt-3 inline-block cursor-pointer text-2xl font-medium ml-3 mb-3 hover:text-[#00cd8e] duration-500'>{info.name}</h1>
        <div className='flex gap-4 items-center mb-4'>
          <img src={info.teacherImage} alt=""  className='w-10 h-10 rounded-full  object-cover ml-3 bg-gray-300  p-[1px] rounded-full w-10 h-10'/>
          <p> <span className='text-gray-400'>By </span>{info.teacher} </p>
        </div>
        <div className='ml-5'>
          <hr className="my-4 border-gray-300" />
        <span>{info.fees}</span>
        <button className='border-[1px] w-[70%]  mt-2 border-[#00cd8e] rounded py-1 ml-3 mr-3 px-8  mb-4 hover:bg-[#002840] text-[#00cd8e] text-[18px] hover:text-white hover:border-transparent '> Enroll Course</button>
        </div>
      </div>

      ))}

    </div>
)}
    </div>
  )
}

export default CoursesPage
