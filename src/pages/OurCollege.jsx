import React from 'react';

const OurCollege = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12 relative overflow-hidden" id="our-college">
      <div className="max-w-4xl mx-auto relative z-10">
        <header className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-[#001736] tracking-tighter uppercase inline-block relative">
            Our College
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-red-600 rounded-full"></span>
          </h2>
        </header>
        
        <div className="space-y-8 text-gray-500 font-medium leading-[1.8] text-lg text-justify md:text-left">
          <p>
            The College of Applied Science (CAS), Cheemeni, is a premier institution established by the Institute of Human Resources Development (IHRD), an autonomous educational institution set up by the Government of Kerala. Founded in the year 2000, the college aims to uplift the educational standards of the socio-economically marginalized regions of northern Kerala by offering cutting-edge programs in Information Technology and Commerce.
          </p>
          
          <p>
            Affiliated to the University of Kannur, CAS Cheemeni operates from a lush, sprawling 25-acre green campus located in the serene environment of Pettikundu. Since its inception, the institution has played a pivotal role in democratizing access to modern technological education for countless rural students, transforming an unfamiliar locality into a hub of academic brilliance and professional advancement.
          </p>
          
          <div className="bg-gray-50 p-8 md:p-10 rounded-[2.5rem] border border-gray-100 italic text-base md:text-lg text-[#001736] shadow-sm my-12 relative overflow-hidden group hover:border-red-200 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-red-600/20 transition-colors duration-700"></div>
            <p className="relative z-10 font-black tracking-tight leading-relaxed">
              "We envision an empowered generation of youth, equipped with global competencies and strong ethical foundations, ready to navigate the technological complexities of the 21st century."
            </p>
          </div>

          <p>
            Boasting a dedicated faculty, state-of-the-art computer labs, and an expanding library, the college constantly strives for excellence. Our active academic atmosphere is supplemented by various student organizations, notably the National Service Scheme (NSS) and vibrant student chapters, ensuring the holistic development of our graduates into responsible, forward-thinking professionals.
          </p>

          <p className="pt-8 mt-12 border-t border-gray-100 font-black text-[#001736] text-sm uppercase tracking-[0.2em] text-center">
            Established on 2000 • Managed by IHRD Kerala
          </p>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-red-50 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
    </section>
  );
};

export default OurCollege;
