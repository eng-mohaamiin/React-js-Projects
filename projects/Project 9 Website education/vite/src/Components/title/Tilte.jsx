import React from 'react'
import "./title.css"

const Tilte = ({subTiltle,title}) => {
  return (
    <div className='title'>
      <p>{title}</p>
      <h2>{subTiltle}</h2>
    </div>
  )
}

export default Tilte
