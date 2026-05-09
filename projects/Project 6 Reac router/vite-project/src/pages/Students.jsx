import React from 'react'
import { useParams } from 'react-router-dom'

const Students = () => {
    let {serviceName} = useParams()
  return (
    <div className='container'>
      <h1> <b>{serviceName}</b></h1>
    </div>
  )
}

export default Students
