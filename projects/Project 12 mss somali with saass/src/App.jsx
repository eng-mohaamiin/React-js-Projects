import React from 'react'
import Header from './components/Header'
import Timer from './components/Timer/Timer'
import Competitors from './components/Competitors/Competitors'
import VoteModal from './components/Modal/VoteModal'

const App = () => {
  return (
    <div>
      <Header />
      <Timer />
      <Competitors />
      <VoteModal />
    </div>
  )
}

export default App
