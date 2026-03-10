import React from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import Home from './pages/Home';
import {  Route, Routes } from 'react-router';
import AboutUs from './pages/AboutUs';
import PatientEducation from './pages/PatientEducation';
import Product from './pages/Product';
import ContactSection from './pages/ContactSection';
import Gallery from './pages/Gallery';
import MeetOurTeam from './pages/MeetOurTeam';
import ResearchPage from './pages/ResarchPage';
import ProfessionalEducation from './pages/ProfessionalEducation';
import BottomTicker from './Components/BottomTicker';

const App = () => {
   const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();   // stop page refresh
    setShowSuccess(true); // 👈 THIS makes the message show
      e.target.reset(); // clears the form

  setTimeout(() => {
    setShowSuccess(false);
  }, 3000);
  };


    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation happens only once
    });
  }, []);
  return (
    <div className="bg-[#071617] h-full w-full ">
        <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<AboutUs/>}/>
        <Route path='/PatientEducation' element={<PatientEducation/>}/>
        <Route path='/Products' element={<Product/>}/>
           <Route path='/Gallery' element={<Gallery/>}/>
           <Route path='/MeetOurTeam' element={<MeetOurTeam/>}/>
           <Route path='/Research' element={<ResearchPage/>}/>
           <Route path='/ProfessionalEducation' element={<ProfessionalEducation/>}/>

        <Route path='/Contact' element={<ContactSection   
          showSuccess={showSuccess}
      handleSubmit={handleSubmit}
      setShowSuccess={setShowSuccess}/>}/>
      
      </Routes>
    <div className='mb-10'>
      <BottomTicker/>
    </div>
   

    </div>
  )
}

export default App