import React from 'react';
import { motion } from 'framer-motion';

const ValuesWeCherish = () => {
  const values = [
    { title: "Excellence", desc: "Striving for the highest academic and personal standards." },
    { title: "Integrity", desc: "Fostering honesty, moral principles, and truth in all actions." },
    { title: "Compassion", desc: "Cultivating empathy and a spirit of service towards the community." },
    { title: "Innovation", desc: "Encouraging creative thinking and modern problem-solving." },
    { title: "Inclusivity", desc: "Embracing diversity and providing equal opportunities for all." },
    { title: "Sustainability", desc: "Promoting environmentally conscious practices." }
  ];

  return (
    <section id="values" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <header className="mb-20 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-[#001736] tracking-tighter uppercase inline-block relative">
                        Values We Cherish
                        <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-red-600 rounded-full"></span>
                    </h2>
                    <p className="mt-8 text-gray-500 max-w-2xl mx-auto text-lg font-medium">
                        The core principles that guide our academic and cultural endeavors.
                    </p>
                </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:border-red-100 transition-all group"
            >
              <div className="w-12 h-12 bg-blue-50 text-[#001736] rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-xl font-black text-[#001736] mb-3 uppercase tracking-wide group-hover:text-red-600 transition-colors">{v.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesWeCherish;
