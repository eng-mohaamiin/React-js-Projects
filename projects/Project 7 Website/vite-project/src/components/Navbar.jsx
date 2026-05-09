import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Title from './Title'


const Navbar = () => {
  let [open,setOpen] = useState(false)
  return (

    <>

    <Title title="Hirkaab Academy -Hirkaab Academy - Learn Now" />
    
    <div class="navbar">
      <div class="container">
          <img src="./logo.png" alt="" className='logo'/>
          <div class="main-menu">
            <ul>
              
              {/* <li> <Link to="/">Home</Link></li> */}
              <li> <Link to="/"> <a href="/">Home</a></Link></li>
              <li> <Link to="testimonial"> <a href="">Testimonial</a></Link></li>
              <li><Link to="pricing"><a href="">Pricing</a></Link></li>
              <li><Link to="faqs"><a href="">FAQS</a></Link></li>
              <li className='btn'><Link to="login"><i className='fa fa-user'>Login</i></Link></li>
            </ul>
          </div>
          {/* <i className='fa fa-close' onClick={()=> setOpen(true)} id='burger'></i> */}
          <img src="https://cdn-icons-png.flaticon.com/128/1828/1828859.png" alt=""  id='burger' onClick={()=> setOpen(true)}/>

          { open &&

          <div class="mobile-menu">
                      <i className='fa fa-close' onClick={()=> setOpen(false)} id='close-btn'></i>

            <ul>
               <li> <Link to="/"> <a href="/">Home</a></Link></li>
              <li><Link to="pricing"><a href="">Pricing</a></Link></li>
              <li><Link to="faqs"><a href="">FAQS</a></Link></li>
              <li className='btn'><Link to="login"><i className='fa fa-user'>Login</i></Link></li>
            </ul>
          </div>
          
          }
      </div>
    </div>
</>
   
  )
}

export default Navbar
