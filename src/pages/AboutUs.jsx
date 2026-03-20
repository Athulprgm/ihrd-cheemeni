import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import OurCollege from './OurCollege';
import MissionVision from './MissionVision';
import Milestones from './Milestones';
import ValuesWeCherish from './ValuesWeCherish';
import Management from './Management';
import WeAim from './WeAim';
import OurPrincipal from './OurPrincipal';
import AdministrativeStaff from './AdministrativeStaff';

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState('our-college');

  useEffect(() => {
    if (window.location.hash) {
      const hashId = window.location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(hashId);
        if (el) {
          window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  // Optimized scrollspy for the subnav
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ['our-college', 'mission-vision', 'milestones', 'values', 'management', 'we-aim', 'principal-desk', 'administrative-staff'];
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
    { id: 'our-college', label: 'Our College' },
    { id: 'mission-vision', label: 'Vision & Mission' },
    { id: 'milestones', label: 'Milestones' },
    { id: 'values', label: 'Values We Cherish' },
    { id: 'management', label: 'Management' },
    { id: 'we-aim', label: 'We Aim' },
    { id: 'principal-desk', label: "Principal's Desk" },
    { id: 'administrative-staff', label: 'Admin Staff' }
  ];

  return (
    <main className="flex flex-col min-h-screen w-full bg-[#f8fafc] pt-16 md:pt-[120px] relative">
      
      {/* Hero Header */}
      <section className="relative w-full bg-[#001736] py-16 md:py-20 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden text-center z-20">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-6xl font-black text-white tracking-tight uppercase"
          >
            About <span className="text-red-500 italic">IHRD CAS</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-blue-200 text-base md:text-xl font-medium max-w-2xl mx-auto"
          >
            A legacy of excellence, empowering marginalized communities through modern education.
          </motion.p>
        </div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-[150px] opacity-20 -translate-y-1/2"></div>
      </section>

      {/* Advanced Floating Pill Sub-Navigation */}
      <div className="sticky top-[56px] lg:top-[64px] z-40 w-full transition-all duration-500 pointer-events-none">
        <div className="w-full px-4 md:px-12 pointer-events-auto">
          <div className="bg-white/80 backdrop-blur-2xl border border-white/50 shadow-xl rounded-full p-2 relative flex items-center group">
            <nav className="flex items-center justify-center gap-1 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] px-3 py-2 scroll-smooth" aria-label="About Us Navigation">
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
                      layoutId="activeSubNavAbout"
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

      {/* Content Sections with Reveal Animations */}
      <div className="w-full">
        {[
          { component: <OurCollege />, id: 'our-college', bg: 'bg-white' },
          { component: <MissionVision />, id: 'mission-vision', bg: 'bg-[#fcfdfe]' },
          { component: <Milestones />, id: 'milestones', bg: 'bg-[#001736] text-white', dark: true },
          { component: <ValuesWeCherish />, id: 'values', bg: 'bg-white' },
          { component: <Management />, id: 'management', bg: 'bg-gray-50' },
          { component: <WeAim />, id: 'we-aim', bg: 'bg-white' },
          { component: <OurPrincipal />, id: 'principal-desk', bg: 'bg-[#001736] text-white', dark: true },
          { component: <AdministrativeStaff />, id: 'administrative-staff', bg: 'bg-white' }
        ].map((section, idx) => (
          <motion.div
            key={section.id}
            id={section.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
            className={`${section.bg} ${section.dark ? 'py-12' : ''} scroll-mt-[130px]`}
          >
            {section.component}
            {idx < 7 && <div className={`h-1 bg-gradient-to-r ${section.dark ? 'from-transparent via-white/10 to-transparent' : 'from-transparent via-gray-100 to-transparent'}`}></div>}
          </motion.div>
        ))}
      </div>

      {/* Floating Back to Top Button */}
      <div className="lg:hidden fixed bottom-8 right-8 z-50">
         <motion.div 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} 
            className="w-16 h-16 bg-[#001736] text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer relative group"
         >
            <div className="absolute inset-0 bg-red-600 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500"></div>
            <svg className="w-7 h-7 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 15l7-7 7 7" /></svg>
         </motion.div>
      </div>
      
    </main>
  );
};

export default AboutUs;
