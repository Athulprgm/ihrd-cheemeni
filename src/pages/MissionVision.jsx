import React from 'react';

const CardIcon = ({ type }) => {
  const icons = {
    mission: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 text-white">
        <path d="M17 18a5 5 0 0 0-10 0" /><line x1="12" y1="2" x2="12" y2="4" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="4.22" x2="19.78" y2="5.64" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><circle cx="12" cy="13" r="4" />
      </svg>
    ),
    vision: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 text-white">
        <circle cx="12" cy="12" r="3" /><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      </svg>
    ),
    value: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 text-white">
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" /><path d="M12 7v5l3 3" />
      </svg>
    ),
    goals: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 text-white">
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
      </svg>
    )
  };
  return icons[type] || icons.mission;
};

const InfographicCard = ({ number, title, text, type, color, arrowColor }) => {
  const fillClass = arrowColor.replace('bg-', 'fill-');
  const textClass = arrowColor.replace('bg-', 'text-');

  return (
    <div className="relative group flex flex-col items-center w-full max-w-[280px] mx-auto">
      {/* Icon Section with Swoosh Arrow - Size reverted to Step 126 */}
      <div className="relative z-20 mb-[-40px]">
        {/* Colorful Circle - Reverted to w-28 h-28 */}
        <div className={`w-28 h-28 rounded-full shadow-2xl flex items-center justify-center border-4 border-white ${color} relative z-10 transition-transform group-hover:scale-105 duration-300`}>
           <CardIcon type={type} />
        </div>
        
        {/* Swoosh Arrow (pointing right) */}
        {number !== "04" && (
            <div className="absolute top-1/2 left-[70%] -translate-y-1/2 w-32 xl:w-48 z-0 pointer-events-none hidden xl:block">
               <div className={`h-4 w-full rounded-full ${arrowColor} relative opacity-80 shadow-sm`}>
                    <div className={`absolute -right-2 top-1/2 -translate-y-1/2 border-l-[16px] border-l-current border-y-[12px] border-y-transparent ${textClass}`}></div>
               </div>
            </div>
        )}
      </div>

      {/* Main Card Body - Reverted to Step 126 padding/size */}
      <div className="bg-white rounded-[2rem] shadow-xl w-full pt-16 pb-8 px-6 text-center border border-gray-100 flex-grow hover:shadow-2xl transition-shadow duration-300">
        <p className={`text-[10px] font-black tracking-[0.2em] mb-2 uppercase ${textClass}`}>STRATEGY</p>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
        <p className="text-xs text-gray-500 leading-relaxed">
          {text}
        </p>
      </div>

      {/* Bottom Number Tab (Pentagon shape) - Reverted to Step 126 size */}
      <div className="relative w-full flex justify-center mt-[-15px] z-10">
        <div className="w-32 h-20 relative flex items-center justify-center">
            <svg viewBox="0 0 100 60" className="absolute inset-0 w-full h-full drop-shadow-md">
                <path d="M0,0 L100,0 L100,40 L50,60 L0,40 Z" className={fillClass} />
            </svg>
            <span className="relative z-20 text-white font-black text-xl italic tracking-tighter pt-2">{number}</span>
        </div>
      </div>
    </div>
  );
};

const MissionVision = () => {
    const cards = [
        {
            number: "01",
            title: "Mission",
            type: "mission",
            color: "bg-gradient-to-br from-[#001736] to-blue-900",
            arrowColor: "bg-[#001736]",
            text: "Empowering minds through values and quality education to create impactful global citizens with character and social ethics."
        },
        {
            number: "02",
            title: "Vision",
            type: "vision",
            color: "bg-gradient-to-br from-red-600 to-red-800",
            arrowColor: "bg-red-600",
            text: "To be a lighthouse of knowledge, fostering innovation and inspiring students to lead with excellence and integrity."
        },
        {
            number: "03",
            title: "Value",
            type: "value",
            color: "bg-gradient-to-br from-blue-500 to-blue-700",
            arrowColor: "bg-blue-600",
            text: "Upholding integrity, empathy, and social responsibility in every academic and extracurricular pursuit."
        },
        {
            number: "04",
            title: "Goals",
            type: "goals",
            color: "bg-gradient-to-br from-red-500 to-red-700",
            arrowColor: "bg-red-500",
            text: "Achieving academic excellence, 100% placement, and establishing global research partnerships."
        }
    ];

    return (
        <section className="bg-[#f8fafc] py-24 px-4 md:px-8 border-t border-gray-100" id="mission-vision">
            <div className="max-w-7xl mx-auto">
                <header className="mb-20 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-[#001736] tracking-tighter uppercase inline-block relative">
                        Strategic Vision
                        <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-red-600 rounded-full"></span>
                    </h2>
                    <p className="mt-8 text-gray-500 max-w-2xl mx-auto text-lg font-medium">
                        Our guiding principles and aspirations designed to foster academic excellence and character building.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-y-24 gap-x-6 items-stretch w-full">
                    {cards.map((card) => (
                        <InfographicCard key={card.number} {...card} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MissionVision;
