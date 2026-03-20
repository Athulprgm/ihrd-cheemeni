import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaUsers, FaCalendarDay, FaUserGraduate } from 'react-icons/fa6';

const AnimatedCounter = ({ end, duration = 2 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.floor(latest).toLocaleString());
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (inView) {
      const controls = animate(count, end, { 
        duration,
        ease: [0.16, 1, 0.3, 1] 
      });
      return controls.stop;
    }
  }, [inView, end, duration, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const StatCard = ({ icon: Icon, value, suffix, label, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1] 
      }}
      className="group relative flex flex-col items-center p-8 md:p-12 bg-white border border-gray-100 rounded-[2rem] md:rounded-[2.5rem] hover:border-red-100 hover:shadow-2xl transition-all duration-700 overflow-hidden"
    >
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-600/[0.03] rounded-full blur-[40px] group-hover:bg-red-600/10 transition-colors duration-700" />
      
      <motion.div 
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        className="relative mb-6 p-5 bg-gray-50 text-gray-400 rounded-2xl group-hover:bg-red-600 group-hover:text-white transition-all duration-500 ease-out"
      >
        <Icon className="w-8 h-8" />
      </motion.div>
      
      <div className="relative text-center">
        <div className="text-4xl md:text-6xl font-black text-[#001736] tracking-tighter mb-4 flex justify-center items-center">
          <AnimatedCounter end={value} />
          <span className="text-red-600">{suffix}</span>
        </div>
        <div className="w-12 h-0.5 bg-gray-200 mx-auto mb-4 group-hover:bg-red-600 group-hover:w-full transition-all duration-500"></div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
          {label}
        </p>
      </div>
    </motion.div>
  );
};

const Stats = () => {
  const stats = [
    { 
      icon: FaUsers, 
      value: 222, 
      suffix: '+', 
      label: 'Enrolled Trainees' 
    },
    { 
      icon: FaCalendarDay, 
      value: 2000, 
      suffix: '', 
      label: 'Year Established' 
    },
    { 
      icon: FaUserGraduate, 
      value: 6, 
      suffix: '', 
      label: 'Unique Programmes' 
    },
  ];

  return (
    <section className="relative py-16 md:py-32 overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-blue-50 text-[#001736] text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] mb-6 border border-blue-100"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            University Affiliated Institution
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-6xl font-black text-[#001736] mb-6 tracking-tighter uppercase"
          >
            A Heritage of <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">Excellence</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
