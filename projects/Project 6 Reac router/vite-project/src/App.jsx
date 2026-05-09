import React from "react";
import "./index.css"
import Home from "./pages/Home";
import About from "./pages/About";
import ContactUs from "./pages/ContactUs";
import Services from "./pages/Services";
import {Routes, Route,  } from "react-router-dom";
import Header from "./components/Header";
import NotFound from "./pages/NotFound";
import Students from "./pages/Students"
import Form from "./pages/Form";

const App = () => {
   
  return (
     <>
     <Header />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/contact us" element={<ContactUs />} />
      {/* dynamic routes  */}
      {/* meesha name ku qorantahay wax walbo ayaa lagu qori karaa marka 
      // la joogo browserka  */}
       {/* Students waa file jsx wax ku qoranyhiin  */}
      <Route path="/services/:serviceName" element={<Students />}/>
      {/* not found pages  */}
      <Route path="*" element={<NotFound />} />
      <Route path="/form" element={<Form />} />
    </Routes>
    
     </>
  );
};

export default App;
