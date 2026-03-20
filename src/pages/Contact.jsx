import React from 'react';
import { motion } from 'framer-motion';
import { FaMapLocationDot, FaPhoneVolume, FaEnvelope } from 'react-icons/fa6';

const Contact = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white pt-[120px]">
      
      {/* Minimal Hero Header */}
      <section className="relative w-full bg-[#001736] py-20 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden text-center">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/20 text-red-500 text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-red-500/30"
          >
            We're Here for You
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter uppercase"
          >
            Get In <span className="text-red-500">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-blue-200 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </motion.p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-24 px-4 md:px-8 bg-gray-50 border-t border-gray-100 relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Side: Contact Info */}
          <div className="w-full lg:w-5/12 space-y-12">
            
            <div>
              <h2 className="text-3xl font-black text-[#001736] uppercase tracking-tight mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-[#001736] group-hover:bg-red-600 group-hover:text-white transition-colors shrink-0">
                    <FaMapLocationDot className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-[#001736] mb-2">Campus Address</h4>
                    <p className="text-gray-600 font-medium leading-relaxed">IHRD College of Applied Science,<br/> P.O. Pettikundu (Cheemeni),<br/> via Cheruvathur, Kasaragod - 671 313</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-[#001736] group-hover:bg-red-600 group-hover:text-white transition-colors shrink-0">
                    <FaPhoneVolume className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-[#001736] mb-2">Phone Lines</h4>
                    <p className="text-gray-600 font-medium leading-relaxed">Office: 0467-2257541</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-[#001736] group-hover:bg-red-600 group-hover:text-white transition-colors shrink-0">
                    <FaEnvelope className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-[#001736] mb-2">Email Directory</h4>
                    <p className="text-gray-600 font-medium leading-relaxed">cascheemeni@ihrd.ac.in</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Contact Form Glassmorphism */}
          <div className="w-full lg:w-7/12 relative">
             <div className="relative z-10 bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-gray-100 overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent scale-x-75 group-hover:scale-x-100 transition-transform duration-700"></div>

                <h2 className="text-2xl md:text-3xl font-black text-[#001736] tracking-tighter uppercase mb-2">Send Message</h2>
                <p className="text-gray-500 text-sm mb-10 font-medium">Use the form below to drop us an email.</p>

                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Your Name</label>
                      <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-medium text-[#001736]" placeholder="Jane Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Email Address</label>
                      <input required type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-medium text-[#001736]" placeholder="jane@example.com" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Subject</label>
                    <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-medium text-[#001736]" placeholder="Inquiry about courses" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Message</label>
                    <textarea required rows="4" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-medium text-[#001736] resize-none" placeholder="Your message here..."></textarea>
                  </div>

                  <button type="submit" className="w-full bg-[#001736] text-white py-5 rounded-xl font-black uppercase tracking-widest mt-4 shadow-xl hover:bg-red-600 hover:shadow-[0_10px_40px_rgba(220,38,38,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                    Send Message
                  </button>
                </form>
             </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;
