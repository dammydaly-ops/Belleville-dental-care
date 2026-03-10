import React, { useEffect, useState } from "react";
import { teamData } from "../data/data";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import { Link } from "react-router";
import { 
  FaCalendarCheck, 
  FaChevronRight,
  FaPhone,} from "react-icons/fa";

const MeetOurTeam = () => {
  const [counts, setCounts] = useState(teamData.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((count, index) =>
          count < teamData[index].experience
            ? count + 1
            : count
        )
      );
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#071617] ">
        
        <Nav/>
        <h1 className="text-[#2ca296] text-3xl font-bold text-center mt-8">Meet Our Team</h1>
        <p className="text-gray-400 text-md max-w-2xl mx-auto leading-relaxed text-center mt-4">
            Welcome to the team behind your confident, healthy smile — a group of highly trained dental professionals committed to excellence in patient care.
          </p>
       
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mx-10 my-10" data-Aos="fade-up">
        {teamData.map((member, index) => (
          <div key={member.id} >
            <div className="relative">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-95 object-cover rounded-lg border-4 border-[#17413c]"
              />

              <div className="bg-[#071617] rounded-lg p-6 text-center w-80 text-white absolute top-[85%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition duration-300 shadow-xl">
                <h2 className="text-2xl font-bold mb-2 text-[#2ca296]">
                  {member.name}
                </h2>

                <p className="text-sm">{member.role}</p>

                <p className="text-lg font-semibold mt-2">
                  {counts[index]}+ Years Experience
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
        {/* CTA Section */}
              <div className="relative rounded-3xl bg-linear-to-r from-[#1a3a3a] to-[#0f2a2a] p-12 border border-[#2a5a5a] shadow-2xl shadow-black/50 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#4fd1c5]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10 text-center max-w-2xl mx-auto">
                  <h3 className="text-3xl font-bold mb-4 text-white">Ready to Prioritize Your Oral Health?</h3>
                  <p className="text-gray-400 mb-8 text-lg">
                    Have questions about your oral health? Our Belleville team is here to help.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                   <Link to= "/Contact">
                       <button className="group bg-[#4fd1c5] hover:bg-[#3dbfb5] text-[#0a1f1f] px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-[#4fd1c5]/20 hover:shadow-[#4fd1c5]/40 flex items-center justify-center gap-2 cursor-pointer">
                      <FaCalendarCheck />
                      Book Appointment
                      <FaChevronRight className="group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                     
                   </Link>
                   <Link to="/Contact">
                      <button className="group bg-transparent border-2 border-[#4fd1c5]/30 hover:border-[#4fd1c5] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:bg-[#4fd1c5]/10 flex items-center justify-center gap-2 cursor-pointer">
                      <FaPhone className="text-[#4fd1c5]" />
                      <span className="text-gray-300 group-hover:text-white">(613) 555-0123</span>
                    </button>
                   </Link>
                   
                  </div>
                </div>
              </div>
      <Footer/>
    </div>
  );
};

export default MeetOurTeam;