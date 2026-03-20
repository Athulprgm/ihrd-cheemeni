import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Admission = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: 'B.Sc Computer Science',
    marks: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  const fees = [
    { program: "B.Sc Computer Science", duration: "3 Years", fee: "₹18,000 / Sem" },
    { program: "BCA", duration: "3 Years", fee: "₹20,000 / Sem" },
    { program: "B.Com Co-operation", duration: "3 Years", fee: "₹15,000 / Sem" },
    { program: "B.Com Computer Application", duration: "3 Years", fee: "₹16,000 / Sem" },
    { program: "M.Sc Computer Science", duration: "2 Years", fee: "₹25,000 / Sem" },
    { program: "M.Com Finance", duration: "2 Years", fee: "₹22,000 / Sem" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white pt-16 md:pt-[120px]">
      
      {/* Hero Header */}
      <section className="relative w-full bg-[#001736] py-16 md:py-32 px-6 md:px-12 flex items-center justify-center overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/20 text-red-500 text-xs font-bold uppercase tracking-[0.2em] mb-8 border border-red-500/30 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
          >
            Admissions 2026-27 Open
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-tight md:leading-none uppercase"
          >
            Shape Your <span className="text-red-600 italic">Future</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 text-blue-200 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Join a legacy of excellence. Apply to IHRD CAS Cheemeni and unlock unparalleled academic and career opportunities.
          </motion.p>
        </div>
        
        {/* Cinematic Gradients */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600 rounded-full blur-[200px] opacity-30 translate-x-1/3 -translate-y-1/3 z-0"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600 rounded-full blur-[200px] opacity-20 -translate-x-1/3 translate-y-1/3 z-0"></div>
      </section>

      {/* Main Content Layout */}
      <section className="py-24 px-4 md:px-8 bg-gray-50 border-t border-gray-100 relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Side: Info & Fees */}
          <div className="w-full lg:w-5/12 space-y-16">
            
            {/* Eligibility */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-600 shadow-inner">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                 </div>
                 <h2 className="text-2xl font-black text-[#001736] uppercase tracking-tighter">Eligibility Criteria</h2>
              </div>
              <ul className="space-y-4">
                {['Minimum 60% aggregate in 10+2 for UG Programs.', 'Valid Degree certificate with 50% for PG Programs.', 'Entrance test clearance where applicable.', 'SC/ST/OBC relaxations as per University rules.'].map((criterion, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1 w-2 h-2 rounded-full bg-red-600 flex-shrink-0"></div>
                    <p className="text-gray-600 font-medium text-[15px]">{criterion}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fee Structure Table */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-12 rounded-xl bg-[#001736] flex items-center justify-center text-white shadow-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                 </div>
                 <h2 className="text-2xl font-black text-[#001736] uppercase tracking-tighter">Fee Structure</h2>
              </div>
              
              <div className="bg-white rounded-2xl shadow-xl overflow-x-auto border border-gray-100">
                 <table className="w-full text-left border-collapse">
                   <thead>
                     <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase tracking-widest text-[#001736] font-black">
                       <th className="py-4 px-6">Program</th>
                       <th className="py-4 px-6 text-right">Tuition Fee</th>
                     </tr>
                   </thead>
                   <tbody>
                     {fees.map((f, i) => (
                       <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                         <td className="py-4 px-6 font-bold text-gray-800 text-sm">{f.program}</td>
                         <td className="py-4 px-6 text-right font-bold text-red-600">{f.fee}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
              </div>
            </div>

          </div>

          {/* Right Side: Application Form Glassmorphism */}
          <div className="w-full lg:w-7/12 relative">
             <div className="sticky top-32">
                 {/* Decorative Glow completely separating Form */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-100/50 via-red-50/30 to-blue-50/50 blur-[80px] -z-10 rounded-full"></div>
                 
                 <div className="relative z-10 bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-gray-100 overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent scale-x-75 group-hover:scale-x-100 transition-transform duration-700"></div>

                    <h2 className="text-2xl md:text-3xl font-black text-[#001736] tracking-tighter uppercase mb-2">Apply Online</h2>
                    <p className="text-gray-500 text-sm mb-10 font-medium">Fill out the quick inquiry form. Our admissions team will reach out to you within 24 hours.</p>

                    <AnimatePresence mode="wait">
                      {submitted ? (
                        <motion.div 
                          key="success"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="py-12 flex flex-col items-center text-center text-blue-600"
                        >
                          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                          </div>
                          <h3 className="text-2xl font-black uppercase tracking-widest mb-2 text-[#001736]">Application Received</h3>
                          <p className="text-gray-500 font-medium">Thank you for your interest! Please check your email for the next steps.</p>
                        </motion.div>
                      ) : (
                        <motion.form 
                          key="form"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onSubmit={handleSubmit}
                          className="space-y-6"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Full Name</label>
                              <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-medium text-gray-800" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Email Address</label>
                              <input required type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-medium text-gray-800" placeholder="john@example.com" />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Phone Number</label>
                              <input required type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-medium text-gray-800" placeholder="+91 98765 43210" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Select Program</label>
                              <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-bold text-gray-800 appearance-none">
                                {fees.map(f => (<option key={f.program}>{f.program}</option>))}
                              </select>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Previous Qualification % (12th / Degree)</label>
                            <input required type="number" min="0" max="100" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#001736]/20 focus:border-[#001736] transition-all font-medium text-gray-800" placeholder="85" />
                          </div>

                          <button type="submit" className="w-full bg-[#001736] text-white py-5 rounded-xl font-black uppercase tracking-widest mt-4 shadow-xl hover:bg-red-600 hover:shadow-[0_10px_40px_rgba(220,38,38,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                            Submit Application
                          </button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                 </div>
             </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Admission;
