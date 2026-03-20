import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ onNavigate, currentView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [activeDropdown, setActiveDropdown] = useState(null);

  const menu = [
    { name: "Home", view: "home", active: currentView === "home" },
    { 
      name: "About", view: "college", active: currentView === "college", dropdown: true,
      subItems: [
        { name: "Our College", tab: "our-college" },
        { name: "Vision & Mission", tab: "mission-vision" },
        { name: "Milestones", tab: "milestones" },
        { name: "Values We Cherish", tab: "values" },
        { name: "Management", tab: "management" },
        { name: "We Aim", tab: "we-aim" },
        { name: "Principal's Desk", tab: "principal-desk" },
        { name: "Admin Staff", tab: "administrative-staff" }
      ]
    },
    { 
      name: "Academics", view: "academics", active: currentView === "academics", dropdown: true,
      subItems: [
        { name: "Departments", tab: "departments" },
        { name: "PG Programmes", tab: "pg" },
        { name: "UG Programmes", tab: "ug" },
        { name: "Syllabus", tab: "syllabus" },
        { name: "Add-On Courses", tab: "addon" }
      ]
    },
    { name: "Admission", view: "admission", active: currentView === "admission" },
    { name: "NIRF", view: "nirf", active: currentView === "nirf" },
    { 
      name: "IQAC", view: "iqac", active: currentView === "iqac", dropdown: true,
      subItems: [
        { name: "IQAC Members", tab: "iqac-members" },
        { name: "IQAC Files", tab: "iqac-files" }
      ]
    },
    { 
      name: "Support", view: "support", active: currentView === "support", dropdown: true,
      subItems: [
        { name: "Clubs", tab: "clubs" },
        { name: "Cells & Services", tab: "cells" },
        { name: "Facilities", tab: "facilities" },
        { name: "Organizations", tab: "organizations" },
        { name: "Scholarships", tab: "scholarships" }
      ]
    },
    { name: "Contact", view: "contact", active: currentView === "contact" },
  ];

  const handleMenuClick = (item, subItem = null) => {
    if (item.view) {
      if (subItem) {
        // Option to dispatch event or set hash to trigger tab change on target page.
        // For now, we will just set the hash.
        window.location.hash = subItem.tab;
      } else {
        window.location.hash = ''; // Clear hash if clicking main link
      }
      onNavigate(item.view);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 shadow-sm">
      {/* Top micro-bar for utility. Hidden on scroll or mobile */}
      <div 
        className={`bg-[#001736] text-white overflow-hidden transition-all duration-500 ease-in-out hidden lg:block ${
          scrolled ? "h-0 opacity-0" : "h-10 opacity-100"
        }`}
      >
        <div className="w-full px-[15px] h-full flex justify-between items-center text-[10px] tracking-widest font-semibold uppercase">
          <div className="flex items-center gap-3">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
             </span>
             Admissions 2026-27 Open
          </div>
          <div className="flex gap-6 text-blue-200">
            <a href="#" className="hover:text-white transition-colors">Institutional Repository</a>
            <a href="#" className="hover:text-white transition-colors">Alumni</a>
            <a href="#" className="hover:text-white transition-colors">Library</a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Header */}
      <header 
        className={`transition-all duration-500 ease-in-out border-b w-full flex items-center ${
          scrolled 
            ? "bg-white/90 backdrop-blur-xl border-gray-200/50 shadow-lg min-h-[56px] lg:min-h-[64px] py-1.5 lg:py-2" 
            : "bg-white/95 backdrop-blur-md border-transparent shadow-sm min-h-[70px] lg:min-h-[80px] py-2 lg:py-3"
        }`}
      >
        <div className="w-full px-[15px] flex items-center gap-6 lg:gap-12">
          
          {/* Logo Assembly */}
          <div onClick={() => onNavigate('home')} className="flex items-center gap-2 md:gap-4 shrink-0 group cursor-pointer mr-auto lg:mr-0">
            <div className={`flex items-center justify-center shrink-0 border border-gray-100 rounded-lg p-0.5 shadow-sm group-hover:shadow-md group-hover:border-red-500/30 transition-all bg-white overflow-hidden ${scrolled ? 'w-8 h-8 lg:w-10 lg:h-10' : 'w-10 h-10 md:w-14 md:h-14'}`}>
               <div className="w-full h-full bg-gradient-to-br from-blue-50 to-white flex flex-col items-center justify-center text-center rounded-[5px] border border-white">
                 <span className={`font-black text-[#002b5e] tracking-tighter ${scrolled ? 'text-[8px] lg:text-[10px]' : 'text-[9px] md:text-xs'}`}>CAS</span>
               </div>
            </div>
            <div className="flex flex-col justify-center shrink-0">
              <h1 className={`font-black text-[#001736] tracking-tight transition-all duration-300 whitespace-nowrap leading-tight ${scrolled ? 'text-xs md:text-lg' : 'text-sm md:text-2xl'}`}>
                IHRD CAS CHEEMENI
              </h1>
              <div className="flex flex-col mt-[1px] md:mt-1">
                <span className={`text-[7px] md:text-[10px] text-gray-500 font-bold tracking-[0.1em] uppercase leading-tight mb-0.5 md:mb-1 transition-all whitespace-nowrap ${scrolled ? 'hidden lg:block' : 'block'}`}>
                  P.O. Pettikundu (Cheemeni), Kasaragod
                </span>
                <div className={`flex flex-wrap gap-1 md:gap-1.5 transition-all ${scrolled ? 'mt-0' : 'mt-0.5'}`}>
                  <span className="text-[6px] md:text-[8px] text-[#002b5e] font-bold tracking-widest uppercase bg-blue-50/80 px-1 md:px-1.5 py-0.5 rounded-sm whitespace-nowrap">
                    Govt. of Kerala
                  </span>
                  <span className="text-[6px] md:text-[8px] text-red-600 font-bold tracking-widest uppercase bg-red-50/80 px-1 md:px-1.5 py-0.5 rounded-sm whitespace-nowrap">
                    Kannur Univ.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 ml-auto shrink-0">
            {menu.map((item) => (
              <div key={item.name} className="relative group">
                <a 
                  href={item.href || '#'}
                  onClick={(e) => {
                    if (item.view && !item.dropdown) {
                      e.preventDefault();
                      handleMenuClick(item);
                    } else if (item.dropdown) {
                      e.preventDefault();
                      // On click we can still navigate to the main page
                      handleMenuClick(item);
                    }
                  }}
                  className={`relative px-4 py-2 text-[13px] font-bold uppercase tracking-widest flex items-center gap-1.5 rounded-md transition-colors ${item.active ? 'text-red-600' : 'text-[#001736] hover:text-red-600'}`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {item.dropdown && (
                    <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  )}
                  {item.active && (
                    <span className="absolute bottom-2 left-4 right-4 h-[2px] bg-red-600 rounded-full"></span>
                  )}
                  <span className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 rounded-md z-0"></span>
                </a>

                {/* Dropdown Menu */}
                {item.dropdown && item.subItems && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-50 overflow-hidden">
                    <div className="py-2 flex flex-col">
                      {item.subItems.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={`#${subItem.tab}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleMenuClick(item, subItem);
                          }}
                          className="px-5 py-2.5 text-xs font-bold text-gray-600 uppercase tracking-widest hover:text-red-600 hover:bg-red-50/50 transition-colors block"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Action Area */}
          <div className="hidden lg:flex items-center gap-4 pl-4 xl:pl-6 border-l border-gray-200 shrink-0">
             <button onClick={() => { onNavigate('admission'); window.scrollTo(0, 0); }} className="group relative bg-[#001736] text-white px-6 py-2.5 rounded-md text-xs font-bold uppercase tracking-widest overflow-hidden shadow-lg shadow-blue-900/20 hover:shadow-xl hover:shadow-red-600/30 transition-all">
                <span className="relative z-10 flex items-center gap-2">
                  Apply Now
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </span>
                <span className="absolute inset-0 w-full h-full bg-red-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></span>
             </button>
          </div>

          {/* Mobile menu trigger */}
          <button 
            className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center bg-gray-50 hover:bg-red-50 text-[#001736] hover:text-red-600 rounded-md transition-colors ml-auto shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="flex flex-col gap-1.5 w-5">
              <span className={`h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay/Modal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-28 px-6 pb-6 shadow-2xl flex flex-col lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col w-full max-w-sm mx-auto">
              {menu.map((item, idx) => (
                <div key={item.name} className="border-b border-gray-100 flex flex-col">
                  <div 
                    className="flex justify-between items-center w-full py-4 text-[#001736] hover:text-red-600 transition-colors cursor-pointer"
                    onClick={(e) => {
                      if (item.dropdown) {
                        e.preventDefault();
                        setActiveDropdown(activeDropdown === item.name ? null : item.name);
                      } else {
                        if (item.view) e.preventDefault();
                        handleMenuClick(item);
                        setMobileMenuOpen(false);
                      }
                    }}
                  >
                    <span className={`text-xl font-black uppercase tracking-widest ${item.active ? 'text-red-600' : ''}`}>
                      {item.name}
                    </span>
                    {item.dropdown && (
                      <svg 
                        className={`w-5 h-5 transition-transform duration-300 ${activeDropdown === item.name ? 'rotate-180 text-red-600' : 'opacity-70'}`} 
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </div>
                  
                  {/* Mobile Submenu Accordion */}
                  {item.dropdown && item.subItems && (
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-gray-50/50 rounded-xl mb-4"
                        >
                          <div className="flex flex-col py-2">
                            {item.subItems.map((subItem) => (
                              <a
                                key={subItem.name}
                                href={`#${subItem.tab}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleMenuClick(item, subItem);
                                  setMobileMenuOpen(false);
                                }}
                                className="px-6 py-3 text-sm font-bold text-gray-500 uppercase tracking-widest hover:text-red-600 transition-colors"
                              >
                                {subItem.name}
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="mt-8 mb-8 w-full max-w-sm mx-auto"
            >
              <button onClick={() => { onNavigate('admission'); setMobileMenuOpen(false); window.scrollTo(0, 0); }} className="w-full bg-red-600 text-white flex items-center justify-center gap-2 py-4 rounded-lg font-bold uppercase tracking-widest shadow-xl shadow-red-600/20">
                Start Application <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
