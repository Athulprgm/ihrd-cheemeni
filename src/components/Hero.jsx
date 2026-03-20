import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = ({ onNavigate }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    "/hero/slide1.jpg",
    "/hero/slide2.jpg",
    "/hero/slide3.jpg",
    "/hero/slide4.jpg"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative w-full overflow-hidden bg-[#001736]" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Background Slider with Ken Burns Effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <motion.img
            src={images[currentImageIndex]}
            alt="Campus Slide"
            initial={{ scale: 1 }}
            animate={{ scale: 1.15 }}
            transition={{ duration: 10, ease: "linear" }}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-tr from-[#001736]/95 via-[#002b5e]/50 to-transparent"></div>
      
      {/* Elegant Text Content Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 md:px-20 max-w-7xl mx-auto w-full">
         <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="max-w-3xl"
         >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-16 bg-red-600"></div>
              <span className="text-white text-xs md:text-sm font-semibold tracking-[0.25em] uppercase">Govt. of Kerala Undertaking</span>
            </div>
            <h1 className="text-2xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight md:leading-[1.05] tracking-tight drop-shadow-lg uppercase">
              Shaping Tomorrow's <br/>
              <span className="text-red-500 drop-shadow-md">Tech & Business</span> Leaders
            </h1>
            <p className="text-blue-50 text-sm md:text-xl font-light leading-relaxed max-w-2xl mb-8 md:mb-12 border-l-2 border-white/30 pl-4 md:pl-6 drop-shadow">
              Empowering students through cutting-edge education in IT and Commerce since 2000. Discover your potential at IHRD CAS Cheemeni.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button onClick={() => { onNavigate('college'); window.scrollTo(0, 0); }} className="bg-red-600 text-white px-8 py-4 rounded-sm font-semibold tracking-wider uppercase text-sm hover:bg-red-700 hover:shadow-lg transition-all flex items-center justify-center gap-2">
                Explore Campus
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
              <button onClick={() => { onNavigate('academics'); window.scrollTo(0, 0); }} className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-sm font-semibold tracking-wider uppercase text-sm hover:bg-white/20 transition-all flex items-center justify-center">
                Academic Programs
              </button>
            </div>
         </motion.div>
      </div>

      <div className="absolute top-0 right-0 z-20 w-full md:w-3/4 lg:w-[60%] bg-red-600 text-white py-3 px-6 shadow-xl rounded-bl-sm border-b-2 border-l-2 border-red-700/50">
        <Marquee speed={25} className="text-xs md:text-sm font-bold tracking-widest uppercase flex items-center h-full">
          <span className="flex items-center gap-12">
            <span className="flex items-center gap-2">
              <span className="bg-white text-red-600 px-1.5 py-0.5 rounded-sm text-[8px] leading-none">NEW</span>
              UG/PG Admissions Open for 2026-2027. Apply via Kannur University portal!
            </span>
            <span>&bull;</span>
            <span>New certification courses in IT and Commerce inaugurated.</span>
            <span>&bull;</span>
            <span className="flex items-center gap-2">
              <span className="bg-white text-red-600 px-1.5 py-0.5 rounded-sm text-[8px] leading-none">IMPORTANT</span>
              Exam registration for 2nd and 4th Semester UG ends this Friday.
            </span>
            <span>&bull;</span>
          </span>
        </Marquee>
      </div>

      {/* Announcements Marquee - Frosted Glass Bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-[#001736]/90 backdrop-blur-md text-white flex items-stretch h-10 md:h-14 border-t border-white/10">
        <div className="bg-red-600 text-white font-bold text-[10px] md:text-sm tracking-widest uppercase flex items-center justify-center px-4 md:px-12 shrink-0 shadow-2xl relative">
          <span className="hidden sm:inline">MORE NEWS</span>
          <span className="inline sm:hidden text-[9px]">NEWS</span>
          {/* Arrow detail */}
          <div className="absolute right-[-8px] md:right-[-10px] top-1/2 transform -translate-y-1/2 w-0 h-0 border-y-[8px] md:border-y-[10px] border-y-transparent border-l-[8px] md:border-l-[10px] border-l-red-600"></div>
        </div>
        <div className="flex-grow flex items-center overflow-hidden h-full">
           <Marquee speed={50} className="text-sm font-medium opacity-90 tracking-wide flex items-center h-full">
             <div className="flex items-center">
               <span className="mx-8"><span className="text-red-500 mr-2 italic font-bold">LATEST:</span>IHRD CAS Cheemeni proudly launches new high-tech campus facilities.</span>
               <span className="mx-8"><span className="text-red-500 mr-2">♦</span>First Semester Degree Examinations starting next month. Contact department for hall tickets.</span>
               <span className="mx-8"><span className="text-red-500 mr-2">♦</span>College ranked top in annual University Arts & Sports fest.</span>
               <span className="mx-8"><span className="text-red-500 mr-2">♦</span>Placement drive by leading IT firms scheduled for next week. Register at placement cell.</span>
             </div>
           </Marquee>
        </div>
      </div>
      
    </section>
  );
};

const Marquee = ({ children, speed = 40, className = "", fade = true }) => {
  return (
    <div className={`relative overflow-hidden whitespace-nowrap flex pause-on-hover ${className}`}>
      {fade && (
        <>
          <div className="absolute inset-y-0 left-0 w-8 md:w-16 bg-gradient-to-r from-current to-transparent opacity-10 z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-8 md:w-16 bg-gradient-to-l from-current to-transparent opacity-10 z-10 pointer-events-none"></div>
        </>
      )}
      <div 
        className="flex shrink-0 animate-marquee" 
        style={{ "--duration": `${speed}s` }}
      >
        <div className="flex shrink-0 items-center">
          {children}
        </div>
        <div className="flex shrink-0 items-center">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Hero;
