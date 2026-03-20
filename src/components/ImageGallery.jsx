import React from 'react';
import { motion } from 'framer-motion';

import img1 from '../assets/WhatsApp Image 2026-03-19 at 4.04.19 PM.jpeg';
import img2 from '../assets/WhatsApp Image 2026-03-19 at 4.04.22 PM (1).jpeg';
import img3 from '../assets/WhatsApp Image 2026-03-19 at 4.04.24 PM (1).jpeg';
import img4 from '../assets/WhatsApp Image 2026-03-19 at 4.04.25 PM.jpeg';
import img5 from '../assets/WhatsApp Image 2026-03-19 at 4.04.26 PM.jpeg';
import img6 from '../assets/WhatsApp Image 2026-03-19 at 4.04.27 PM.jpeg';
import img7 from '../assets/WhatsApp Image 2026-03-19 at 4.04.29 PM.jpeg';
import img8 from '../assets/WhatsApp Image 2026-03-19 at 4.04.30 PM.jpeg';

import nss1 from '../assets/WhatsApp Image 2026-03-19 at 4.04.20 PM.jpeg';
import nss2 from '../assets/WhatsApp Image 2026-03-19 at 4.04.21 PM.jpeg';
import nss3 from '../assets/WhatsApp Image 2026-03-19 at 4.04.22 PM.jpeg';
import nss4 from '../assets/WhatsApp Image 2026-03-19 at 4.04.23 PM.jpeg';
import nss5 from '../assets/WhatsApp Image 2026-03-19 at 4.04.24 PM.jpeg';
import nss6 from '../assets/WhatsApp Image 2026-03-19 at 4.04.25 PM (1).jpeg';
import nss7 from '../assets/WhatsApp Image 2026-03-19 at 4.00.41 PM.jpeg';
import nss8 from '../assets/WhatsApp Image 2026-03-19 at 4.00.40 PM.jpeg';

const imagesRow1 = [img1, img2, img3, img4, img5, img6, img7, img8];
const imagesRow2 = [nss1, nss2, nss3, nss4, nss5, nss6, nss7, nss8];

const MarqueeRow = ({ images, reverse = false, speed = 40 }) => {
  return (
    <div className="flex w-full overflow-hidden mt-6 relative items-center">
      {/* Fade masks for smooth entry/exit */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
      
      <motion.div
        initial={{ x: reverse ? "-50%" : "0%" }}
        animate={{ x: reverse ? "0%" : "-50%" }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
        className="flex gap-6 w-max"
      >
        {/* Double the array for seamless infinity loop */}
        {[...images, ...images, ...images].map((src, idx) => (
          <div 
            key={idx} 
            className="w-48 md:w-80 h-36 md:h-64 rounded-2xl md:rounded-3xl overflow-hidden shrink-0 group shadow-md hover:shadow-2xl transition-all duration-500 relative"
          >
            <img 
              src={src} 
              alt="Campus Life" 
              loading="lazy"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-[#001736]/20 group-hover:opacity-0 transition-opacity duration-500"></div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const ImageGallery = () => {
  return (
    <section className="py-16 md:py-32 bg-white overflow-hidden" id="gallery">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <div className="flex gap-2 mb-6">
             <div className="w-8 h-1 bg-red-600"></div>
             <div className="w-2 h-1 bg-gray-300"></div>
             <div className="w-2 h-1 bg-gray-300"></div>
          </div>
          <h2 className="text-2xl md:text-5xl font-black tracking-tighter text-[#001736] uppercase mb-4">
            Vibrant <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">Campus Life</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-xl font-medium max-w-2xl mx-auto px-4 md:px-0">
            A glimpse into the life, culture, programs, and experiences that shape the students at CAS Cheemeni.
          </p>
        </motion.div>
      </div>

      <div className="w-full flex flex-col gap-2">
        <MarqueeRow images={imagesRow1} speed={45} />
        <MarqueeRow images={imagesRow2} reverse={true} speed={55} />
      </div>
    </section>
  );
};

export default ImageGallery;
