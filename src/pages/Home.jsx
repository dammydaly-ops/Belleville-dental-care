import React from 'react'
import Hero from '../Components/Hero'
import About from '../Components/About' 
import Choose from '../Components/Choose'
import Hero2 from '../Components/Hero2'
import PatientsSay from '../Components/PatientsSay'
import Footer from '../Components/Footer'
import Nav from '../Components/Nav'
import RatingSection from '../Components/RatingSection'
const Home = () => {
  return (
    <div>
   <Nav/>
   <Hero/>
   <About/>
   <Choose/>
   <Hero2/>
   <PatientsSay/>
   <RatingSection/>
   <Footer/>
    </div>
  )
}

export default Home