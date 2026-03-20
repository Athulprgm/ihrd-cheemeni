import React from 'react';
import { FaFacebookF, FaInstagram, FaPhone, FaEnvelope } from 'react-icons/fa6';

const Footer = ({ onNavigate }) => {
  const handleNavigate = (view, e) => {
    if (onNavigate && view) {
      if (e) e.preventDefault();
      onNavigate(view);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="bg-[#001736] pt-20 pb-10 mt-auto text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-blue-600 to-red-600 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          <div className="md:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
            <button onClick={(e) => handleNavigate('home', e)} className="flex items-center gap-4 mb-8 hover:opacity-80 transition-opacity group">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-xl md:rounded-2xl flex flex-col items-center justify-center border border-red-600/20 group-hover:bg-red-600 group-hover:border-red-600 transition-colors shadow-[0_0_20px_rgba(220,38,38,0.1)] shrink-0">
                <span className="text-[9px] md:text-[11px] font-black text-[#001736] group-hover:text-white leading-none tracking-wider uppercase">CAS</span>
              </div>
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-white uppercase group-hover:text-red-500 transition-colors">IHRD CAS CHEEMENI</h1>
            </button>
            <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed font-medium">
              Empowering students through quality education in IT and Commerce. Affiliated to the University of Kannur. Founded in 2000.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-white/5 text-white flex items-center justify-center hover:bg-red-600 hover:text-white transition-all cursor-pointer rounded-xl md:rounded-2xl border border-white/10 hover:border-red-600 hover:-translate-y-1">
                <FaFacebookF className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-white/5 text-white flex items-center justify-center hover:bg-red-600 hover:text-white transition-all cursor-pointer rounded-xl md:rounded-2xl border border-white/10 hover:border-red-600 hover:-translate-y-1">
                <FaInstagram className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-black text-white mb-6 tracking-widest uppercase text-xs opacity-50">College</h4>
            <ul className="flex flex-col space-y-4 items-center md:items-start">
              {['college', 'academics', 'admission', 'home'].map((view, idx) => (
                <li key={idx}>
                  <button onClick={(e) => handleNavigate(view, e)} className="text-sm font-medium text-gray-400 hover:text-white hover:translate-x-2 transition-all block capitalize">
                    {view === 'college' ? 'About Us' : view === 'home' ? 'Alumni Association' : view}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-black text-white mb-6 tracking-widest uppercase text-xs opacity-50">Support</h4>
            <ul className="flex flex-col space-y-4 items-center md:items-start">
              {['contact', 'support', 'home'].map((view, idx) => (
                <li key={idx}>
                  <button onClick={(e) => handleNavigate(view, e)} className="text-sm font-medium text-gray-400 hover:text-white hover:translate-x-2 transition-all block capitalize">
                    {view === 'home' ? 'Privacy Policy' : view === 'support' ? 'Help Desk' : 'Contact Us'}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-gray-500 font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} IHRD College of Applied Science Cheemeni.<br className="hidden md:block"/> All rights reserved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-xs text-gray-400 font-medium">
            <span className="flex items-center gap-2 hover:text-white transition-colors"><FaPhone className="w-3 h-3 text-red-500" /> 0467-2257541(O)</span>
            <a href="mailto:cascheemeni@ihrd.ac.in" className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><FaEnvelope className="w-3 h-3 text-red-500" /> cascheemeni@ihrd.ac.in</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
