import React from 'react'
import reception2 from '../assets/reception2.png'
import waiting from '../assets/waiting.png'
import lounge from '../assets/DentalLounge.png'
import consultation from '../assets/Consultation.png'
import dentistoffice from '../assets/dentistoffice.png'
import DentalLounge from '../assets/DentalLounge.png'
import Nav from '../Components/Nav'
import Footer from '../Components/Footer'
import technologyRoom from '../assets/technologyRoom.png'
import teamWork from '../assets/teamWork.png'
import frontView from '../assets/frontView.png'
const Gallery = () => {
  const images = [
    { src: reception2, title: "Reception Area" },
    { src: waiting, title: "Waiting Area" },
    { src: lounge, title: "Lounge Area" },
    { src: consultation, title: "Consultation Room" },
    { src: dentistoffice, title: "Dentist Office" },
    { src: DentalLounge, title: "Dental Lounge" },
    { src: technologyRoom, title: "Technology Room" },
    { src: teamWork, title: "Team Work Area" },
    { src: frontView, title: "Front View" }
  ]

  return (
    <div>
      <Nav />
      <div className='bg-[#071617] w-full h-full py-20'>
      
      <h1 className='text-[#2ca296] text-3xl font-bold pt-4 text-center'>
        Our Gallery
      </h1>

      <p className="text-white max-w-3xl mx-auto text-center text-lg leading-relaxed mt-5">
        A glimpse into the calm, modern environment of Belleville Dental Care.
        Designed for comfort, precision, and exceptional patient experience.
      </p>

      <div className='grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-10 m-10' data-Aos="fade-up">
        {images.map((image, index) => (
          <div key={index} className="relative group overflow-hidden rounded-lg shadow-md">
            
            {/* Image */}
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-64 object-cover transition duration-500 group-hover:blur-sm group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
              <h2 className="text-white text-xl font-semibold tracking-wide">
                {image.title}
              </h2>
            </div>

          </div>
        ))}
      </div>
    </div>
    <Footer />
</div>
  )
}

export default Gallery