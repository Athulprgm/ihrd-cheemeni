import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa6';

const Testimonials = () => {
  const testimonials = [
    { text: "Supportive faculty and an intuitive professional environment where learning is intensely focused.", author: "Arun K.", year: "BSc CS '23" },
    { text: "Helped me build a robust career path. The industry exposure is categorically unmatched in the region.", author: "Priya S.", year: "BCom '21" },
    { text: "One of the absolute best academic experiences. I found my true technical calling right here on campus.", author: "Rahul M.", year: "BSc Electronics '22" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 md:py-32 bg-[#f8fafc] relative overflow-hidden flex flex-col items-center">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-600/[0.03] rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 w-full relative z-10 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-16"
        >
          <div className="flex gap-1 text-red-600 mb-6">
            {[1, 2, 3, 4, 5].map(i => <FaStar key={i} className="w-4 h-4" />)}
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-[#001736] uppercase">Alumni <span className="text-red-600">Voices</span></h2>
        </motion.div>

        <div className="relative min-h-[300px] md:min-h-[260px] w-full flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 mx-auto max-w-3xl bg-white p-10 md:p-14 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col items-center"
            >
              <FaQuoteLeft className="w-12 h-12 text-red-100 absolute top-8 left-8" />
              
              <p className="text-2xl md:text-3xl text-[#001736] font-medium tracking-tight leading-snug mb-8 relative z-10 text-center max-w-2xl px-4 md:px-0">
                "{testimonials[current].text}"
              </p>
              
              <div className="relative z-10 flex flex-col items-center gap-1">
                <span className="text-xs uppercase tracking-widest text-red-600 font-bold mb-1 line-through decoration-red-200">       </span>
                <span className="text-lg font-black text-[#001736] uppercase tracking-wide">{testimonials[current].author}</span>
                <span className="text-sm text-gray-400 font-semibold">{testimonials[current].year}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8 md:mt-12">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                current === idx ? 'bg-red-600 w-12' : 'bg-gray-200 w-4 hover:bg-gray-300'
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
