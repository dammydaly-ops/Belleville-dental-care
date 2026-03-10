import React from 'react'
import banner from '../assets/hero2.png'
import { Link } from 'react-router';

const Hero2 = () => {
  return (
    <div>
         <div className='relative w-full lg:h-screen mb-10 mt-40 md:h-140 h-screen '>
         <div style={{ backgroundImage: `url(${banner})` }} className='absolute inset-0 bg-cover bg-center'></div>
        {/* Overlay */}
         <div className=' via-transparent absolute inset-0 bg-linear-to-r from-[#16221f]  bg-[#16221f]/90'> </div>

         <div className='absolute top-0 left-0 w-full z-20 text-center'>
           <p className='text-[#2ca296] text-[16px] mt-30'>Ready to smile?</p>
           <h1 className='text-6xl font-semibold text-center text-white mt-10'>Book Your Appointment <br /> With Ease</h1>
           <p className='text-[#2ca296] lg:text-[17px] mt-10 text-xl '>Take the first step toward a healthier, brighter smile.  Our team is  here  to provide <br /> you with personalized and comfortable dental care.</p>
        <div className='flex flex-row justify-center gap-6 mt-10'> 
            
        <Link to="/Contact">
           <button className=" bg-white text-black px-6 py-3 rounded-md hover:bg-[#2ca296] transition duration-500 ease-in-out cursor-pointer">
          Contact Us
        </button>
        </Link>
        </div>
         </div>

         </div>
    </div>
  )
}

export default Hero2