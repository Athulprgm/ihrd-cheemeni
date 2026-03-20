import React from 'react';
import { motion } from 'framer-motion';

const Milestones = () => {
  const milestones = [
    { year: "2000", title: "Foundation", desc: "Established with the vision of providing accessible quality education." },
    { year: "2008", title: "First Graduation", desc: "Our first batch of BSc Computer Science students successfully graduated." },
    { year: "2015", title: "Campus Expansion", desc: "Inaugurated the new state-of-the-art academic block and library." },
    { year: "2020", title: "Digital Integration", desc: "Launched full smart-classrooms and integrated digital learning platforms." },
    { year: "2025", title: "Silver Jubilee", desc: "Celebrating 25 years of excellence in education and community building." }
  ];

  return (
    <section id="milestones" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <header className="mb-20 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-[#001736] tracking-tighter uppercase inline-block relative">
                        Our Milestones
                        <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-red-600 rounded-full"></span>
                    </h2>
                    <p className="mt-8 text-gray-500 max-w-2xl mx-auto text-lg font-medium">
                        A retrospective look at the monumental events shaping our educational legacy.
                    </p>
                </header>
        <div className="relative">
          <div className="absolute left-1/2 -ml-0.5 w-1 h-full bg-gray-100 hidden md:block"></div>
          <div className="space-y-12">
            {milestones.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-5/12"></div>
                <div className="z-20 flex items-center justify-center w-12 h-12 bg-red-600 rounded-full border-4 border-white shadow-xl flex-shrink-0 my-4 md:my-0">
                  <span className="w-3 h-3 bg-white rounded-full"></span>
                </div>
                <div className="w-full md:w-5/12 bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">
                  <span className="text-sm font-black text-red-600 tracking-widest uppercase mb-2 block">{item.year}</span>
                  <h3 className="text-2xl font-black text-[#001736] mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Milestones;
