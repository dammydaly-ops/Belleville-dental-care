import React from 'react'
import hero from '../assets/hero.png'

const Hero = () => {
  return (
    <>
  <div className="flex flex-col lg:flex-row items-center justify-between px-6 lg:mx-20 py-16 gap-5 "data-aos="fade-up">

  {/* Text Section */}
  <div className="text-center lg:text-left max-w-xl " data-aos="fade-right"  data-aos-delay="200">
    <p className="text-[#2ca296] mb-2 lg:text-sm sm:text-lg">Bright Smiles Ahead</p>

    <h1 className="text-3xl md:text-5xl  lg:text-5xl font-bold text-white mb-4 leading-tight">
      Expect Dental Care <br className="hidden lg:block" />
      You Deserve
    </h1>

    <p className="text-base md:text-xl lg:text-lg text-[#2ca296] mb-6">
      At Bellevile dental Care, we combine modern technology with compassionate care
      to keep your smile healthy and confident every day.
    </p>

    <button className="bg-[#2ca296] text-white px-6 py-3 rounded-md hover:bg-white hover:text-[#071617] transition lg:text-lg duration-300  md:text-2xl text-xl">
      Book Appointment
    </button>
  </div>

  {/* Image Section */}
  <div className=" relative w-full lg:w-1/2  flex justify-center "  data-aos="fade-left"  data-aos-delay="400">
    <img
      src={hero}
      alt="hero"
      className="w-full max-w-md lg:max-w-lg md:max-w-2xl  md:h-130 rounded-lg border-4 border-[#162f32] object-cover"
    />
     {/* Overlay */}
  <div className="absolute inset-0 bg-black/40 rounded-lg h-30 lg:h-30 lg:w-70 lg:mt-89 border-4 lg:ml-0 md:max-w-2xl sm:ml-14 sm:mt-99 border-gray-400 mt-55   "> 
    <div className="text-3xl lg:text-4xl font-medium text-white  m-2 flex "> 7K+ 
        <p className='lg:text-2xl text-3xl font-semibold pl-2 '>Happy Patients</p>
    </div>
         <p className="text-gray-300 lg:text-sm text-md  lg:ml-20 ml-16 pb-5 md:text-xl">Smiles restored with professional treatments.</p>
    
   
   
  </div>
  </div>

</div>
    </>
  )}

export default Hero