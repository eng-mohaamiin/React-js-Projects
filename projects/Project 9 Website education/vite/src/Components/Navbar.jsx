import React, { useEffect, useState } from 'react'
// import as from '../assets'
import logo from '../assets/logo.png'
import { Link } from "react-scroll";

import './Navbar.css'
const Navbar = () => {
  let [sticky, setSticky] = useState(false)

  useEffect(()=>{
    window.addEventListener("scroll",()=>{
      window.scrollY  > 650  ? setSticky(true) : setSticky(false)
    })
  },[])

  return (
    <nav className={`container ${sticky? 'dark-nav' :'' }`}>
        <img src={logo} alt=""   className='logo'/>
        <ul>
            <li> <Link to="hero" smooth={true} offset={-70} duration={500}>Home</Link> </li>
            <li><Link to="program" smooth={true} offset={-260} duration={500}>Program </Link> </li>
            <li><Link to="about" smooth={true} offset={-150} duration={500}>About Us </Link></li>
            <li><Link to="campus" smooth={true} offset={-260} duration={500}>Campus </Link></li>
            <li><Link to="testimonials" smooth={true} offset={-260} duration={500}>Testimoinals </Link></li>
            <li><Link to="contact" smooth={true} offset={-260} duration={500} className='btn'>Contact Us</Link></li>
        </ul>
    </nav>
  )
}

export default Navbar
