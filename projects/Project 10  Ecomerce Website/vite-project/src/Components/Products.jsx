import React from 'react'

import Product from './Product'


let products= [
    {
        id: 1,
        name : "Mackbook air m3",
        urImage: "https://res.cloudinary.com/db8dtpaus/image/upload/v1752903654/gdqirmwiiyvbgdjudqbr.jpg",
        price: "0.01"

    },
     {
        id: 2,
        name : "Mackbook air m2",
        urImage: "https://res.cloudinary.com/db8dtpaus/image/upload/v1752903602/o1wxhg1rgy0qrxb3za4n.jpg",
        price: "0.01"

    },
     {
        id: 3,
        name : "Mackbook air m1",
        urImage: "https://res.cloudinary.com/db8dtpaus/image/upload/v1752862749/u8xdzdxfi55te0bhgxeo.jpg",
        price: "-0.01"

    },
     {
        id: 4,
        name : "Rolex3",
        urImage: "https://res.cloudinary.com/db8dtpaus/image/upload/v1752862296/navhpkkedkrl8fmhj8yy.jpg",
        price: "0.01"

    },
     {
        id: 5,
        name : "Rolex2",
        urImage: "https://res.cloudinary.com/db8dtpaus/image/upload/v1752862232/j8jfzvvkcfwq6ngkmu6x.jpg",
        price: "0.01"

    },
     {
        id: 6,
        name : "Rolex1",
        urImage: "https://res.cloudinary.com/db8dtpaus/image/upload/v1752862176/yk3pqwjq3pofe0v4sjnq.jpg",
        price: "0.01"

    },
]
const Products = () => {
  return (
    <div className='grid'>
       {products.map((product, index)=>(
        <div key={index} >
            <Product  product={product}/>
        </div>
      ))}
    </div>
  )
}

export default Products
