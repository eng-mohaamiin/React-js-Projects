import React, { useEffect, useState } from 'react'
import useShop from '../shopContext'
import "../style.css"
// import "./style.css"

const Product = ({product}) => {
  // let  {addToCart,removeFromCart,produts}  = useShop()
  let { addToCart, removeFromCart, products } = useShop();  // sax

  let [isIncart, setInCart] = useState(false)

// useEffect(() => {
//   let isCart = products.filter((pro) => pro.id === product.id);  // sax
//   // setInCart(isCart.length > 0);
//   console.log(isCart)
//   if(isCart.length >0){
//     setInCart(true)
//   }
//   else{
//     setInCart(false)
//   }
// }, [products]);

useEffect(()=>{
  let isCart = products.filter(pro => pro.id === product.id)
  // console.log(isCart)
  if(isCart.length >0){
    setInCart(true)
    // console.log(product.length, "this is leng")
  }
  else{
    setInCart(false)
    // console.log("this is the length",products.length)
  }
},[products])
// handleAddToCart
  let  handleAddToCart = ()=>{
    if(isIncart){
      removeFromCart(product)
    }
    else{
      addToCart(product)
    }
    // console.log(products)
  }



  
  return (
    <div>
      <div className='card' style={{
        background: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url(${product.urImage})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",

      }}>
        <div className='info'>
          <span>{product.name}</span>
          <span>${product.price}</span>
        </div>
  <button
  className={`btn ${isIncart ? "btn-secondary" : "btn-primary"}`}
  onClick={handleAddToCart}
>
  {isIncart ? "-" : "+"}
</button>

      </div>
    </div>
    
  )
}

export default Product
