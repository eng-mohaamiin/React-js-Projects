import React from 'react'

const Hero = () => {
  return (
    <div class="hero">
      <div class="container">
        <div class="hero-cnt">
          <h1 class="hero-heading text-xxl">Hirkaab Academy</h1>
          <p class="hero-text">Learn anywhere, anytime best an online platform. Learn. Learn 
            differencce skills in one  place with a Team.</p>
            <div class="hero-butons">
              <a href="" className='btn btn-primary'>Get Started</a>
              <a href="" className='btn'> <i  className='fas fa-laptop'> </i>Learn Code</a>
            </div>
        </div>
        <img src="./man.png" alt=""/>
      </div>
    </div>
  )
}

export default Hero
