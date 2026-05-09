import React from 'react'
// import Navbar from './Components/Navbar';
// import Faqs from './Components/Faqs';
// import StudentSaying from './Components/StudentSaying';
// import Courses from './Components/Courses';
// import Footer from './Components/Footer';
import Navbar from './Navbar'
import Faqs from './Faqs'
import Courses from './Courses'
import Footer from './Footer'
import StudentSaying from "./StudentSaying"
import Hero from "./Hero"

const Home = () => {
  return (
    <div>
        <Hero />
        <Faqs />
        <StudentSaying />
        <Courses />
   
    </div>
  )
}

export default Home
