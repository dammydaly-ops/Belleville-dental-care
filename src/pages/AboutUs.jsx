import React from 'react'
import banner from '../assets/image2.png'
import Nav from '../Components/Nav'
import About from '../Components/About'
import image from '../assets/hero1.png'
import image3 from '../assets/image3.png'
import Footer from '../Components/Footer'

const AboutUs = () => {
  return (
    <div>
             <Nav/>
              <div className='relative w-full h-140 mb-10'>
        <div style={{ backgroundImage: `url(${banner})` }} className='absolute inset-0 bg-cover bg-center'></div>
        {/* Overlay */}
         <div className='absolute inset-0 bg-linear-to-r from-black via-transparent bg-black/70'> </div>
         <div className="absolute inset-0 flex items-center justify-center ">
            <h1 className="text-4xl text-white font-bold">About Us</h1>
          </div>
    </div>
    <About/>

     <div>
            <div className='flex lg:flex-row flex-col gap-8 mt-15 bg-[#071617] pt-20  '>
            <div className='md:mx-2 lg:max-w-2xl  md:max-w-4xl max-w-sm mt-10 lg:mt-0    lg:ml-24' data-aos="fade-right">
                <img src={image} alt="Choose Us" className="lg:max-w-lg lg:max-h-130 rounded-lg border-5 border-[#162f32] md:max-h-130 md:w-full" />
                </div>
               <div className='mx-5 lg:max-w-lg  md:max-w-4xl max-w-sm mt-2 ' data-aos="fade-left"   data-aos-delay="300"> 
                <p className='text-md text-[#2ca296]'>Our Story</p>
                 <h1 className='text-white text-5xl font-medium mt-5 '>Building Smiles With Care And Trust</h1>
                    <h3 className='text-[#61a7aa] lg:text-[15px] md:text-xl mt-5 leading-relaxed'>Oracare began with a simple vision: to provide quality dental care that every family can rely on. Over the years, we’ve grown into a trusted clinic, serving patients with compassion, innovation, and excellence.</h3>
                    <h3 className='text-[#61a7aa] lg:text-[15px] md:text-xl mt-5 leading-relaxed'>At Belleville Dental Care, we don’t just fix teeth — we build confidence. We take time to listen, explain every procedure clearly, and create treatment plans tailored to each patient’s needs. Whether it’s a child’s first visit or a complete smile makeover, our goal is always the same: comfort, clarity, and outstanding results.</h3>
                 <h3 className='text-[#61a7aa] lg:text-[15px] md:text-xl mt-5 leading-relaxed'>Today, Belleville Dental Care proudly serves families, professionals, and seniors throughout the community — and we are honored to be part of so many beautiful smiles.
                    Because here, your smile isn’t just our job. It’s our passion.</h3>
           

                 
                  
                
               </div>
            </div>
        </div>

        <div className='flex md:flex-row  mt-20 flex-col gap-8 bg-[#0d1f21] py-20 '>
            <div >
                <img src={image3} alt="" className='md:max-w-80 md:h-full ml-20 border-5 border-[#162f32] rounded-xl' />
            </div>
            <div className='mx-5 lg:max-w-5xl  md:max-w-4xl max-w-sm mt-2 ' data-aos="fade-left"   data-aos-delay="300">
                <h6 className='text-md text-[#2ca296]'>Trusted Numbers</h6>
                <h1 className='text-white text-5xl font-medium mt-10 lg:max-w-2xl'>Experience You Can Trust. Results You Can See.</h1>
                <p className='mt-3 text-[#2ca296]'>At Belleville Dental Care, our numbers represent more than statistics — they reflect years of dedication, precision, and compassionate care delivered to every patient we serve.</p>
                <div className='flex md:flex-row flex-col gap-8 mt-10'>
                    <div className='bg-[#071617] w-fit px-5 py-3 rounded-lg hover:scale-105 transition duration-300'>
                        <h1 className='text-4xl text-white font-bold'>10K+</h1>
                        <p className='text-[#2ca296] text-sm'>✨ Confident Smiles Created</p>
                    </div>
                    <div className='bg-[#071617] w-fit px-5 py-3 rounded-lg hover:scale-105 transition duration-300'>
                        <h1 className='text-4xl text-white font-bold'>15+</h1>
                        <p className='text-[#2ca296] text-sm'>🏆 Years of Trusted Care</p>
                    </div>
                    <div className='bg-[#071617] w-fit px-5 py-3 rounded-lg hover:scale-105 transition duration-300'>
                        <h1 className='text-4xl text-white font-bold'>20+</h1>
                        <p className='text-[#2ca296] text-sm'>👩‍⚕️ Dental Experts</p>
                    </div>
                    <div className='bg-[#071617] w-fit px-5 py-3 rounded-lg hover:scale-105 transition duration-300'>
                        <h1 className='text-4xl text-white font-bold'>98%</h1>
                        <p className='text-[#2ca296] text-sm'>💎 Patient Satisfaction Rate</p>
                    </div>
                </div>
             </div>
        </div>  
        <div>
            <Footer/>
        </div>
            </div>
       
  )
}

export default AboutUs