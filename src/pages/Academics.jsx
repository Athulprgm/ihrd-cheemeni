import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaUserGraduate, FaFilePdf, FaArrowRight } from 'react-icons/fa6';
import Departments from '../components/Departments';

const Academics = () => {
  const [activeTab, setActiveTab] = useState('departments');

  // Optimized scrollspy for the subnav
  React.useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ['departments', 'pg', 'ug', 'syllabus', 'addon'];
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
    { id: 'departments', label: 'Departments' },
    { id: 'pg', label: 'PG Programmes' },
    { id: 'ug', label: 'UG Programmes' },
    { id: 'syllabus', label: 'Syllabus' },
    { id: 'addon', label: 'Add-On Courses' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] pt-[120px]">
      
      {/* Hero Section */}
      <section className="relative w-full bg-[#001736] py-24 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight uppercase"
          >
            Academic <span className="text-red-500 italic">Excellence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-blue-200 max-w-2xl text-lg font-medium"
          >
            Discover our world-class curriculum designed to foster innovation, critical thinking, and real-world problem solving.
          </motion.p>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-[150px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
      </section>

      {/* Advanced Floating Pill Sub-Navigation */}
      <div className="sticky top-[64px] z-40 w-full transition-all duration-500 pointer-events-none">
        <div className="w-full px-4 md:px-12 pointer-events-auto">
          <div className="bg-white/80 backdrop-blur-2xl border border-white/50 shadow-xl rounded-full p-2 relative flex items-center group">
            <nav className="flex items-center justify-center gap-1 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] px-3 py-2 scroll-smooth" aria-label="Academics Navigation">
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
                      layoutId="activeSubNavAcademics"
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

      <div className="flex-1 w-full space-y-24 py-16">
        
        <motion.div 
          id="departments"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px] px-4 md:px-8 mt-12"
        >
          <div className="max-w-7xl mx-auto">
            <Departments />
          </div>
        </motion.div>

        <motion.div 
          id="pg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px] px-4 md:px-8"
        >
          <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-2xl border border-gray-100 max-w-4xl mx-auto text-center relative overflow-hidden">
            <div className="w-20 h-20 bg-blue-50 text-[#001736] rounded-2xl flex items-center justify-center mx-auto mb-8">
              <FaGraduationCap className="w-10 h-10" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#001736] tracking-tighter uppercase mb-4 leading-none">Post Graduate Programmes</h2>
            <p className="text-gray-500 font-medium mb-12">Advanced research and specialized domains designed to propel academic careers.</p>
            <div className="text-left space-y-4 max-w-xl mx-auto">
              {['MSc Computer Science', 'MCom Finance', 'MA English'].map((prog, idx) => (
                <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex justify-between items-center group hover:border-[#001736] hover:bg-white hover:shadow-xl transition-all cursor-pointer">
                  <span className="font-black text-lg text-[#001736] group-hover:text-red-600 transition-colors uppercase tracking-wide">{prog}</span>
                  <FaArrowRight className="w-5 h-5 text-gray-300 group-hover:text-red-600 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          id="ug"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px] px-4 md:px-8"
        >
          <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-2xl border border-gray-100 max-w-5xl mx-auto text-center">
            <div className="w-20 h-20 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <FaUserGraduate className="w-9 h-9" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#001736] tracking-tighter uppercase mb-4 leading-none">Under Graduate Programmes</h2>
            <p className="text-gray-500 font-medium mb-12">Comprehensive foundational courses building professional experts of tomorrow.</p>
            <div className="text-left grid grid-cols-1 md:grid-cols-2 gap-4">
              {['BSc Computer Science', 'BSc Physics', 'BCom Computer Application', 'BCom Co-operation', 'BA English', 'BBA'].map((prog, idx) => (
                <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex justify-between items-center group hover:border-red-600 hover:bg-white hover:shadow-xl transition-all cursor-pointer">
                  <span className="font-black text-[#001736] group-hover:text-red-600 transition-colors uppercase tracking-wide">{prog}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          id="syllabus"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px] px-4 md:px-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { title: "Kannur University UG Syllabus", icon: FaFilePdf },
              { title: "Kannur University PG Syllabus", icon: FaFilePdf }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col items-center justify-center text-center cursor-pointer group hover:-translate-y-2 hover:border-red-100 transition-all">
                  <div className="w-24 h-24 bg-gray-50 text-gray-300 rounded-[2rem] flex items-center justify-center mb-8 group-hover:bg-red-600 group-hover:text-white transition-all shadow-inner group-hover:shadow-[0_10px_40px_rgba(220,38,38,0.4)]">
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-[#001736] uppercase tracking-tighter mb-4 leading-none">{item.title}</h3>
                  <span className="text-red-600 font-black uppercase tracking-[0.2em] text-[10px] bg-red-50 py-2 px-4 rounded-full group-hover:bg-red-600 group-hover:text-white transition-colors">Download PDF</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div 
          id="addon"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-[140px] px-4 md:px-8 pb-12"
        >
          <div className="bg-[#001736] rounded-[2.5rem] p-10 md:p-20 text-center relative overflow-hidden text-white max-w-5xl mx-auto shadow-2xl">
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">Add-On Courses</h2>
              <p className="text-blue-200 text-lg leading-relaxed font-medium">
                Skill-enhancement certifications spanning Digital Marketing, Tally ERP, Communicative English, and Python Programming, designed to bridge the gap between curriculum and industry demands.
              </p>
              <button className="bg-red-600 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-red-600 transition-colors shadow-lg shadow-red-600/30">
                Explore Certifications
              </button>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[50px] translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-500/20 rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2"></div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Academics;
