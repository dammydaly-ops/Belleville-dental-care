import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import { educationHighlights, coreSkills } from "../data/data.js";

const ProfessionalEducation = () => {

  return (
  <div>
    <Nav />
      <div className="bg-[#071617] text-white min-h-screen px-6 py-12 space-y-16">
      {/* Header */}
      <section className="max-w-5xl mx-auto text-center space-y-4">
        <h1 className="text-4xl font-bold">Professional Education & Expertise</h1>
        <p className="text-gray-300 text-lg">
          Our commitment to continuous learning ensures every patient receives care backed by the latest research and advanced clinical protocols.
        </p>
      </section>

      {/* Education Highlights */}
      <section className="max-w-5xl mx-auto space-y-8">
        {educationHighlights.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#0b1c1d] p-8 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-semibold mb-3">{item.title}</h2>
            <p className="text-gray-300">{item.description}</p>
          </div>
        ))}
      </section>

      {/* Core Skills / Expertise */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold border-b border-gray-700 pb-2">
          Core Expertise
        </h2>
        <ul className="grid md:grid-cols-2 gap-4 list-none">
          {coreSkills.map((skill, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 text-gray-300 bg-[#0b1c1d] p-4 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <FaCheckCircle className="text-green-400" />
              {skill}
            </li>
          ))}
        </ul>
      </section>

      {/* Testimonials / Mentorship Section */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold border-b border-gray-700 pb-2">
          Training & Mentorship
        </h2>
        <p className="text-gray-300">
          Experienced team members mentor junior dentists, interns, and dental students. Our mentorship program focuses on practical clinical skills, patient safety, and professional ethics.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#0b1c1d] p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-bold mb-2">Clinical Workshops</h3>
            <p className="text-gray-300">
              Hands-on sessions covering implant placements, restorative procedures, and digital workflows.
            </p>
          </div>
          <div className="bg-[#0b1c1d] p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-bold mb-2">Case Review Sessions</h3>
            <p className="text-gray-300">
              Team discussions and peer reviews to evaluate complex cases, ensuring high-quality outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Closing / Call to Trust */}
      <section className="max-w-5xl mx-auto text-center space-y-4">
        <p className="text-gray-300 text-lg">
          By prioritizing professional education and evidence-based practice, we ensure every patient receives exceptional dental care delivered by highly trained experts.
        </p>
      </section>
    </div>
    <Footer />
  </div>
  );
};

export default ProfessionalEducation;