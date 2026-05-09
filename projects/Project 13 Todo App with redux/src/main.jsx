import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/GlobalStyle.css'
import App from './App.jsx'
import AppContent from "./styles/Modules/app.module.scss"
import style from "./styles/Modules/button.module.scss"
import { Provider } from 'react-redux'
import { Store } from './STORE/Store.js'
import toast, { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={Store} >
    <App />
    <Toaster
    position='right-top'
    toastOptions={{
      style:{
        fontSize : '1.6rem',
      }
    }}
      />
  </Provider>
    
    
  </StrictMode>,
)
