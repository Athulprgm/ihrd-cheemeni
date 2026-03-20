import React from 'react';
import { motion } from 'framer-motion';

const WeAim = () => {
  return (
    <section id="we-aim" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <header className="mb-20 text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-black text-[#001736] tracking-tighter uppercase inline-block relative">
                    We Aim To
                    <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-red-600 rounded-full"></span>
                </h2>
                <p className="mt-8 text-gray-500 max-w-2xl mx-auto md:mx-0 text-lg font-medium">
                    Focusing our resources and passion towards cultivating these core developmental goals.
                </p>
            </header>
            <ul className="space-y-4">
              {[
                "Provide quality education to marginalized sectors.",
                "Foster a culture of continuous learning and research.",
                "Bridge the gap between academia and industry requirements.",
                "Promote sustainable environmental practices on campus."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 text-gray-800 font-bold text-lg">
                  <span className="text-red-600 flex-shrink-0 pt-1">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <div className="w-full md:w-1/2">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop" alt="Aim" className="w-full rounded-3xl shadow-2xl" />
        </div>
      </div>
    </section>
  );
};

export default WeAim;
