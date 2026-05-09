import React, { useContext } from 'react'
import studentinfo from "../../../Content/studentInfo.json"
import Faqs from './Faqs'
import { NavLink } from 'react-router-dom'
import { CourseContext } from '../context/CourseContext'

const Navbar = () => {
  // console.log(studentinfo)
  let data = useContext(CourseContext)
  // console.log(data)
  return (
    <div>
      <div>
      <div className="flex justify-between items-center mx-[7%] mt-5">
        <div>
          <img src="./logo.png" alt="" className='w-[170px]' />
        </div>
        <div>
          <nav>
            <ul className="flex gap-5 text-md font-medium  text-gray-500" >
              <NavLink to="/" >
              <li className='home nav-link'>Home
                <div className="line-group ">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  </div>
                </li>
                </NavLink>
                <NavLink to="/courses">
              <li className='nav-link'>Course
                <div class="line-group nav-link">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  </div>
              </li>
              </NavLink>
              <NavLink to="/services" >
              <li className='nav-link'>Services
                <div class="line-group ">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  </div>
              </li>
              </NavLink>
              <NavLink to="/login" >
              <li className='nav-link'>Login
                <div class="line-group ">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  </div>
              </li>
              </NavLink>
            </ul>
          </nav>
        </div>
      </div>
    </div>

   
      










    </div>
  )
}

export default Navbar
