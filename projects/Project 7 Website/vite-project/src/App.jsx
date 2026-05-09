import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import {Routes, Route,} from "react-router-dom";
import LoginPage from './components/LoginPage';
import FAQS from "./components/FAQS"
import  pricing from "./components/Pricing"
import Pricing from './components/Pricing';
import Home from './components/Home';
import Testimonial from './components/Testimonial';
import Notfound from './components/Notfound';

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/> }/>
        <Route path='testimonial' element={<Testimonial />}/>
        <Route path='pricing' element={<Pricing />}/>
        <Route path="/faqs" element={<FAQS />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
      <Footer/>
     
     
    </div>
  )
}

export default App
