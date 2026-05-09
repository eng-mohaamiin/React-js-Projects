import React from 'react'
import Testimonials from "../../../Content/TestimonialData.json"
import Title from './Title'
const Testimonial = () => {
  return (
    <>
    <Title title="Hirkaab Academy -Testimonial" />
    <div>
<section class="testimonials bg-dark">
  <div class="container">
    <h3 class="testimonials-heading text-xl">Some Our Students Saying.</h3>
    <div class="slider-container">
      <button class="slider-arrow left" >&#8592;</button>
      <div class="testimonials-slider">
        <div class="testimonials-grid">
          {Testimonials.map((person)=>(
             <div class="card">
            <p>{person.Quote}</p>
            <p>{person.name}</p>
            <p>{person.title}</p>
          </div>
          ))}
         

          
        </div>
       
      </div>
      <button class="slider-arrow right" onclick="moveSlide(1)">&#8594;</button>
    </div>
  </div>
</section>
    </div>


    </>
  )
}

export default Testimonial
