import React from 'react'
import './footer.css'

const Footer = () => {
    
  return (
    <div className='footer'>
      <p>© {new Date().getFullYear()} Amiin Khan. All rights reserved.</p>
      <ul>
        <li>Terms of Services</li>
        <li>Privacy Policy</li>
        <li></li>
      </ul>
    </div>
  )
}

export default Footer
