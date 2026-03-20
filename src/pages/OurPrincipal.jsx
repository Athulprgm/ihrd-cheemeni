import React from 'react';

const OurPrincipal = () => {
    return (
        <section className="bg-white py-24 px-4 md:px-8 border-t border-gray-100 relative overflow-hidden" id="principal-desk">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
                
                {/* Left Side: Principal's Image with Rounded Beveled Frame */}
                <div className="w-full lg:w-5/12 flex-shrink-0 relative group z-10">
                    <div className="relative z-10 border-4 border-[#001736] rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5]">
                        <img 
                            src="/principal_portrait.png" 
                            alt="Our Principal"
                            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                        />
                    </div>
                    {/* Decorative Blue Box behind the image */}
                    <div className="absolute -inset-4 bg-red-600/10 rounded-[3rem] -z-10 translate-x-4 translate-y-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6 duration-500"></div>
                </div>

                {/* Right Side: Message & Content */}
                <div className="w-full lg:w-7/12 relative z-10">
                    <div className="mb-8">
                        <span className="text-red-600 font-bold text-sm uppercase tracking-widest flex items-center gap-4">
                            <span className="w-12 h-[2px] bg-red-600"></span>
                            Principal's Desk
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-[#001736] mt-6 leading-[1.15] tracking-tighter uppercase">
                            A Few Words From <br /> the Principal
                        </h2>
                    </div>

                    <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                        <p className="font-medium text-gray-800 text-xl border-l-[4px] border-[#001736] pl-6 py-2 bg-gray-50/50 rounded-r-2xl">
                            Welcome to our community where learning becomes a transformational experience through design and innovation.
                        </p>
                        <p>
                            At CAS Cheemeni, we are committed to reimagining the future of education. Our vision is to blend academic rigor with real-world skills, ensuring our graduates are not just ready for careers, but prepared to lead with integrity and social responsibility.
                        </p>

                        {/* Pointed Sections 01, 02 from picture */}
                        <div className="flex flex-col sm:flex-row gap-8 py-8 mt-4 border-t border-gray-100">
                            <div className="flex gap-4 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-red-600/30 transform rotate-3">
                                    01
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">Academic Excellence</h3>
                                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">Nurturing potential through research and innovation.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-[#001736] rounded-lg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-900/30 transform -rotate-3">
                                    02
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">Student Success</h3>
                                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">Holistic development for global competitiveness.</p>
                                </div>
                            </div>
                        </div>

                        {/* Read More Button - Same as picture */}
                        <button className="bg-[#001736] text-white px-8 py-4 rounded-xl font-bold text-sm flex items-center group shadow-xl hover:bg-red-600 transition-colors hover:translate-y-[-2px] duration-300">
                            Read More
                            <svg className="ml-3 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                </div>
                
            </div>
            
            {/* Background elements */}
            <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-red-50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 z-0"></div>
        </section>
    );
};

export default OurPrincipal;
