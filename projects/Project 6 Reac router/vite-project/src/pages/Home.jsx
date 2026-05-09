import React from 'react'
import Header from '../components/Header'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const Home = () => {
     let year = new Date().getFullYear()
  return (
    <>
     {/* <Header /> */}
      <Contact />
      <Footer YEAR={year} />
    </>
  )
}

export default Home
