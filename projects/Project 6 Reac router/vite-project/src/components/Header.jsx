import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
      <nav>
        <div>
           <Link to="/"><img src="/vite.svg" alt="" /></Link> 
        </div>
      <ul>
        <li> <Link to="/">Home</Link></li>
        <li><Link to="about">About</Link></li>
        <li><Link  to="/Services">Services</Link></li>
        <li> <Link to="/contact us">Contact </Link> </li>
      </ul>
      <button> <Link to="/form">Sign Up</Link> </button>
    </nav>
    </div>
  )
}

export default Header
