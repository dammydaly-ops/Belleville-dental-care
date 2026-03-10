import React from 'react'
import teeth from '../assets/tooth.png'
import { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaUser } from "react-icons/fa";
import { Link } from 'react-router';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [visits, setVisits] = useState(0);

  useEffect(() => {
  if (sessionStorage.getItem("counted")) return;

  let count = localStorage.getItem("site_visits");

  if (count === null) {
    count = 1;
  } else {
    count = parseInt(count) + 1;
  }

  localStorage.setItem("site_visits", count);
  setVisits(count);

  sessionStorage.setItem("counted", "true");
}, []);

  return (
    <>
      <nav className="bg-[#071617] text-[#2ca296] py-4 px-6 w-full border-[#2ca296] border-b-5 sticky top-0 z-50">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link to="/">
            <h1 className="text-lg md:text-xl font-bold flex items-center">
              <img src={teeth} alt="logo" className="w-10 h-6 mr-2" />
              BelleVille Dental
            </h1>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex space-x-6">
            <Link to="/about"><li className="hover:text-white cursor-pointer">About Us</li></Link>
            <Link to="/PatientEducation"><li className="hover:text-white cursor-pointer">Patient Education</li></Link>
            <Link to="/ProfessionalEducation"><li className="hover:text-white cursor-pointer">Professional Education</li></Link>
            <Link to="/Products"><li className="hover:text-white cursor-pointer">Products</li></Link>
            <Link to="/Gallery"><li className="hover:text-white cursor-pointer">Gallery</li></Link>
            <Link to="/Research"><li className="hover:text-white cursor-pointer">Research</li></Link>
            <Link to="/Contact"><li className="hover:text-white cursor-pointer">Contact Us</li></Link>
          </ul>

          {/* Right Section */}
          <div className="flex items-center gap-6">

            {/* Visitor Counter */}
            <div className="flex items-center gap-2 cursor-pointer text-[#2ca296]">
              <FaUser />
              <span>{visits}</span>
            </div>

            {/* Desktop Button */}
            <Link to="/Contact">
              <button className="hidden lg:block bg-white text-black px-6 py-3 rounded-md hover:bg-[#2ca296] transition duration-500 ease-in-out cursor-pointer">
                Book Appointment
              </button>
            </Link>

            {/* Mobile Icon */}
            <div className="lg:hidden text-[#2ca296] text-2xl cursor-pointer">
              {isOpen ? (
                <FaTimes onClick={() => setIsOpen(false)} />
              ) : (
                <FaBars onClick={() => setIsOpen(true)} />
              )}
            </div>

          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-4 flex flex-col space-y-4">
            <Link to="/about">About</Link>
            <Link to="/PatientEducation">Patient Education</Link>
            <Link to="/ProfessionalEducation">Professional Education</Link>
            <Link to="/Products">Products</Link>
            <Link to="/Gallery">Gallery</Link>
            <Link to="/Research">Research</Link>
            <Link to="/Contact">Contact Us</Link>

            <button className="bg-white text-black px-4 py-2 rounded-md hover:bg-[#2ca296] transition">
              Book Appointment
            </button>
          </div>
        )}
      </nav>
    </>
  )
}

export default Nav