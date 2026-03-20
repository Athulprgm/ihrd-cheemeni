import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaArrowRight, FaAward } from 'react-icons/fa6';

const AboutPreview = ({ onLearnMore }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="py-16 md:py-32 bg-[#f8fafc] overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          {/* Animated Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 relative min-h-[300px] md:min-h-[600px] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden group shadow-2xl shadow-blue-900/10"
          >
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1000&auto=format&fit=crop" 
              alt="IHRD CAS Cheemeni Campus" 
              className="absolute inset-0 w-full h-full object-cover z-10 filter grayscale hover:grayscale-0 transition-all duration-1000"
            />
            {/* Minimalist overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#001736]/80 via-transparent to-transparent z-20 pointer-events-none"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-30 flex items-center gap-4 md:gap-6 bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/20"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-red-600 rounded-full flex items-center justify-center text-white shrink-0">
                <FaAward className="w-5 h-5 md:w-7 md:h-7" />
              </div>
              <div>
                <span className="text-2xl md:text-4xl font-black text-white block tracking-tighter shadow-sm mb-0.5 md:mb-1">20+</span>
                <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-blue-100">Years of Legacy</span>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Staggered Text Section */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="w-full lg:w-1/2 flex flex-col items-start"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
              <div className="w-12 h-0.5 bg-red-600"></div>
              <span className="text-red-600 uppercase tracking-[0.2em] text-sm font-black">Our Institution</span>
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-3xl md:text-6xl font-black tracking-tight text-[#001736] leading-[1.1] uppercase mb-6 md:mb-8">
              Focused on <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">Meaningful</span> Education
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-gray-500 text-base md:text-xl font-medium leading-relaxed mb-8">
              Established in 2000, CAS Cheemeni is affiliated with the University of Kannur. We combine academic depth with practical exposure to prepare students for real-world challenges in highly collaborative spaces.
            </motion.p>
            
            <motion.div variants={itemVariants} className="bg-white border hover:border-red-200 border-gray-100 shadow-sm p-6 w-full rounded-2xl mb-10 group transition-all duration-300">
              <p className="text-[#001736] font-bold tracking-widest uppercase text-sm mb-1 group-hover:text-red-600 transition-colors">Dr. Nalini</p>
              <p className="text-gray-400 font-medium text-xs uppercase tracking-wider">Principal (in charge)</p>
            </motion.div>

            <motion.button 
              variants={itemVariants}
              onClick={onLearnMore}
              whileHover={{ 
                x: 10,
                color: "#dc2626" // text-red-600
              }}
              className="inline-flex items-center gap-4 py-4 text-sm tracking-[0.2em] uppercase font-black text-[#001736] transition-all duration-300 relative group"
            >
              Discover More
              <span className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-red-50 transition-colors">
                <FaArrowRight className="w-4 h-4" />
              </span>
              <div className="absolute -bottom-2 left-0 w-1/3 h-0.5 bg-red-600 group-hover:w-full transition-all duration-500"></div>
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
