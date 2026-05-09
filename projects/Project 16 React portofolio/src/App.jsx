import React from 'react'
import Header from './Components/Header'
import Footer from './Footer'

import AnimationMain from './AnimationMain'

const App = () => {
  return (
    <div className='max-w-4xl p-2 mx-auto'>
      <Header />
      <AnimationMain />
      <Footer />
    </div>
  )
}

export default App
