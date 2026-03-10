import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import { clinicalFindings, techResearch, oralHealthStudies, professionalContributions } from "../data/data.js";

const ResearchPage = () => {
  

  return (
    <div >
        <Nav />
        <div className="bg-[#071617] text-white min-h-screen px-6 py-12 space-y-16">
      {/* Section 1: Overview */}
      <section className="max-w-5xl mx-auto text-center space-y-4">
        <h1 className="text-4xl font-bold">Our Research & Clinical Insights</h1>
        <p className="text-gray-300 text-lg">
          We are committed to <strong>evidence-based dentistry</strong>, advanced
          protocols, and scientific innovation to deliver exceptional patient outcomes.
        </p>
      </section>

      {/* Section 2: Clinical Findings */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold border-b border-gray-700 pb-2">
          Clinical Research & Case Studies
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {clinicalFindings.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0b1c1d] p-6 rounded-xl shadow-lg hover:shadow-xl transition"
             data-Aos="fade-right">
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-300 mb-3">{item.description}</p>
              <p className="text-green-400 font-semibold">{item.success}</p>
              <p className="text-gray-400">{item.timeline}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Technology & Innovation */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold border-b border-gray-700 pb-2">
          Technology & Innovation
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {techResearch.map((tech, idx) => (
            <div
              key={idx}
              className="bg-[#0b1c1d] p-6 rounded-xl shadow-lg hover:shadow-xl transition" data-Aos="fade-left"
            >
              <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
              <p className="text-gray-300">{tech.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Oral Health Awareness */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold border-b border-gray-700 pb-2">
          Oral Health Awareness Research
        </h2>
        <div className="space-y-4">
          {oralHealthStudies.map((study, idx) => (
            <div key={idx} className="bg-[#0b1c1d] p-6 rounded-xl shadow-md" data-Aos="fade-up">
              <h3 className="text-xl font-bold mb-1">{study.title}</h3>
              <p className="text-gray-300">{study.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Data Visualization */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold border-b border-gray-700 pb-2">
          Treatment & Patient Data
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#0b1c1d] p-6 rounded-xl shadow-lg" data-Aos="fade-right">
            <h3 className="text-xl font-bold mb-2">Treatment Success Rates</h3>
            <div className="bg-gray-800 h-40 flex items-center justify-center text-gray-400">
              [Graph Placeholder]
            </div>
          </div>
          <div className="bg-[#0b1c1d] p-6 rounded-xl shadow-lg" data-Aos="fade-left">
            <h3 className="text-xl font-bold mb-2">Patient Satisfaction</h3>
            <div className="bg-gray-800 h-40 flex items-center justify-center text-gray-400">
              [Chart Placeholder]
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Professional Contributions */}
      <section className="max-w-5xl mx-auto space-y-4">
        <h2 className="text-3xl font-semibold border-b border-gray-700 pb-2">
          Professional Contributions
        </h2>
        <ul className="space-y-2 list-none">
          {professionalContributions.map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-gray-300">
              <FaCheckCircle className="text-green-400" />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
    <Footer />
    </div>
  );
};

export default ResearchPage;