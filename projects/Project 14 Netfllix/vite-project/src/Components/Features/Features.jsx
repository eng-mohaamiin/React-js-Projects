import React from 'react'
import featurData from "../../content/features.json"
import Feature from './Feature'

const Features = () => {
  return (
    <div>
      {featurData.map((feature) => (
		    <Feature key={feature.id} {...feature} />
           
		))}
    </div>
  )
}

export default Features
