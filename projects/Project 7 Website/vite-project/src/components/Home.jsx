import React from 'react'
// import Navbar from "./Navbar"
import Hero from "./Hero"
import Testimonial from "./Testimonial"
import Pricing from './Pricing'
import FAQS from './FAQS'
import Title from './Title'

const Home = () => {
  return (
    <>
    <Title title="Hirkaab Academy -home" />
      <Hero />
      <Testimonial />
      <Pricing />
      <FAQS />

  </>
  )
}

export default Home
