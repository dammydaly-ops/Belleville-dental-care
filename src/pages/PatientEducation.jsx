import React from "react";
import { 
  FaTooth, 
  FaHeartbeat, 
  FaCalendarCheck, 
  FaPlay,
  FaChevronRight,
  FaPhone,
  FaClock,
  FaShieldAlt
} from "react-icons/fa";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import { Link } from "react-router";

const PatientEducation = () => {
  return (
    
            
    
    <div>
        <Nav/>
        <div className="bg-[#0a1f1f] text-white py-24 px-6" >
        
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a3a3a]/50 border border-[#2a5a5a] mb-6">
            <FaShieldAlt className="text-[#4fd1c5] text-sm" />
            <span className="text-[#4fd1c5] text-sm font-medium tracking-wide uppercase">Evidence-Based Care</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 tracking-tight">
            Patient Education
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Simple, proven guidance to help you maintain a healthy, confident smile every day.
          </p>
        </div>

        {/* 3 Education Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24" data-Aos="fade-up">

          {/* Card 1 */}
          <div className="group bg-linear-to-b from-[#0f2a2a] to-[#0a1f1f] p-8 rounded-2xl border border-[#1a3a3a] hover:border-[#4fd1c5]/50 transition-all duration-500 shadow-2xl shadow-black/50 hover:shadow-[#4fd1c5]/10 hover:-translate-y-2">
            <div className="w-14 h-14 rounded-xl bg-[#1a3a3a] flex items-center justify-center mb-6 group-hover:bg-[#4fd1c5]/10 transition-colors duration-500">
              <FaTooth className="text-[#4fd1c5] text-2xl group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-[#4fd1c5] transition-colors duration-500">
              Daily Oral Care
            </h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Brush twice daily using fluoride toothpaste, floss once a day, 
              and replace your toothbrush every 3–4 months to prevent decay and gum disease.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[#4fd1c5] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span>Learn more</span>
              <FaChevronRight className="text-xs" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="group bg-linear-to-b from-[#0f2a2a] to-[#0a1f1f] p-8 rounded-2xl border border-[#1a3a3a] hover:border-[#4fd1c5]/50 transition-all duration-500 shadow-2xl shadow-black/50 hover:shadow-[#4fd1c5]/10 hover:-translate-y-2">
            <div className="w-14 h-14 rounded-xl bg-[#1a3a3a] flex items-center justify-center mb-6 group-hover:bg-[#4fd1c5]/10 transition-colors duration-500">
              <FaHeartbeat className="text-[#4fd1c5] text-2xl group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-[#4fd1c5] transition-colors duration-500">
              Gum Health Matters
            </h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Bleeding gums, persistent bad breath, or swelling may be early signs 
              of gum disease. Early treatment helps prevent long-term complications.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[#4fd1c5] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span>Learn more</span>
              <FaChevronRight className="text-xs" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-linear-to-b from-[#0f2a2a] to-[#0a1f1f] p-8 rounded-2xl border border-[#1a3a3a] hover:border-[#4fd1c5]/50 transition-all duration-500 shadow-2xl shadow-black/50 hover:shadow-[#4fd1c5]/10 hover:-translate-y-2" >
            <div className="w-14 h-14 rounded-xl bg-[#1a3a3a] flex items-center justify-center mb-6 group-hover:bg-[#4fd1c5]/10 transition-colors duration-500">
              <FaCalendarCheck className="text-[#4fd1c5] text-2xl group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-[#4fd1c5] transition-colors duration-500">
              Regular Checkups
            </h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Visiting Belleville Dental Care every 6 months allows us to detect 
              problems early and keep your smile healthy and strong.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[#4fd1c5] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span>Learn more</span>
              <FaChevronRight className="text-xs" />
            </div>
          </div>

        </div>

        {/* Video Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

          {/* Left Video */}
          <div className="relative rounded-2xl overflow-hidden border border-[#1a3a3a] shadow-2xl shadow-black/50 group" data-Aos="fade-right">
            {/* <div className="absolute inset-0 bg-linear-to-t from-[#0a1f1f]/80 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div> */}
            <iframe
              className="w-full h-[300px] md:h-[400px]"
              src="https://www.youtube.com/embed/7_GjyhgUSaw"
              title="Patient Education Video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
            {/* <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <FaPlay className="text-[#4fd1c5]" />
              <span>Watch our introduction</span>
            </div> */}
          </div>

          {/* Right Content */}
          <div className="lg:pl-8" data-Aos="fade-left">
            <div className="flex items-center gap-2 mb-6">
              <FaClock className="text-[#4fd1c5]" />
              <span className="text-[#4fd1c5] text-sm font-medium">3 min watch</span>
            </div>
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Hear From Our <br />
              <span className="text-[#4fd1c5]">Dental Team</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              At Belleville Dental Care, we believe patient education is the 
              foundation of a healthy smile. Our team explains simple daily 
              habits and professional care tips that keep your teeth and gums strong.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8" data-Aos="fade-up">
              Watch to learn how small daily routines can make a big difference 
              in your long-term oral health.
            </p>
            <div className="flex flex-wrap gap-4" data-Aos="fade-up ">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1a3a3a]/30 border border-[#2a5a5a]">
                <div className="w-2 h-2 rounded-full bg-[#4fd1c5]"></div>
                <span className="text-sm text-gray-300">Daily Tips</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1a3a3a]/30 border border-[#2a5a5a]">
                <div className="w-2 h-2 rounded-full bg-[#4fd1c5]"></div>
                <span className="text-sm text-gray-300">Expert Advice</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1a3a3a]/30 border border-[#2a5a5a]">
                <div className="w-2 h-2 rounded-full bg-[#4fd1c5]"></div>
                <span className="text-sm text-gray-300">Q&A</span>
              </div>
            </div>
          </div>

        </div>

        {/* CTA Section */}
        <div className="relative rounded-3xl bg-linear-to-r from-[#1a3a3a] to-[#0f2a2a] p-12 border border-[#2a5a5a] shadow-2xl shadow-black/50 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#4fd1c5]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Ready to Prioritize Your Oral Health?</h3>
            <p className="text-gray-400 mb-8 text-lg">
              Have questions about your oral health? Our Belleville team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link to="/Contact">
                <button className="group bg-[#4fd1c5] hover:bg-[#3dbfb5] text-[#0a1f1f] px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-[#4fd1c5]/20 hover:shadow-[#4fd1c5]/40 flex items-center justify-center gap-2">
                <FaCalendarCheck />
                Book Appointment
                <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
             </Link>
              <Link to="/Contact"><button className="group bg-transparent border-2 border-[#4fd1c5]/30 hover:border-[#4fd1c5] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:bg-[#4fd1c5]/10 flex items-center justify-center gap-2">
                <FaPhone className="text-[#4fd1c5]" />
                <span className="text-gray-300 group-hover:text-white">(613) 555-0123</span>
              </button>
              </Link>
              
            </div>
          </div>
        </div>

      </div>
      
    </div>
    <Footer/>
    </div>
  );
};

export default PatientEducation;