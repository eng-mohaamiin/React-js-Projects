import React from 'react'
import pricingInfo from "../../../Content/PracingInfo.json"
import Title from './Title'

const Pricing = () => {
  return (
    <>
    <Title title="Hirkaab Academy -Pricing" />
    <section id="pricing">
    <div class="container-sm">
      <h3 class="pricing-heading text-xl text-center">Pricing</h3>
      <p class="pricing-subheading text-md text-center">
        Start free and scale while you grow. No hidden fees.
      </p>
      <div class="pricing-grid">
        {
          pricingInfo.map((plan,index)=>(
            <div class={`card ${plan.bgColor}`} >
          <div class="pricing-card-header">
            <h4 class="pricing-heading text-xl">{plan.title}</h4>
            <p class="pricing-card-subheading">{plan.description}</p>
            <p class="pricing-card-price">
              <span class="text-xl">{plan.price}</span>{plan.priceDetails}</p>
          </div>
          <div class="pricing-card-body">
            <ul>
              {plan.features.map((feature)=>(
                <li><i class="fas fa-check"></i> {feature}</li>
              ))}
              
              
              
            </ul>
            <a href="#" class="btn btn-primary btn-block">Get Started</a>
          </div>
        </div>
          ))
        }
        

        
      </div>
      <p class="pricing-footer text-center">
        All prices are in USD and charged per month with Flexiable Way.
      </p>
    </div>
  </section>

  </>
  )
}

export default Pricing
