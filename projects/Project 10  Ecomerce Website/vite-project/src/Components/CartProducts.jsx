import React from 'react'
import useShop from '../shopContext'

const CartProducts = () => {
  // show product in the cart 
    let {products,total,removeFromCart} = useShop()
  return (
    <div>
      <div className='cart-products'>
        <h2>Cart Products</h2>
        {
            products.map((product)=>(
                <div className='cart-product'>
                    <div className='cart-title-img'>
                        <img className='w-[100px]' src={product.urImage} alt=""/>
                        <span>{product.name}</span>
                    </div>
                    <h5>${product.price}</h5>
                    <span className='delete' onClick={()=> removeFromCart(product)}>Delete</span>
                </div>
            ))
        }
        <div className='total-price'>
            <h2>Total Price : ${total}</h2>
        </div>
      </div>
    </div>
  )
}

export default CartProducts
