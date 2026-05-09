import React from 'react'
import { Link } from 'react-router-dom'
import Title from './Title'


const Notfound = () => {
  <Title title="Hirkaab Academy -Not Found" />
  return (
    <>
    <div>
      <h1>Not Found  Page</h1>
      <button><Link to="/">Go to the home</Link></button>
    </div>

  </>
  )
}

export default Notfound
