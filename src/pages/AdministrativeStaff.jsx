import React from 'react';

const StaffCard = ({ name, role, imageUrl }) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer flex flex-col items-center text-center border border-gray-100 hover:border-red-100 transform hover:-translate-y-2">
      {/* Card Image Area with Reduced Height */}
      <div className="w-full h-64 overflow-hidden p-2">
         <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700" 
         />
      </div>
      
      {/* Name and Designation Content - Reduced Padding */}
      <div className="p-6">
        <h3 className="text-xl font-black text-[#001736] uppercase tracking-tighter mb-2 transition-colors group-hover:text-red-600">
           {name}
        </h3>
        <p className="text-xs font-black text-red-600 uppercase tracking-[0.2em] opacity-80">
           {role}
        </p>
      </div>
    </div>
  );
};

const AdministrativeStaff = () => {
  const staffData = [
    { name: "John Doe", role: "HEAD CLERK", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop" },
    { name: "Jane Smith", role: "SENIOR SUPERINTENDENT", imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop" },
    { name: "Alice Johnson", role: "OFFICE ATTENDANT", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop" },
    { name: "Robert Wilson", role: "CLERK", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&auto=format&fit=crop" },
    { name: "Emily Brown", role: "OFFICE ASSISTANT", imageUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=500&auto=format&fit=crop" },
    { name: "Michael Lee", role: "GARDENER", imageUrl: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=500&auto=format&fit=crop" }
  ];

    return (
        <section className="bg-white flex flex-col items-center py-24 px-4 md:px-8 border-t border-gray-100 relative overflow-hidden" id="administrative-staff">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-50 rounded-full blur-[100px] opacity-70 translate-x-1/2 -translate-y-1/2 z-0"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] opacity-70 -translate-x-1/2 translate-y-1/2 z-0"></div>

            <div className="max-w-7xl w-full mx-auto relative z-10">
                {/* Page Header */}
                <header className="mb-20 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-[#001736] tracking-tighter uppercase inline-block relative">
                        Administrative Staff
                        <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-red-600 rounded-full"></span>
                    </h2>
                    <p className="mt-8 text-gray-500 max-w-2xl mx-auto text-lg font-medium">
                        The dedicated team ensuring smooth operations across our campus.
                    </p>
                </header>

                {/* Main Content Area - Grid */}
                <main className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    {staffData.map((staff, index) => (
                      <StaffCard key={index} {...staff} />
                    ))}
                </main>

                {/* Bottom Accent */}
                <div className="mt-24 opacity-20 flex gap-4 justify-center">
                   {[1,2,3,4,5,6].map(i => <div key={i} className={`w-3 h-3 rounded-full ${i % 2 === 0 ? 'bg-red-600' : 'bg-[#001736]'}`}></div>)}
                </div>
            </div>
        </section>
    );
};

export default AdministrativeStaff;
