import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#010c0d] text-[#9fd6cf] pt-16 pb-8 px-6 lg:px-20 mt-15">
      
      {/* Top Section */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

        {/* Logo & Business Hours */}
        <div>
          <h2 className="text-white text-3xl font-bold mb-6">
            Belleville Dental Care
          </h2>

          <h3 className="text-white text-lg font-semibold mb-4">
            Business Hours
          </h3>

          <ul className="space-y-2 text-sm">
            <li>• Mon – Thu: 08:00 AM – 06:00 PM</li>
            <li>• Friday: 08:00 AM – 05:00 PM</li>
            <li>• Saturday: 09:00 AM – 02:00 PM</li>
            <li>• Sunday: Closed</li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-6">About</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Our Story</li>
            <li className="hover:text-white cursor-pointer">Our Team</li>
            <li className="hover:text-white cursor-pointer">Clinic Tour</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Testimonials</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-6">Services</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">General Dentistry</li>
            <li className="hover:text-white cursor-pointer">Cosmetic Dentistry</li>
            <li className="hover:text-white cursor-pointer">Orthodontics</li>
            <li className="hover:text-white cursor-pointer">Dental Implants</li>
            <li className="hover:text-white cursor-pointer">Pediatric Care</li>
          </ul>
        </div>

        {/* Patients & Social */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-6">Patients</h3>
          <ul className="space-y-3 text-sm mb-8">
            <li className="hover:text-white cursor-pointer">Book Appointment</li>
            <li className="hover:text-white cursor-pointer">Patient Forms</li>
            <li className="hover:text-white cursor-pointer">Insurance Info</li>
            <li className="hover:text-white cursor-pointer">FAQs</li>
            <li className="hover:text-white cursor-pointer">Emergency Care</li>
          </ul>

          <h3 className="text-white text-lg font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-4">
            <div className="bg-[#0f2a26] p-3 rounded-full hover:bg-[#2ca296] transition cursor-pointer">
              <FaFacebookF />
            </div>
            <div className="bg-[#0f2a26] p-3 rounded-full hover:bg-[#2ca296] transition cursor-pointer">
              <FaTwitter />
            </div>
            <div className="bg-[#0f2a26] p-3 rounded-full hover:bg-[#2ca296] transition cursor-pointer">
              <FaLinkedinIn />
            </div>
            <div className="bg-[#0f2a26] p-3 rounded-full hover:bg-[#2ca296] transition cursor-pointer">
              <FaInstagram />
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#123c36] mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-[#6bbfb5]">
        <p>
          © 2026 Belleville Dental Care | Designed by Damola
        </p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="hover:text-white cursor-pointer">Terms of Use</span>
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Cookie Policy</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;