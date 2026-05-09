import React from 'react'
import {Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import Home from './Pages/Home';
import List from './Pages/List';
import Login from './Pages/Login';
import Browse from './Pages/Browse';
import SignUp from './Pages/SignUp';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const App = () => {
  return (
    <>
    <Routes>
      <Route path='/'  element={<Home/>}/>
      <Route path='/browse'element={<Browse/>}/>
      <Route path='/list'element={<List/>}/>
      <Route path='/login'element={<Login/>}/>
      <Route path='/signUp'element={<SignUp/>}/>
      <Route path="/browse/:slug" element={<Browse />} />
    </Routes>
    <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  )
}

export default App
