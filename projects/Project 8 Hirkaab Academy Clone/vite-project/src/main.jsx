import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './pages/price.css'
import App from './App.jsx'
// import { CourseContextProvider } from './Components/CourseContext.jsx'
import { CourseContextProvider } from './context/CourseContext.jsx'


createRoot(document.getElementById('root')).render(
  
  <CourseContextProvider>
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  </CourseContextProvider>
  
)
