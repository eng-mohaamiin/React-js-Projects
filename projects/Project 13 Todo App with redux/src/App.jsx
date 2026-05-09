import React from 'react'
import PageTitle from './components/PageTitle'
import AppHeader from './components/AppHeader'
import styles from "./styles/Modules/app.module.scss"
import AppContent from './components/AppContent'

const App = () => {
  return (
    <div className='container'>
      <PageTitle />
      <AppHeader />
      <AppContent />
    </div>
  )
}

export default App
