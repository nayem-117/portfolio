import React from 'react';

const Skills = () => {
  const languages = [
    { name: "C / C++", desc: "Logic & Competitive Programming", level: 90 },
    { name: "Python", desc: "AI, ML & Scripting", level: 90 },
    { name: "Java", desc: "Object-Oriented Programming", level: 85 },
    { name: "JavaScript / React", desc: "Frontend Development", level: 75 },
    { name: "HTML & CSS", desc: "Web Design & Responsive UI", level: 95 },
    { name: "SQL", desc: "Database Management", level: 80 },
  ];

  const coreTech = [
    { name: "Machine Learning", desc: "Deep Learning & Neural Networks", level: 85 },
    { name: "Data Structures", desc: "Algorithms & Problem Solving", level: 90 },
    { name: "Quantum Computing", desc: "Quantum Algorithms & Cryptography", level: 60 },
    { name: "IoT & Networking", desc: "Connected Systems & Security", level: 75 },
    { name: "System Design", desc: "Architecture & Scalability", level: 70 },
  ];

  const tools = [
    { name: "Codeforces", icon: "🏆", color: "hover:bg-[#E86A58]" },
    { name: "GitHub", icon: "🐙", color: "hover:bg-[#1A1A1A]" },
    { name: "VS Code", icon: "💻", color: "hover:bg-[#007ACC]" },
    { name: "Google Colab", icon: "☁️", color: "hover:bg-[#F9AB00]" },
    { name: "Linux / Bash", icon: "🐧", color: "hover:bg-[#333333]" },
    { name: "Figma", icon: "🎨", color: "hover:bg-[#F24E1E]" },
    { name: "Git", icon: "🔧", color: "hover:bg-[#F05032]" },
    { name: "Postman", icon: "🚀", color: "hover:bg-[#FF6C37]" },
  ];

  return (
    <section id="skills" className="py-32 px-6 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#2C5F57]/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/4"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#E86A58]/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/4"></div>
      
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
            <span className="text-sm text-[#2C5F57] font-medium tracking-wide uppercase">My Arsenal</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-4 tracking-tight">
            Technical <span className="text-[#2C5F57] relative inline-block">
              Proficiency
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E86A58]/20" viewBox="0 0 200 9" fill="none">
                <path d="M2.00025 6.99997C25.7501 2.99999 83.2344 -3.10684 198.001 6.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Technologies I wield to transform ideas into reality
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Languages & Web - Large Card */}
          <div className="group bg-[#F9F8F4] p-8 md:p-10 rounded-3xl hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-[#2C5F57]/20" data-aos="fade-right">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#2C5F57] rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:rotate-6 transition-transform duration-300">💻</div>
                <div>
                  <span className="text-xs text-[#E86A58] font-bold uppercase tracking-wider">01</span>
                  <h3 className="text-2xl font-bold text-[#1A1A1A]">Languages & Web</h3>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-[#2C5F57]/20 flex items-center justify-center text-[#2C5F57] group-hover:bg-[#2C5F57] group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
            </div>
            
            <div className="space-y-5">
              {languages.map((skill, index) => (
                <div key={index} className="group/skill">
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <span className="font-bold text-[#1A1A1A] text-sm">{skill.name}</span>
                      <span className="text-gray-400 text-xs ml-2">{skill.desc}</span>
                    </div>
                    <span className="text-[#2C5F57] font-bold text-lg">{skill.level}%</span>
                  </div>
                  <div className="h-3 w-full bg-white rounded-full overflow-hidden shadow-inner">
                    <div 
                      className="h-full bg-gradient-to-r from-[#2C5F57] to-[#4CA193] rounded-full transition-all duration-1000 ease-out relative"
                      style={{ width: `${skill.level}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core & AI - Large Card */}
          <div className="group bg-[#F9F8F4] p-8 md:p-10 rounded-3xl hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-[#E86A58]/20" data-aos="fade-left">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#E86A58] rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:rotate-6 transition-transform duration-300">🧠</div>
                <div>
                  <span className="text-xs text-[#E86A58] font-bold uppercase tracking-wider">02</span>
                  <h3 className="text-2xl font-bold text-[#1A1A1A]">Core & AI</h3>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-[#E86A58]/20 flex items-center justify-center text-[#E86A58] group-hover:bg-[#E86A58] group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>
            
            <div className="space-y-5">
              {coreTech.map((skill, index) => (
                <div key={index} className="group/skill">
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <span className="font-bold text-[#1A1A1A] text-sm">{skill.name}</span>
                      <span className="text-gray-400 text-xs ml-2">{skill.desc}</span>
                    </div>
                    <span className="text-[#E86A58] font-bold text-lg">{skill.level}%</span>
                  </div>
                  <div className="h-3 w-full bg-white rounded-full overflow-hidden shadow-inner">
                    <div 
                      className="h-full bg-gradient-to-r from-[#E86A58] to-[#FF9F89] rounded-full transition-all duration-1000 ease-out relative"
                      style={{ width: `${skill.level}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Tools Section - Full Width */}
        <div className="bg-[#1A1A1A] p-8 md:p-12 rounded-3xl relative overflow-hidden" data-aos="fade-up">
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2C5F57]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#E86A58]/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl backdrop-blur-sm">🛠️</div>
                <div>
                  <span className="text-xs text-[#E86A58] font-bold uppercase tracking-wider">03</span>
                  <h3 className="text-2xl font-bold text-white">Productivity Stack</h3>
                </div>
              </div>
              <p className="text-gray-400 text-sm max-w-md">Tools I use daily to build, deploy, and optimize solutions</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {tools.map((tool, index) => (
                <div 
                  key={index} 
                  className={`group bg-white/5 backdrop-blur-sm p-4 rounded-2xl flex flex-col items-center justify-center ${tool.color} hover:text-white transition-all duration-300 cursor-default border border-white/10 hover:border-transparent hover:-translate-y-2 hover:shadow-xl`}
                  data-aos="zoom-in"
                  data-aos-delay={index * 50}
                >
                  <div className="text-3xl mb-2 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    {tool.icon}
                  </div>
                  <span className="font-semibold text-gray-300 text-xs text-center group-hover:text-white transition-colors duration-300">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;