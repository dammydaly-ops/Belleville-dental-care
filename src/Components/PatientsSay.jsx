import React from 'react'
import { testimonials } from '../data/data.js'

const PatientsSay = () => {
  return (
    <div className='lg:mx-30'>
        <div className='flex lg:flex-row md:flex-col flex-col gap-12'>
            <div>
                <p className='text-[#2ca296] lg:text-[16px]  md:text-2xl mt-30'>Patient Stories</p>
                <h1 className='text-5xl font-semibold text-white'>Real Experiences From Happy Smiles</h1>
            </div>
            <div>
                <p className='lg:mt-60 lg:ml-10 text-[#2ca296] lg:text-[17px] md:text-2xl '>Hear from our patients who have experienced compassionate care and excellent results at Belleville Dental Care. Their smiles say it all.</p>
            </div>
        </div>
       <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 mt-14">
      {testimonials.map((item, index) => (
        <div
          key={index}
          className="bg-[#0d1f21] border-3 border-[#1f3a36] p-8 rounded-2xl hover:scale-105 transition duration-300" data-aos="fade-up"   data-aos-delay="300"
        >
          {/* Rating Badge */}
          <div className="flex items-center gap-2 bg-[#1c2e2a] w-fit px-3 py-1 rounded-full text-sm text-[#2ca296] mb-5">
            ⭐ <span>4.8</span>
          </div>

          {/* Title */}
          <h3 className="text-white text-xl font-semibold mb-3">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-[#9fd6cf] lg:text-[15px] md:text-xl  leading-relaxed">
            {item.text}
          </p>

          {/* Footer */}
          <div className="flex justify-between items-center mt-6">
            <span className="text-white font-semibold">
              {item.name}
            </span>
            <span className="text-[#2ca296] text-sm">
              {item.role}
            </span>
          </div>
        </div>
      ))}
    </div>
    </div>
  )
}

export default PatientsSay