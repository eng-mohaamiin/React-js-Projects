import React from 'react'
import Project from './Project'
import About from './About'
import Contact from './Contact'
import ShowCase from './ShowCase'
import Testimonials from './Testimonials'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'



const AnimationMain = () => {
    // useLocation() ee react-router-dom wuxuu kuu oggolaanayaa inaad ogaato
    //  URL-ka hadda la joogo (current location) – sida pathname, search, iyo hash.
    //   Waxaa si gaar ah faa’iido u leh marka aad rabto:
    let location = useLocation()

  return (
    <div>
    <AnimatePresence>
        <Routes location={location} key={location.pathname} >
            <Route path='/' element={<ShowCase />}/>
            <Route path='project' element={<Project />}/>
            <Route path='about' element={<About />}/>
            <Route path='contact' element={<Contact />}/>
        </Routes>
    </AnimatePresence>
    </div>
  )
}

export default AnimationMain
