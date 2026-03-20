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
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.05] tracking-tight drop-shadow-lg">
              Shaping Tomorrow's <br/>
              <span className="text-red-500 drop-shadow-md">Tech & Business</span> Leaders
            </h1>
            <p className="text-blue-50 text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-12 border-l-2 border-white/30 pl-6 drop-shadow">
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

      {/* Top Red Banner - Dynamic News */}
      <div className="absolute top-0 right-0 z-20 w-full md:w-3/4 lg:w-[60%] bg-red-600 text-white py-3 px-6 shadow-xl rounded-bl-sm border-b-2 border-l-2 border-red-700/50">
        <marquee className="text-xs md:text-sm font-bold tracking-widest uppercase flex items-center h-full">
          UG/PG Admissions Open for the academic year 2026-2027. Apply now via Kannur University portal! &nbsp;&nbsp;&bull;&nbsp;&nbsp; New certification courses in IT and Commerce inaugurated.
        </marquee>
      </div>

      {/* Announcements Marquee - Frosted Glass Bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-[#001736]/90 backdrop-blur-md text-white flex items-stretch h-14 border-t border-white/10">
        <div className="bg-red-600 text-white font-bold text-xs md:text-sm tracking-widest uppercase flex items-center justify-center px-6 md:px-12 shrink-0 shadow-2xl relative">
          MORE NEWS
          {/* Arrow detail */}
          <div className="absolute right-[-10px] top-1/2 transform -translate-y-1/2 w-0 h-0 border-y-[10px] border-y-transparent border-l-[10px] border-l-red-600"></div>
        </div>
        <div className="flex-grow flex items-center overflow-hidden h-full">
           <marquee className="text-sm font-medium opacity-90 tracking-wide flex items-center gap-12" behavior="scroll" direction="left" scrollamount="6">
             <span className="mx-8"><span className="text-red-500 mr-2">♦</span>IHRD CAS Cheemeni proudly launches new high-tech campus facilities.</span>
             <span className="mx-8"><span className="text-red-500 mr-2">♦</span>First Semester Degree Examinations starting next month. Contact department for hall tickets.</span>
             <span className="mx-8"><span className="text-red-500 mr-2">♦</span>College ranked top in annual University Arts & Sports fest.</span>
           </marquee>
        </div>
      </div>
      
    </section>
  );
};

export default Hero;
