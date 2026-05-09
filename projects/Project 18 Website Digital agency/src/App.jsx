import React, { useState } from 'react'
import Navbar from './Components/Navbar'

const App = () => {

  let [theme, setTheme] = useState("light")

  return (
    <div className='dark:bg-black relative'>
      <Navbar theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default App
