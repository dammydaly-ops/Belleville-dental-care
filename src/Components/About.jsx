import React from 'react'
import image1 from '../assets/dentistsmiling.png'
import image2 from '../assets/tablet.png'
import { useState, useEffect } from 'react';
import { Link } from 'react-router';

const About = () => {
      const [count, setCount] = useState(0);

  // Counter animation
  useEffect(() => {
    let start = 0;
    const end = 10;
    const duration = 1500;
    const incrementTime = duration / end;

    const timer = setInterval(() => {
      start++;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, []);

  return (
   <div className='flex lg:flex-row flex-col mt-25'>
    <div className="flex flex-col gap-6  md:mx-25  ">

     <div>  
        {/* Top Image */}
  <img
    src={image1}
    alt="Dentist with patient"
    className="lg:max-w-xl max-w-sm rounded-xl border-5 border-[#162f32] object-cover lg:ml-0 md:max-w-3xl md:ml-6" data-aos="fade-right"  data-aos-delay="400"
  /></div>

     <div className="flex flex-col md:flex-row gap-5 "data-aos="fade-up">
        <div className='bg-[#0d1f21] h-70 lg:max-w-50 max-w-sm border-5 rounded-xl border-[#162f32] pl-5 pt-5 md:max-w-50 md:ml-5 lg:ml-0 '>
             <h2 className="text-7xl font-light text-white">
            {count}+
          </h2>

          <h3 className="text-white text-xl mt-15">
            Years Experience
          </h3>

          <p className="text-gray-300 text-lg mt-2">
            Providing trusted dental care since day one.
          </p>
        </div>
  {/* Bottom Image */}

 <p className='md:absolute md:bottom-1 md:left-55 '> <img
    src={image2}
    alt="Dentist treating patient"
    className="md:h-110 h-70 lg:max-w-70 rounded-xl border-5 border-[#162f32] object-cover lg:ml-0 md:max-w-70 md:ml-5" data-aos="fade-left"  data-aos-delay="400"
  /></p>
     </div>

</div>
<div className='md:mx-5 lg:max-w-2xl  md:max-w-4xl max-w-sm mt-10 lg:mt-0    m-5' data-aos="fade-up">
    <p className='text-[#2ca296] md:text-xl lg:text-sm'>About Belleville Dental Care</p>
    <h1 className='text-white text-5xl font-medium mt-5 '>Trusted Dental Care  For Families</h1>
    <h3 className='text-[#61a7aa] lg:text-lg md:text-2xl mt-5 leading-relaxed'>At Belleville Dental Care, we believe that every smile tells a story. Our mission is to provide high-quality dental care that not only improves oral health but also builds confidence in every patient.</h3>
    <h3 className='text-[#61a7aa] lg:text-lg md:text-2xl mt-5 leading-relaxed'>With years of experience and a compassionate approach, our team combines advanced technology with gentle care, making every visit a comfortable and stress-free experience.</h3>
    <h3 className='text-[#61a7aa] lg:text-lg md:text-2xl mt-5 leading-relaxed'>From routine check-ups to cosmetic dentistry, we are dedicated to helping you achieve a healthy, beautiful smile that lasts a lifetime. </h3>
    <ul className="list-disc  pl-6 text-xl text-white mt-8">
  <li>Experienced and certified dentists</li>
  <li>Modern dental equipment and technology</li>
  <li>Personalized treatment for every patient</li>
  <li>Commitment to long-term oral health</li>
</ul>
<Link to="/MeetOurTeam">
   <button className="bg-[#4fe5b5] text-black px-6 py-3 rounded-md hover:bg-white hover:text-[#071617] mt-5 transition  lg:text-lg duration-300  md:text-2xl text-xl cursor-pointer">
      Meet Our Team
    </button>
</Link>
</div>
   </div>
  )
}

export default About