import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUsers, FaHandshake, FaBook, FaBed, FaMugHot, FaWifi, FaBuilding, FaFutbol, FaTrophy } from 'react-icons/fa6';

const StudentSupport = () => {
  const [activeTab, setActiveTab] = useState('clubs');

  // Optimized scrollspy for the subnav
  React.useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ['clubs', 'cells', 'facilities', 'organizations', 'scholarships'];
          const scrollPosition = window.scrollY + 140;
          
          for (const section of sections) {
            const el = document.getElementById(section);
            if (el) {
              if (el.offsetTop <= scrollPosition && el.offsetTop + el.offsetHeight > scrollPosition) {
                setActiveTab(section);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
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

  const tabs = [
    { id: 'clubs', label: 'Clubs' },
    { id: 'cells', label: 'Cells & Services' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'organizations', label: 'Organizations' },
    { id: 'scholarships', label: 'Scholarships' }
  ];

  const clubs = [
    'The House of English', 'IEDC', 'BODHI Club', 'Bhoomithrasena Club',
    'Science Club', 'EHV Club', 'Jesus Youth', 'Agape Club', 'SPEF',
    'ED Club', 'Women’s Cell', 'Nature Club', 'ELC'
  ];

  const cells = [
    'Career and Placement Cell', 'SPACE', 'Sargasangamam', 'Counselling'
  ];

  const facilities = [
    { name: 'Library', icon: FaBook },
    { name: 'Hostel', icon: FaBed },
    { name: 'Canteen', icon: FaMugHot },
    { name: 'WiFi Campus', icon: FaWifi },
    { name: 'Indoor Stadium', icon: FaBuilding },
    { name: 'Play Ground', icon: FaFutbol }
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
            Student <span className="text-red-500 italic">Support</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-blue-200 text-lg md:text-xl font-medium max-w-2xl mx-auto"
          >
            Empowering students with exceptional facilities, vibrant clubs, and dedicated guidance.
          </motion.p>
        </div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-[150px] opacity-20 -translate-y-1/2"></div>
      </section>

      {/* Advanced Floating Pill Sub-Navigation */}
      <div className="sticky top-[64px] z-40 w-full transition-all duration-500 pointer-events-none">
        <div className="w-full px-4 md:px-12 pointer-events-auto">
          <div className="bg-white/80 backdrop-blur-2xl border border-white/50 shadow-xl rounded-full p-2 relative flex items-center group">
            <nav className="flex items-center justify-center gap-1 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] px-3 py-2 scroll-smooth" aria-label="Student Support Navigation">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`relative px-5 py-2.5 rounded-full text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-300 shrink-0 ${
                    activeTab === tab.id 
                      ? 'text-white shadow-lg shadow-red-500/30' 
                      : 'text-[#001736]/60 hover:text-red-600 hover:bg-gray-100/50'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="activeSubNavSupport"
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

      <div className="flex-1 w-full max-w-7xl mx-auto py-16 px-4 md:px-8 space-y-32">
        
        <motion.div 
          id="clubs"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px]"
        >
          <h2 className="text-3xl font-black text-[#001736] uppercase tracking-tighter mb-12 text-center">Student Clubs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clubs.map((club, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-2xl border border-gray-100 hover:border-red-100 transition-all duration-300 group flex flex-col items-center text-center hover:-translate-y-2">
                <div className="w-14 h-14 bg-blue-50 text-[#001736] group-hover:bg-red-600 group-hover:text-white rounded-2xl flex items-center justify-center mb-6 transition-colors shadow-inner">
                  <FaUsers className="w-7 h-7" />
                </div>
                <h3 className="font-black text-[#001736] group-hover:text-red-600 transition-colors uppercase text-sm tracking-wide leading-tight">{club}</h3>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          id="cells"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px]"
        >
          <h2 className="text-3xl font-black text-[#001736] uppercase tracking-tighter mb-12 text-center">Cells & Support Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {cells.map((cell, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 group hover:border-red-500 hover:shadow-2xl transition-all cursor-pointer text-center flex flex-col items-center hover:-translate-y-2">
                <div className="w-20 h-20 bg-red-50 text-red-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-inner group-hover:bg-red-600 group-hover:text-white transition-all group-hover:shadow-[0_10px_40px_rgba(220,38,38,0.4)]">
                   <FaHandshake className="w-10 h-10" />
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-[#001736] uppercase tracking-tighter leading-tight group-hover:text-red-600 transition-colors">{cell}</h3>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          id="facilities"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px]"
        >
          <h2 className="text-3xl font-black text-[#001736] uppercase tracking-tighter mb-12 text-center">Campus Facilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl border border-gray-100 group transition-all duration-300 text-center hover:-translate-y-2 hover:border-red-100">
                  <div className="w-20 h-20 bg-[#f8fafc] text-[#001736] rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner group-hover:bg-red-600 group-hover:text-white group-hover:shadow-[0_10px_40px_rgba(220,38,38,0.4)] transition-all">
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-[#001736] uppercase tracking-tighter mb-4 group-hover:text-red-600 transition-colors">{fac.name}</h3>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed">State of the art infrastructure built to ensure maximum productivity and comfort for all our students.</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div 
          id="organizations"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px]"
        >
          <h2 className="text-3xl font-black text-[#001736] uppercase tracking-tighter mb-12 text-center">Student Organizations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'National Cadet Corps (NCC)', desc: 'Cultivating discipline, leadership, and a spirit of adventure.' },
              { name: 'National Service Scheme (NSS)', desc: 'Molding youth for constructive social action and community service.' },
              { name: 'College Union', desc: 'The voice of the students, facilitating democratic empowerment.' },
              { name: 'Parent Teacher Association', desc: 'Fostering a constructive bond between guardians and educators.' }
            ].map((org, i) => (
              <div key={i} className="bg-[#001736] p-10 md:p-12 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500 border border-white/10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full blur-[40px] group-hover:bg-red-600/40 group-hover:scale-150 transition-all duration-700"></div>
                <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                  <span className="text-red-500 font-black uppercase tracking-[0.2em] text-[10px]">Active Body</span>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black uppercase mb-4 tracking-tighter text-white leading-none group-hover:text-red-400 transition-colors">{org.name}</h3>
                    <p className="text-blue-200 leading-relaxed font-medium text-sm">{org.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          id="scholarships"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px] pb-12"
        >
          <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-2xl border border-gray-100 max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="w-32 h-32 bg-red-50 text-red-600 rounded-[2.5rem] flex items-center justify-center shadow-inner relative">
                <div className="absolute inset-0 bg-red-600 blur-xl opacity-20 rounded-full"></div>
                <FaTrophy className="w-16 h-16 relative z-10" />
              </div>
            </div>
            <div className="w-full md:w-2/3 space-y-6 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-[#001736] uppercase tracking-tighter leading-tight">Financial Assurance & Scholarships</h2>
              <p className="text-gray-500 font-medium leading-relaxed">
                We believe that financial constraints should never be a hurdle in the path of a deserving student. The college facilitates various State and Central Government Scholarships.
              </p>
              <div className="pt-4 space-y-3">
                {['Post Matric Scholarship (PMS)', 'Central Sector Scholarship (CSS)', 'State Merit Scholarship (SMS)', 'Suvarna Jubilee Merit Scholarship', 'Blind/PH Scholarship'].map((scholarship, i) => (
                  <div key={i} className="flex items-center gap-4 bg-gray-50 px-5 py-3 rounded-2xl border border-gray-100 uppercase tracking-wide text-xs font-black text-[#001736] hover:border-red-500 hover:bg-white transition-colors cursor-default">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                    {scholarship}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default StudentSupport;
