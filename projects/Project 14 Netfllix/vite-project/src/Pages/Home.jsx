import React from 'react'
import HomeHer from '../Components/HomeHer'
import Feature from '../Components/Features/Feature'
import Features from '../Components/Features/Features'
import Faqs from '../Components/FAQS/Faqs'
import Footer from '../Components/Footer/Footer'

const Home = () => {
  return (
    <div className='relative'>
      <HomeHer />
      <Features />
      <Faqs />
      <Footer />
    </div>
  )
}

export default Home
