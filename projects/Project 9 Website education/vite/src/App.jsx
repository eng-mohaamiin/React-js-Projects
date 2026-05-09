import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero/Hero'
import Barnaamij from './Components/barnaamij/Barnaamij'
import Tilte from './Components/title/Tilte'
import About from './Components/About/About'
import Compus from './Components/Compus/Compus'
import Testimonials from './Components/Testimoinals/Testimonials'
import Contact from './Components/contact/Contact'
import Footer from './Components/footer/Footer'



const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
     <div class="container">
       <Tilte subTiltle="Our PROGRAM" title="What We Offer"/>
      <Barnaamij />
      <About />
      <Tilte subTiltle="Gallary" title="Compus Photos"/>
      <Compus />
      <Tilte subTiltle="TESTIMONIALS" title="What  Student Says"/>
      <Testimonials />
      <Tilte subTiltle="Get In  Touch" title="Contact Us"/>
      <Contact />
      <Footer />
     </div>
    </div>
  )
}

export default App
