import React from 'react'
import "../style.css"
import { Link } from 'react-router'
import useShop from '../shopContext'
useShop
const Heaader = () => {
  let  {products} = useShop()
  return (
    <div className='menu'>
      <a href="" className='logo'>Reactify</a>
      <div className='links'>
       <Link to="/">Home</Link>
       <Link to="/about">About</Link>
       <Link to="/contact"> Contact</Link>
        <Link to="/cart">Cart</Link>
      </div>
      <a href="#"  className='cart'>{products.length}</a>
    </div>
  )
}

export default Heaader
