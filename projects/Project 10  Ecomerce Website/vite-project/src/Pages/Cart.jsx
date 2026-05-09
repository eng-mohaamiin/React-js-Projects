import React from 'react'
import CartProducts from '../Components/CartProducts'
import Payment from "../Components/Payment"
import useShop from '../shopContext'
const Cart = () => {
  let {products} = useShop()
  if(products.length  <1) return <h1>Cart Is Empty</h1>
  return (
    <div>
      <div className='cart-container'>
        <CartProducts />
        <Payment />
      </div>
    </div>
  )
}

export default Cart
