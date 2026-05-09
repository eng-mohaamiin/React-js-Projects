import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './Components/Home';
import Courses from './Components/Courses';
import About from "./pages/Content"
import Services from './pages/Services';
import Login from './pages/Login';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import CoursesPage from './pages/CoursesPage';
import SingleCourse from './Components/SingleCourse';
import NotFound from './Components/NotFound';

const App = () => {
  return (
    <>
    <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='courses' element={<CoursesPage />} />
        <Route path="/courses/course-category/:category" element={<CoursesPage />} />
        <Route path='services' element={<Services />} />
        <Route path="/courses/:name" element={<SingleCourse />} />
        <Route path='login' element={<Login />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    <Footer />
    
    </>
  );
};

export default App;
