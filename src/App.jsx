import React from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from 'react-router';

import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import PatientEducation from './pages/PatientEducation';
import Product from './pages/Product';
import ContactSection from './pages/ContactSection';
import Gallery from './pages/Gallery';
import MeetOurTeam from './pages/MeetOurTeam';
import ResearchPage from './pages/ResarchPage';
import ProfessionalEducation from './pages/ProfessionalEducation';
import BottomTicker from './Components/BottomTicker';


function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [pathname])

  return null
}

const App = () => {

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    e.target.reset();

    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="bg-[#071617] h-full w-full">

      <ScrollToTop />

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<AboutUs/>}/>
        <Route path='/PatientEducation' element={<PatientEducation/>}/>
        <Route path='/Products' element={<Product/>}/>
        <Route path='/Gallery' element={<Gallery/>}/>
        <Route path='/MeetOurTeam' element={<MeetOurTeam/>}/>
        <Route path='/Research' element={<ResearchPage/>}/>
        <Route path='/ProfessionalEducation' element={<ProfessionalEducation/>}/>

        <Route 
          path='/Contact' 
          element={
            <ContactSection
              showSuccess={showSuccess}
              handleSubmit={handleSubmit}
              setShowSuccess={setShowSuccess}
            />
          } 
        />
      </Routes>

      <div className='mb-10'>
        <BottomTicker/>
      </div>

    </div>
  )
}

export default App