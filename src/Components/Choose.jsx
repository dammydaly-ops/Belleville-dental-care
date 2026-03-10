import React from 'react'
import image from '../assets/nice.png'
import drill from '../assets/tooth-drill.png'
import light from '../assets/dental-light.png'
import { Link } from 'react-router'

const Choose = () => {
  return (
    <div>
        <div className='flex md:flex-row flex-col gap-8 mt-15 bg-[#0d1f21] pt-20  '>
        <div className='md:mx-2 lg:max-w-2xl  md:max-w-4xl max-w-sm mt-10 lg:mt-0    lg:ml-24' data-aos="fade-right">
            <img src={image} alt="Choose Us" className="lg:w-full lg:h-auto rounded-lg border-5 border-[#162f32] md:h-150  md:w-300  " />
            </div>
           <div className='mx-5 lg:max-w-lg  md:max-w-4xl max-w-sm mt-5 '> 
            <p className='text-md text-[#2ca296]'>Why choose us</p>
             <h1 className='text-white text-5xl font-medium mt-5 '>Compassionate Dental Care You Can Trust</h1>
             <h3 className='text-[#61a7aa] lg:text-lg md:text-xl mt-5 leading-relaxed'>At Belleville Dental Care, we combine expertise, innovation, and a patient-first approach to ensure every smile gets the care it deserves.</h3>
             <div className=''>
              <div className='flex flex-row'>
                 <p className='bg-[#0d1f21] border-3 rounded-xl border-[#162f32]  max-w-29 p-2 mt-6'> <img src={drill} alt="Tooth Drill" className="w-10 h-8 my-5  " /></p>
               <h1 className='text-white ml-5 mt-6 text-2xl'>Modern Technology <br /> <span className='text-[15px] text-[#61a7aa] '>We use innovative equipment to ensure accurate, efficient, and gentle care.</span></h1>
              </div>
               
             </div>\
              <div className=''>
              <div className='flex flex-row'>
                 <p className='bg-[#0d1f21] border-3 rounded-xl border-[#162f32]  max-w-29 p-2 mt-6'> <img src={light} alt="Dental Light" className="w-10 h-8 my-5  cursor-pointer " /></p>
               <h1 className='text-white ml-5 mt-6 text-2xl'>Comfortable Visits<br /> <span className='text-[15px] text-[#61a7aa] '>Our friendly environment makes every appointment stress-free and relaxing.</span></h1>
              </div>
               
             </div>
         <Link to="/MeetOurTeam">
                 <button className="bg-[#4fe5b5] text-black px-6 py-3 rounded-md hover:bg-white hover:text-[#071617] mt-10 transition  lg:text-lg duration-500  md:text-2xl text-xl mb-5 ease-in-out ">
      Meet Our Team
    </button>
         </Link>
           </div>
        </div>
    </div>
  )
}

export default Choose