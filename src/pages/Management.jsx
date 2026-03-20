import React from 'react';
import { motion } from 'framer-motion';

const Management = () => {
  return (
    <section id="management" className="py-24 bg-[#001736] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <header className="mb-20 text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase inline-block relative">
                Management
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-red-600 rounded-full"></span>
            </h2>
            <p className="mt-8 text-blue-200 max-w-2xl mx-auto text-lg font-medium">
                The leadership driving our institution towards continuous growth.
            </p>
        </header>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 mb-12 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col md:flex-row gap-12 items-center text-center md:text-left">
            <div className="w-48 h-48 bg-blue-900 rounded-full overflow-hidden border-4 border-red-500 shadow-[0_0_30px_rgba(220,38,38,0.3)] shrink-0 group">
               <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop" alt="Management" className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 hover:scale-105" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-2">Director, IHRD</h3>
              <span className="text-red-400 font-black tracking-[0.2em] uppercase text-xs block mb-6">Government of Kerala</span>
              <p className="text-blue-100 text-lg leading-relaxed font-medium">
                The Institute of Human Resources Development (IHRD) is an autonomous educational institution established by the Government of Kerala. Dedicated to scientific and technological advancement, the management ensures that CAS Cheemeni provides cutting edge infrastructure and a robust academic environment for its students.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Management;
