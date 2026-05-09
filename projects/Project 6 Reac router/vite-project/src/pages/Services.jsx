import React from 'react'
import { serviceData } from './sevice'
import { Link } from 'react-router-dom'

const Services = () => {
  return (
    <div>
      <h1>Services</h1>
      <div class="container-services">
      {serviceData.map((service,index)=>(
        <React.Fragment key={index}>
        <div class="service-grid">
        <img src={service.img} alt=""/>
        <h3>{service.name}</h3>
        <p style={{color: "white"}}> <Link  to={`/services/${service.id}`} >{service.desc}</Link> </p>
        </div>
        </React.Fragment>
        
        
      ))}
      </div>
    </div>
  )
}

export default Services
