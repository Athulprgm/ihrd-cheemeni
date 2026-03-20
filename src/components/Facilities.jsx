import React from 'react';
import { motion } from 'framer-motion';

const Facilities = () => {
  const facilities = [
    { title: "Campus Entrance", img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwer2EQHXjOhYInz4z9TOuq74wk2_2oqm8SFKt5R8yDm1tZGOPsw_rfklCV6U1YJ0B2f2QBpwVB5Ps_tSLiLfd-cj5KQYH9BFgxuAK3hkH8Um_zRfuVXsKRPDtos5wlLtyIKv17Dl=s680-w680-h510-rw" },
    { title: "Main Building", img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepGJAR_5zytyslWh63JZJtC2Zdzf55qN5v1R26CI8Labq9QQqrCHhxKtJ7zVPwo_5z5AnqI48Y5LVlRca6uy0BevMaQ0Oo0XstsOoykT3NtJaeYkhwuxEc8tAVJrEJF24fhKkJ5=s680-w680-h510-rw" },
    { title: "Campus Ground", img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoW6Clz9AP0MmqvEmVLeA1nAjA5E8hkcfOSNVOFg7vuA9zor7wjnajsO9WDYHIwpkXloNlCIjAODeu7DQeM_2ryuZdtIVuLpbWQnGqwd6k8Xf-aGRo_lBX187AWmYt3bOfHa_A2lQ=s680-w680-h510-rw" },
    { title: "Computer Lab", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop" },
    { title: "Central Library", img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop" },
  ];

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 relative">
        <div className="flex flex-col items-center">
          <div className="w-16 h-1 bg-red-600 mb-4"></div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#001736] uppercase">Campus Facilities</h2>
        </div>
      </div>

      {/* Horizontal scroll section */}
      <div className="flex overflow-x-auto pb-10 hide-scroll-bar snap-x snap-mandatory px-6 md:px-0 md:pl-[calc((100vw-1280px)/2)] gap-6 scroll-smooth">
        {facilities.map((fac, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="snap-center shrink-0 min-w-[280px] md:min-w-[360px] aspect-[4/3] rounded-sm overflow-hidden relative group shadow-sm hover:shadow-xl transition-all border border-gray-200"
          >
            <div className="absolute inset-0 bg-[#001736]/60 z-10 opacity-60 group-hover:opacity-80 transition-opacity"></div>
            <img 
              src={fac.img} 
              alt={fac.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
            {/* Red bottom accent */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-red-600 z-30 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>

            <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end">
              <h3 className="text-white text-xl font-bold uppercase tracking-wider">{fac.title}</h3>
              <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </div>
          </motion.div>
        ))}
        {/* Padding element for right space */}
        <div className="shrink-0 w-6 md:w-[calc((100vw-1280px)/2)]"></div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scroll-bar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scroll-bar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
};

export default Facilities;
