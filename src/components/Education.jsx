import React from 'react';

const Education = () => {
  return (
    <section id="education" className="py-32 px-6 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2C5F57]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E86A58]/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(#2C5F57 1px, transparent 1px), linear-gradient(90deg, #2C5F57 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }}></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2C5F57]/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#2C5F57] rounded-full animate-pulse"></span>
            <span className="text-sm text-[#2C5F57] font-medium tracking-wide uppercase">Academic Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-4 tracking-tight">
            Education & <span className="text-[#2C5F57] relative inline-block">
              Achievements
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E86A58]/20" viewBox="0 0 200 9" fill="none">
                <path d="M2.00025 6.99997C25.7501 2.99999 83.2344 -3.10684 198.001 6.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            A foundation of academic excellence, scholarships, and leadership that shapes my approach to research and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Education Timeline - 7 cols */}
          <div className="lg:col-span-7 space-y-6" data-aos="fade-right">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#2C5F57] rounded-2xl flex items-center justify-center text-2xl shadow-lg">🎓</div>
              <div>
                <span className="text-xs text-[#E86A58] font-bold uppercase tracking-wider">01</span>
                <h3 className="text-2xl font-bold text-[#1A1A1A]">Academic Qualifications</h3>
              </div>
            </div>

            {/* Timeline Line */}
            <div className="relative pl-8 border-l-2 border-[#2C5F57]/20 space-y-8">
              
              {/* BSc - Current */}
              <div className="group relative">
                <div className="absolute -left-[41px] w-5 h-5 bg-[#2C5F57] rounded-full border-4 border-white shadow-md"></div>
                <div className="bg-[#F9F8F4] p-6 md:p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-transparent hover:border-[#2C5F57]/20">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-4 py-1.5 bg-[#2C5F57] text-white text-xs font-bold rounded-full">Currently Pursuing</span>
                    <span className="text-sm text-gray-400 font-medium">2023 - Present</span>
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold text-[#1A1A1A] mb-2 group-hover:text-[#2C5F57] transition-colors">
                    B.Sc. in Computer Science & Engineering
                  </h4>
                  <p className="text-[#E86A58] font-semibold mb-4">Metropolitan University, Sylhet</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-white px-6 py-3 rounded-2xl shadow-sm">
                      <span className="text-3xl font-bold text-[#2C5F57]">3.94</span>
                      <span className="text-gray-400 text-sm ml-1">/ 4.00</span>
                    </div>
                    <div className="text-sm text-gray-500">
                      <p className="font-semibold text-[#1A1A1A]">Current CGPA</p>
                      <p>Dean's List Honoree</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* HSC */}
              <div className="group relative">
                <div className="absolute -left-[41px] w-5 h-5 bg-[#E86A58] rounded-full border-4 border-white shadow-md"></div>
                <div className="bg-[#F9F8F4] p-6 rounded-3xl hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-4 py-1.5 bg-[#E86A58]/10 text-[#E86A58] text-xs font-bold rounded-full">Completed</span>
                    <span className="text-sm text-gray-400 font-medium">2021</span>
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-[#1A1A1A] mb-1 group-hover:text-[#E86A58] transition-colors">
                    Higher Secondary Certificate (HSC)
                  </h4>
                  <p className="text-gray-600 font-medium mb-3">Bogura Government College</p>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-[#E86A58]">5.00</span>
                    <span className="text-gray-400 text-sm">/ 5.00 GPA</span>
                    <span className="text-gray-400 text-sm">• Science Group</span>
                  </div>
                </div>
              </div>

              {/* SSC */}
              <div className="group relative">
                <div className="absolute -left-[41px] w-5 h-5 bg-gray-300 rounded-full border-4 border-white shadow-md"></div>
                <div className="bg-[#F9F8F4] p-6 rounded-3xl hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-4 py-1.5 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">Completed</span>
                    <span className="text-sm text-gray-400 font-medium">2019</span>
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-[#1A1A1A] mb-1">
                    Secondary School Certificate (SSC)
                  </h4>
                  <p className="text-gray-600 font-medium mb-3">Bhawaniganj High School, Bogura</p>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-[#1A1A1A]">5.00</span>
                    <span className="text-gray-400 text-sm">/ 5.00 GPA</span>
                    <span className="text-gray-400 text-sm">• Rajshahi Board</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Achievements - 5 cols */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-left">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#E86A58] rounded-2xl flex items-center justify-center text-2xl shadow-lg">🏆</div>
              <div>
                <span className="text-xs text-[#E86A58] font-bold uppercase tracking-wider">02</span>
                <h3 className="text-2xl font-bold text-[#1A1A1A]">Honors & Awards</h3>
              </div>
            </div>

            {/* Scholarships Card */}
            <div className="group bg-gradient-to-br from-[#2C5F57] to-[#1A4A43] p-6 md:p-8 rounded-3xl text-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl backdrop-blur-sm">🎖️</div>
                <h4 className="text-xl font-bold">Scholarships</h4>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl hover:bg-white/20 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-[#E86A58] text-xs font-bold rounded">2026</span>
                    <p className="font-bold">Chairman's Scholarship</p>
                  </div>
                  <p className="text-white/70 text-sm">Academic Excellence Award</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl hover:bg-white/20 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-[#E86A58] text-xs font-bold rounded">2025</span>
                    <p className="font-bold">Vice Chancellor's Scholarship</p>
                  </div>
                  <p className="text-white/70 text-sm">Academic Excellence Award</p>
                </div>
              </div>
            </div>

            {/* Competition Card */}
            <div className="group bg-[#F9F8F4] p-6 rounded-3xl hover:shadow-xl transition-all duration-500 border border-transparent hover:border-[#E86A58]/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#E86A58]/10 rounded-xl flex items-center justify-center text-2xl group-hover:bg-[#E86A58] group-hover:text-white transition-colors">🥇</div>
                <h4 className="text-lg font-bold text-[#1A1A1A]">Competitions</h4>
              </div>
              
              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-[#2C5F57]/10 text-[#2C5F57] text-xs font-bold rounded">National</span>
                </div>
                <p className="font-bold text-[#1A1A1A]">Finalist, ICT Olympiad</p>
                <p className="text-gray-500 text-sm">Season 2</p>
              </div>
            </div>

            {/* Leadership Card */}
            <div className="group bg-[#F9F8F4] p-6 rounded-3xl hover:shadow-xl transition-all duration-500 border border-transparent hover:border-[#2C5F57]/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#2C5F57]/10 rounded-xl flex items-center justify-center text-2xl group-hover:bg-[#2C5F57] group-hover:text-white transition-colors">👑</div>
                <h4 className="text-lg font-bold text-[#1A1A1A]">Leadership</h4>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-2xl">💰</span>
                  <div>
                    <p className="font-bold text-[#1A1A1A] text-sm">Treasurer</p>
                    <p className="text-gray-500 text-xs">MUMUN 2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-2xl">🚨</span>
                  <div>
                    <p className="font-bold text-[#1A1A1A] text-sm">Deputy Commandant</p>
                    <p className="text-gray-500 text-xs">MUDRU 2025</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="bg-[#E86A58]/10 p-6 rounded-3xl border border-[#E86A58]/20">
              <p className="text-[#E86A58] font-medium text-sm italic text-center leading-relaxed">
                "Excellence or Success is not a destination, but a continuous journey of learning and growth."
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;