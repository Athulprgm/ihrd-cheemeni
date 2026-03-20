import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRightLong } from 'react-icons/fa6';

const CTA = ({ onNavigate }) => {
  return (
    <section className="py-32 bg-white relative overflow-hidden" id="apply">
      {/* Ultra Minimal Decorative Lines */}
      <div className="absolute top-0 left-1/2 -ml-px w-px h-32 bg-gradient-to-b from-transparent to-red-600/50"></div>
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#001736] rounded-[3rem] p-16 md:p-32 shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle animated background gradient */}
          <motion.div 
            animate={{ 
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-600/40 via-[#001736] to-[#001736] group-hover:opacity-40 transition-opacity duration-1000"
          />

          <div className="relative z-10 flex flex-col items-center justify-center">
            
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="w-24 h-1 bg-red-600 mb-12 origin-left"
            ></motion.div>
            
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white mb-6 uppercase">
              Start Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">Journey</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-2xl font-light leading-relaxed mb-16 max-w-2xl mx-auto">
              Admissions for the upcoming academic year are now open. Step into a world of excellence and opportunity.
            </p>
            
            <motion.button
              onClick={() => { onNavigate('admission'); window.scrollTo(0, 0); }}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "#dc2626", // red-600
                color: "#ffffff"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="bg-white text-[#001736] px-12 py-5 rounded-full text-sm font-black uppercase tracking-[0.2em] shadow-2xl flex items-center gap-4 border border-transparent"
            >
              Begin Application
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <FaArrowRightLong className="w-5 h-5" />
              </motion.span>
            </motion.button>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
