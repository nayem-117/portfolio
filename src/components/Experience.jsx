import React from 'react';

const Experience = () => {
  const history = [
    {
      year: "2026 - Present",
      role: "Treasurer",
      org: "Metropolitan University Model United Nations (MUMUN)",
      type: "Work",
      desc: "Managing financial operations and fundraising for the largest MUN conference in Sylhet region."
    },
    {
      year: "2025 - Present",
      role: "Deputy Commandant",
      org: "Metropolitan University Disaster Response Unit (MUDRU)",
      type: "Work",
      desc: "Leading disaster preparedness training and emergency response coordination for campus safety."
    },
    {
      year: "Dec 2024 - Present",
      role: "Research Assistant",
      org: "Centre for Strategy & Policy Innovations (CSPI)",
      type: "Work",
      desc: "Conducting socio-economic research, data analysis, and policy recommendations for various projects."
    },
    {
      year: "Nov 2024",
      role: "Research Paper Author",
      org: "Quantum Networking (IoT Security)",
      type: "Publication",
      desc: "Published paper on implementing QRNG for enhanced IoT security protocols."
    },
    {
      year: "2023 - Present",
      role: "B.Sc. in CSE",
      org: "Metropolitan University, Sylhet",
      type: "Education",
      desc: "Pursuing Computer Science & Engineering with current CGPA of 3.94/4.00."
    },
    {
      year: "2021",
      role: "Higher Secondary (HSC)",
      org: "Bogura Govt. College (GPA 5.00)",
      type: "Education",
      desc: "Completed HSC in Science group with perfect GPA under Rajshahi Board."
    },
    {
      year: "2019",
      role: "Secondary (SSC)",
      org: "Bhawaniganj High School (GPA 5.00)",
      type: "Education",
      desc: "Completed SSC in Science group with perfect GPA under Rajshahi Board."
    },
  ];

  const getTypeStyles = (type) => {
    switch(type) {
      case "Work": 
        return {
          badge: "bg-[#2C5F57] text-white",
          border: "hover:border-[#2C5F57]",
          icon: "💼",
          gradient: "from-[#2C5F57] to-[#4CA193]"
        };
      case "Education": 
        return {
          badge: "bg-[#E86A58] text-white",
          border: "hover:border-[#E86A58]",
          icon: "🎓",
          gradient: "from-[#E86A58] to-[#FF9F89]"
        };
      case "Publication": 
        return {
          badge: "bg-[#1A1A1A] text-white",
          border: "hover:border-[#1A1A1A]",
          icon: "📄",
          gradient: "from-[#1A1A1A] to-[#4A4A4A]"
        };
      default: 
        return {
          badge: "bg-gray-500 text-white",
          border: "hover:border-gray-500",
          icon: "📌",
          gradient: "from-gray-500 to-gray-400"
        };
    }
  };

  return (
    <section id="experience" className="py-32 px-6 bg-[#F9F8F4] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2C5F57]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E86A58]/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(#2C5F57 1px, transparent 1px), linear-gradient(90deg, #2C5F57 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }}></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2C5F57]/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#2C5F57] rounded-full animate-pulse"></span>
            <span className="text-sm text-[#2C5F57] font-medium tracking-wide uppercase">My Track Record</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-4 tracking-tight">
            Journey & <span className="text-[#2C5F57] relative inline-block">
              Experience
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E86A58]/20" viewBox="0 0 200 9" fill="none">
                <path d="M2.00025 6.99997C25.7501 2.99999 83.2344 -3.10684 198.001 6.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            A timeline of my professional growth, academic achievements, and contributions to research and leadership.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#2C5F57] via-[#E86A58] via-[#1A1A1A] to-[#2C5F57] md:-translate-x-1/2 rounded-full"></div>

          {history.map((item, index) => {
            const styles = getTypeStyles(item.type);
            return (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 mb-16 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
                data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 w-10 h-10 -ml-3 md:-ml-5 bg-white rounded-full border-4 border-white shadow-lg z-10 flex items-center justify-center text-lg">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${styles.gradient} flex items-center justify-center text-white text-sm`}>
                    {styles.icon}
                  </div>
                </div>

                {/* Empty Space for alternating layout */}
                <div className="hidden md:block md:w-1/2"></div>

                {/* Content Card */}
                <div className="ml-16 md:ml-0 md:w-1/2">
                  <div className={`group bg-white p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-transparent ${styles.border}`}>
                    
                    {/* Card Header */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className={`text-xs font-bold px-4 py-1.5 rounded-full ${styles.badge} shadow-md`}>
                        {item.type}
                      </span>
                      <div className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {item.year}
                      </div>
                    </div>

                    {/* Role Title */}
                    <h3 className="text-xl md:text-2xl font-bold text-[#1A1A1A] mb-2 group-hover:text-[#2C5F57] transition-colors duration-300">
                      {item.role}
                    </h3>
                    
                    {/* Organization */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className={`w-8 h-1 rounded-full bg-gradient-to-r ${styles.gradient}`}></div>
                      <p className="text-[#E86A58] font-semibold">
                        {item.org}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                      {item.desc}
                    </p>

                    {/* Hover Arrow */}
                    <div className="mt-4 flex items-center gap-2 text-gray-300 group-hover:text-[#2C5F57] transition-colors duration-300">
                      <span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">View Details</span>
                      <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12" data-aos="fade-up">
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#2C5F57] text-white rounded-full font-bold hover:bg-[#1A1A1A] transition-all duration-300 shadow-lg hover:-translate-y-1">
            Let's Work Together
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;