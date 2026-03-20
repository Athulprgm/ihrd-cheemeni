import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
  const items = [
    { title: "Experienced Faculty", desc: "Learn from industry experts and accomplished academics dedicated to excellence.", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
    { title: "Career-Focused Learning", desc: "Curriculum designed to meet modern workforce demands and technical requirements.", icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
    { title: "Modern Labs & Tech", desc: "State-of-the-art computer labs and electronic facilities for a seamless experience.", icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" },
    { title: "Industry Exposure", desc: "Regular workshops, seminars, and real-world project engagements for practical insight.", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#001736] relative overflow-hidden text-white border-y-8 border-red-600">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600 opacity-10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col items-center mb-16 relative">
          <div className="w-16 h-1 bg-red-600 mb-4"></div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase text-center">
            Why Choose CAS Cheemeni
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 rounded-sm hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="h-12 w-12 bg-red-600 mb-6 flex items-center justify-center rounded-sm">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </div>
              <h3 className="text-lg font-bold tracking-tight mb-3 text-white uppercase">{item.title}</h3>
              <p className="text-[#a0c0e5] text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
