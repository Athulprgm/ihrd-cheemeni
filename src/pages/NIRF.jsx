import React from 'react';
import { motion } from 'framer-motion';
import { FaFilePdf, FaDownload } from 'react-icons/fa6';

const NIRF = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] pt-[120px]">
      {/* Hero Section */}
      <section className="relative w-full bg-[#001736] py-20 px-6 md:px-12 overflow-hidden text-center">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tight uppercase"
          >
            N I R <span className="text-red-500">F</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-blue-200 text-lg md:text-xl font-medium max-w-2xl mx-auto"
          >
            National Institutional Ranking Framework
          </motion.p>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-[150px] opacity-20 -translate-y-1/2"></div>
      </section>

      {/* Content Section */}
      <div className="flex-1 w-full max-w-5xl mx-auto py-16 px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-2xl border border-gray-100"
        >
          <h2 className="text-2xl md:text-3xl font-black text-[#001736] tracking-tighter uppercase mb-10 pl-4 border-l-4 border-red-600">NIRF Documents & Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[2024, 2023, 2022].map((year) => (
              <div key={year} className="flex items-center justify-between p-6 bg-gray-50 hover:bg-white rounded-[2rem] border border-gray-200 hover:border-red-500 hover:shadow-xl transition-all duration-300 group cursor-pointer hover:-translate-y-1">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors shadow-inner">
                    <FaFilePdf className="w-7 h-7" />
                  </div>
                  <div className="text-left">
                    <div className="font-black text-[#001736] text-lg tracking-tight group-hover:text-red-600 transition-colors">NIRF Report {year}</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-1">PDF Document</div>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-gray-400 font-black uppercase text-xs tracking-widest group-hover:text-red-500 transition-colors">
                  <span>Download</span>
                  <FaDownload className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NIRF;
