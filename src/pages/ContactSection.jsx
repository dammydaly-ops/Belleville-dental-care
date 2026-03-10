import { FaCheckCircle, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa"
import Footer from "../Components/Footer"
import Nav from "../Components/Nav"

function ContactSection({ showSuccess, handleSubmit, setShowSuccess }) {
  return (
   <div>
    <Nav />
     <div id="contact" className="bg-[#071617] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4">

        {/* Section Header */}
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#2ca296]">
            Contact
          </p>
          <h2 className="text-3xl font-bold md:text-4xl text-[#2ca296]">
            Book your appointment today
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* Contact Info Card */}
            <div className="rounded-3xl border border-[#2ca296]/30 bg-[#0d2325] p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-semibold text-[#2ca296]">
                Contact Information
              </h3>

              <div className="space-y-4 text-gray-300">

                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="mt-1 text-[#2ca296]" />
                  <p>
                    <span className="font-semibold text-[#2ca296]">Address:</span>{" "}
                    5 Emmanuel Akinosho Street, Sango Ota, Nigeria
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <FaPhoneAlt className="mt-1 text-[#2ca296]" />
                  <p>
                    <span className="font-semibold text-[#2ca296]">Phone:</span>{" "}
                    <a
                      href="tel:+2349166290901"
                      className="hover:text-[#2ca296] transition"
                    >
                      +234 916 629 0901
                    </a>
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <FaEnvelope className="mt-1 text-[#2ca296]" />
                  <p>
                    <span className="font-semibold text-[#2ca296]">Email:</span>{" "}
                    <a
                      href="mailto:bellevilledental@gmail.com"
                      className="hover:text-[#2ca296] transition"
                    >
                      bellevilledental@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Map */}
              <div className="mt-6 rounded-2xl overflow-hidden border border-[#2ca296]/30">
                <iframe
                  title="Belleville Dental location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126813.25825560663!2d3.1219968545984442!3d6.657540876657012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b9903ef9912d7%3A0x4f1a317e5c3e4b00!2sOta%2C%20Ogun%20State!5e0!3m2!1sen!2sng!4v1771789468208!5m2!1sen!2sng"
                  className="h-48 w-full md:h-56"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Emergency Card */}
            <div className="rounded-3xl bg-[#2ca296] p-6 text-[#071617] shadow-lg">
              <h3 className="mb-2 text-lg font-semibold">
                Need urgent help?
              </h3>
              <p className="mb-4 text-sm">
                Call our emergency line for immediate assistance and guidance.
              </p>
              <a
                href="tel:+2348100666964"
                className="inline-flex items-center gap-2 rounded-xl bg-[#071617] px-4 py-2 text-sm font-semibold text-[#2ca296] transition hover:opacity-90"
              >
                <FaPhoneAlt />
                Call Now
              </a>
            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="rounded-3xl border border-[#2ca296]/30 bg-[#0d2325] p-6 shadow-lg md:p-8">

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-[#2ca296]">
                Appointment Request Form
              </h3>
              <p className="mt-1 text-sm text-gray-300">
                Fill in your details and we will contact you to confirm your appointment.
              </p>
            </div>

            {showSuccess && (
              <div className="mb-5 rounded-xl border border-[#2ca296] bg-[#2ca296]/10 px-4 py-3 text-sm text-[#2ca296]">
                <span className="flex items-center gap-2">
                  <FaCheckCircle />
                  Appointment request submitted successfully.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-[#2ca296]/30 bg-[#071617] px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#2ca296]"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-[#2ca296]/30 bg-[#071617] px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#2ca296]"
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-[#2ca296]/30 bg-[#071617] px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#2ca296]"
                  required
                />
                <input
                  type="date"
                  className="w-full rounded-xl border border-[#2ca296]/30 bg-[#071617] px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#2ca296]"
                  required
                />
              </div>

              <select className="w-full rounded-xl border border-[#2ca296]/30 bg-[#071617] px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#2ca296]">
                <option>Choose Service (Optional)</option>
                <option>General Checkup</option>
                <option>Teeth Cleaning</option>
                <option>Teeth Whitening</option>
                <option>Fillings</option>
                <option>Root Canal</option>
                <option>Orthodontics</option>
                <option > Dental Implants</option>
                <option>Emergency Dental Care</option>
    
              </select>
               
              

              <textarea
                rows="5"
                placeholder="Message"
                className="w-full rounded-xl border border-[#2ca296]/30 bg-[#071617] px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#2ca296]"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#2ca296] px-5 py-3 text-sm font-semibold text-[#071617] transition hover:opacity-90"
              >
                Submit Request
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
    <Footer />
   </div>
  )
}

export default ContactSection