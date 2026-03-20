import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUserTie, FaFilePdf, FaDownload } from 'react-icons/fa6';

const IQAC = () => {
  const [activeTab, setActiveTab] = useState('iqac-members');

  // Simple scrollspy for the subnav
  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ['iqac-members', 'iqac-files'];
      const scrollPosition = window.scrollY + 140; // Offset for sticky headers
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          if (
            el.offsetTop <= scrollPosition &&
            el.offsetTop + el.offsetHeight > scrollPosition
          ) {
            setActiveTab(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  const members = [
    { role: 'Chairperson', name: 'Dr. Principal', designation: 'Head of Institution' },
    { role: 'Coordinator', name: 'Prof. Senior Faculty', designation: 'IQAC Coordinator' },
    { role: 'Member', name: 'Administrative Officer', designation: 'Administration' },
    { role: 'External Expert', name: 'Dr. Academic Expert', designation: 'University Nominee' },
    { role: 'Alumni Representative', name: 'Mr. Alumnus', designation: 'Industry Professional' },
    { role: 'Student Representative', name: 'College Chairman', designation: 'Student Council' }
  ];

  const tabs = [
    { id: 'iqac-members', label: 'IQAC Members' },
    { id: 'iqac-files', label: 'IQAC Files' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] pt-[120px]">
      
      {/* Hero Header */}
      <section className="relative w-full bg-[#001736] py-20 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden text-center z-10">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tight uppercase"
          >
            I Q A <span className="text-red-500 italic">C</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-blue-200 text-lg md:text-xl font-medium max-w-2xl mx-auto"
          >
            Internal Quality Assurance Cell ensuring continuous improvement and academic excellence.
          </motion.p>
        </div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-[150px] opacity-20 -translate-y-1/2"></div>
      </section>

      {/* Advanced Floating Pill Sub-Navigation */}
      <div className="sticky top-[64px] z-40 w-full transition-all duration-500 pointer-events-none">
        <div className="w-full px-4 md:px-12 pointer-events-auto">
          <div className="bg-white/80 backdrop-blur-2xl border border-white/50 shadow-xl rounded-full p-2 relative flex items-center group">
            <nav className="flex items-center gap-3 w-full justify-center overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] px-3 py-2 scroll-smooth" aria-label="IQAC Navigation">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`relative px-8 py-2.5 rounded-full text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-300 shrink-0 ${
                    activeTab === tab.id 
                      ? 'text-white shadow-lg shadow-red-500/30' 
                      : 'text-[#001736]/60 hover:text-red-600 hover:bg-gray-100/50'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="activeSubNavIQAC"
                      className="absolute inset-0 bg-gradient-to-r from-[#001736] to-[#002b5e] rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full max-w-7xl mx-auto py-16 px-4 md:px-8 space-y-24">
        
        <motion.div 
          id="iqac-members"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px] bg-white rounded-[2.5rem] p-10 md:p-12 shadow-2xl border border-gray-100"
        >
          <h2 className="text-2xl md:text-3xl font-black text-[#001736] uppercase tracking-tighter mb-8 pl-4 border-l-4 border-red-600">IQAC Committee</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {members.map((m, i) => (
               <div key={i} className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300 group flex flex-col justify-center relative overflow-hidden bg-white hover:-translate-y-1">
                 <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <FaUserTie className="w-16 h-16 text-[#001736]" />
                 </div>
                 <span className="text-[10px] uppercase font-black text-red-600 tracking-[0.2em] mb-3">{m.role}</span>
                 <h3 className="text-xl font-black text-[#001736] tracking-tight leading-tight mb-2 group-hover:text-red-600 transition-colors">{m.name}</h3>
                 <span className="text-sm font-medium text-gray-500">{m.designation}</span>
               </div>
             ))}
          </div>
        </motion.div>

        <motion.div 
          id="iqac-files"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px] bg-white rounded-[2.5rem] p-10 md:p-12 shadow-2xl border border-gray-100 max-w-4xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-black text-[#001736] uppercase tracking-tighter mb-8 pl-4 border-l-4 border-red-600">AQAR & Minutes</h2>
          <div className="space-y-4">
             {[2024, 2023, 2022, 2021].map(year => (
               <div key={year} className="flex items-center justify-between p-6 bg-gray-50 hover:bg-white rounded-2xl border border-gray-200 hover:border-red-500 hover:shadow-xl transition-all duration-300 cursor-pointer group hover:-translate-y-1">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors shadow-inner">
                      <FaFilePdf className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-black text-[#001736] text-lg tracking-tight group-hover:text-red-600 transition-colors">AQAR Report {year}-{year+1}</h4>
                      <span className="text-xs text-gray-500 font-medium uppercase tracking-widest mt-1 block">PDF Document</span>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center gap-2 text-gray-400 group-hover:text-red-600 font-black text-xs uppercase tracking-widest transition-colors">
                    <span>Download</span>
                    <FaDownload className="w-4 h-4" />
                  </div>
               </div>
             ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default IQAC;
