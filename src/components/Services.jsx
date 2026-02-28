import React from 'react';

const Services = () => {
  const expertise = [
    { 
      title: "Machine Learning", 
      desc: "Building predictive models using Scikit-learn, TensorFlow, and Python for real-world applications.",
      icon: "🤖",
      color: "from-[#2C5F57] to-[#4CA193]"
    },
    { 
      title: "Research & Analysis", 
      desc: "Data-driven anthropological and scientific research with statistical modeling and visualization.",
      icon: "📊",
      color: "from-[#E86A58] to-[#FF9F89]"
    },
    { 
      title: "Web Development", 
      desc: "Creating modern, responsive frontends with React, Tailwind CSS, and best SEO practices.",
      icon: "💻",
      color: "from-[#2C5F57] to-[#4CA193]"
    },
    { 
      title: "Quantum Physics", 
      desc: "Interdisciplinary study combining Quantum Mechanics & Computer Science for future tech.",
      icon: "⚛️",
      color: "from-[#E86A58] to-[#FF9F89]"
    },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#2C5F57]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#E86A58]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-[#2C5F57] font-medium tracking-wider uppercase text-sm">What I Offer</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mt-3 mb-4">
            Areas of <span className="text-[#2C5F57]">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-[#E86A58] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            I help solve complex problems using code and data. My passion lies in finding patterns in data and applying AI to real-world scenarios.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((item, index) => (
            <div 
              key={index} 
              className="group relative bg-[#F9F8F4] p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 overflow-hidden"
              data-aos="fade-up" 
              data-aos-delay={index * 100}
            >
              {/* Hover Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3 group-hover:text-white transition-colors duration-300">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                  {item.desc}
                </p>
                
                {/* Arrow */}
                <div className="mt-6 flex items-center gap-2 text-[#2C5F57] group-hover:text-white transition-colors duration-300">
                  <span className="text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn More</span>
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;