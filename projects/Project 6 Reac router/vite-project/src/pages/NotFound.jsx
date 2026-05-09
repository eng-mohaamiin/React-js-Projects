import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div>
      <h1>Not Found  Page</h1>
      <button><Link to="/">Go to the home</Link></button>
    </div>
  )
}

export default NotFound
