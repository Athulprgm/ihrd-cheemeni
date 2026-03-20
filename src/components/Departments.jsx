import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaCalculator, FaBriefcase, FaDatabase, FaChartLine, FaMicrochip, FaArrowRightLong } from 'react-icons/fa6';

const courses = [
  {
    title: "B.Sc Computer Science",
    category: "Undergraduate",
    icon: FaLaptopCode,
    description: "Build a strong foundation in software development, algorithms, and computational theory.",
    features: ["Programming", "DS & Algorithms", "OS"],
  },
  {
    title: "BCA",
    category: "Undergraduate",
    icon: FaMicrochip,
    description: "Master modern application development, web technologies, and database management.",
    features: ["App Dev", "Web Tech", "Database"],
  },
  {
    title: "B.Com Computer Application",
    category: "Undergraduate",
    icon: FaCalculator,
    description: "The perfect blend of commerce principles and modern computer applications.",
    features: ["E-Commerce", "Tally", "IT in Business"],
  },
  {
    title: "B.Com Co-operation",
    category: "Undergraduate",
    icon: FaBriefcase,
    description: "Specialize in cooperative management, banking, and business organization.",
    features: ["Co-op Law", "Banking", "Management"],
  },
  {
    title: "M.Sc Computer Science",
    category: "Postgraduate",
    icon: FaDatabase,
    description: "Advanced study in artificial intelligence, networking, and high-performance computing.",
    features: ["A.I.", "Networking", "Big Data"],
  },
  {
    title: "M.Com Finance",
    category: "Postgraduate",
    icon: FaChartLine,
    description: "Advanced financial analysis, strategic management, and global accounting standards.",
    features: ["Fin-Analysis", "Taxation", "Investment"],
  }
];

const CourseCard = ({ course, index }) => {
  const Icon = course.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-white rounded-[2.5rem] p-10 border border-gray-100 hover:border-red-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>

      <div className="mb-8 flex justify-between items-start">
        <div className="w-16 h-16 rounded-2xl bg-[#f8fafc] text-[#001736] flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors duration-500 shadow-sm">
          <Icon className="w-7 h-7" />
        </div>
        <span className="px-3 py-1.5 rounded-full bg-blue-50 text-[#001736] text-[10px] font-black uppercase tracking-[0.2em]">
          {course.category}
        </span>
      </div>

      <h3 className="text-2xl font-black text-[#001736] mb-4 leading-tight group-hover:text-red-600 transition-colors uppercase tracking-tight">
        {course.title}
      </h3>

      <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 flex-grow">
        {course.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {course.features.map((feature, i) => (
          <span key={i} className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-100 group-hover:border-red-100 transition-colors">
            {feature}
          </span>
        ))}
      </div>

      <div className="relative pt-6 border-t border-gray-100 mt-auto">
        <button className="flex items-center gap-3 text-[#001736] text-xs font-black uppercase tracking-[0.2em] group-hover:gap-5 group-hover:text-red-600 transition-all duration-300">
          Program Details <FaArrowRightLong className="w-4 h-4" />
        </button>
      </div>

      <div className="absolute -right-20 -bottom-20 w-40 h-40 bg-red-600/[0.03] rounded-full blur-[60px] group-hover:bg-red-600/10 transition-colors duration-500 pointer-events-none" />
    </motion.div>
  );
};

const Departments = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#f8fafc]" id="academics">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/[0.02] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#001736]/[0.02] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col text-center items-center justify-center mb-20">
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
            Academic Excellence
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-[#001736] leading-[1.1] mb-6 tracking-tighter uppercase"
          >
             Programs for <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">Global Success</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg md:text-xl font-medium max-w-2xl"
          >
            Explore our specialized departments designed to bridge the gap between academic theory and industry reality.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={index} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departments;
