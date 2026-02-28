import React, { useState } from 'react';

const Projects = () => {
  const [showClassifiedModal, setShowClassifiedModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const ongoingProjects = [
    {
      title: "Ghashful Socio-Economic Analysis",
      desc: "CSPI Research Assistant: Analyzing anthropological patterns in Sylhet using Python statistical models, survey data processing, and geospatial visualization.",
      longDesc: "This comprehensive research initiative focuses on understanding the socio-economic dynamics of rural communities in Sylhet. Using advanced statistical modeling, geospatial analysis, and machine learning techniques, we are identifying key patterns in livelihood strategies, resource distribution, and community resilience. The project involves extensive field surveys, data collection from 500+ households, and collaborative analysis with local stakeholders.",
      tags: ["Research", "Data Analysis", "Python", "Geospatial", "CSPI"],
      icon: "🔬",
      color: "from-[#E86A58] to-[#F4A261]",
      progress: 90,
      expectedCompletion: "Early 2026 (January - April)",
      status: "Data Analysis Phase"
    },
    {
      title: "Student Health Policy Research",
      desc: "Comprehensive health policy analysis based on survey data from 500+ students, applying statistical tests and delivering data-driven recommendations.",
      longDesc: "An ongoing research initiative to develop evidence-based health policies for university students. The study encompasses mental health assessment, healthcare accessibility analysis, and policy framework development. Currently in the statistical analysis phase with preliminary findings indicating significant gaps in mental health support services.",
      tags: ["Healthcare", "Statistics", "Policy Research", "Data Analysis"],
      icon: "🏥",
      color: "from-[#2C5F57] to-[#4CA193]",
      progress: 45,
      expectedCompletion: "Mid 2026 (May - August)",
      status: "Survey Analysis Phase"
    },
    // 👇 EKHANE NOTUN 2 TA ADD KORO
    {
      title: "Energy Optimization & Smart Grid",
      desc: "Short-term Residential Energy Load Forecasting using Hybrid LSTM-GRU Model for Smart Grid Optimization in Bangladesh.",
      longDesc: "Bangladesh faces significant challenges with load shedding and energy wastage. This research addresses the critical gap in power grid forecasting - knowing exactly how many megawatts Dhaka city will need in the next hour. Using Deep Learning (LSTM/GRU) and Time-Series Analysis instead of traditional Machine Learning, this model demonstrates how 5-10% energy savings are achievable through accurate load forecasting. Dataset sourced from UCI Repository Smart Home Energy Data.",
      tags: ["Deep Learning", "LSTM", "GRU", "Energy", "Smart Grid", "Python"],
      icon: "⚡",
      color: "from-[#F59E0B] to-[#FBBF24]",
      progress: 30,
      expectedCompletion: "End of 2026 (September - December)",
      status: "Model Development Phase"
    },
    {
      title: "Tea Garden Workers Research",
      desc: "Investigating wage patterns and age-based discrimination among tea garden workers in Bangladesh.",
      longDesc: "A socio-economic research project examining the living conditions, wage structures, and age discrimination faced by tea garden workers in Bangladesh. The study collects primary data from Sylhet and Chattogram tea estates to analyze wage gaps, working conditions, and discriminatory practices based on age. This research aims to provide evidence-based recommendations for policy reforms to ensure fair wages and eliminate age-based discrimination in the tea industry.",
      tags: ["Social Research", "Labor Rights", "Policy", "Data Analysis", "SPSS"],
      icon: "🍃",
      color: "from-[#059669] to-[#10B981]",
      progress: 20,
      expectedCompletion: "Early 2027 (January - April)",
      status: "Data Collection Phase"
    }
  ];

  const completedProjects = [
    {
      title: "Earthquake Prediction ML Model",
      desc: "Random Forest classifier on Kaggle dataset achieved 92% accuracy via feature engineering, cross-validation, and hyperparameter tuning with GridSearchCV.",
      tags: ["Machine Learning", "Python", "Scikit-learn", "Pandas"],
      link: "https://github.com/nayem-117/Earthquake-Prediction-ML",
      icon: "🌍",
      color: "from-[#2C5F57] to-[#4CA193]",
      featured: true
    },
    {
      title: "University Club Management System",
      desc: "Full-stack PHP app with JWT authentication, Tailwind UI, MySQL CRUD operations, admin dashboard, member registration, and event management system.",
      tags: ["PHP", "MySQL", "Tailwind CSS", "Authentication"],
      link: "https://github.com/nayem-117/University-Club-Management",
      icon: "🏛️",
      color: "from-[#E86A58] to-[#FF9F89]",
      featured: false
    },
    {
      title: "Quantum Networking Research Paper",
      desc: "Co-authored paper on IoT security using Quantum Random Number Generators (QRNG). Implemented hybrid classical-quantum encryption protocols. Published Nov 2024.",
      tags: ["Research", "Quantum Computing", "IoT Security"],
      link: "https://docs.google.com/document/d/1_1iCLnosklPDLE9VQtnNE5Y7AAzyraQ1_-mncziA0w4/edit?usp=sharing",
      icon: "📚",
      color: "from-[#2C5F57] to-[#1A4A43]",
      featured: true
    },
    {
      title: "Pac Man Game",
      desc: "Java Swing/AWT Pac-Man clone with OOP design, real-time rendering, ghost AI, collision detection, tile-based maze, and high-score system.",
      tags: ["Java", "OOP", "Swing/AWT", "Game Dev"],
      link: "https://github.com/nayem-117/PacMan-Java-Game",
      icon: "🎮",
      color: "from-[#E86A58] to-[#FF9F89]",
      featured: false
    }
  ];

  const featuredCompleted = completedProjects.filter(p => p.featured);
  const otherCompleted = completedProjects.filter(p => !p.featured);

  const handleClassifiedClick = (project) => {
    setSelectedProject(project);
    setShowClassifiedModal(true);
  };

  return (
    <section id="projects" className="py-32 px-6 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#2C5F57]/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/4"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#E86A58]/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/4"></div>
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(#2C5F57 1px, transparent 1px), linear-gradient(90deg, #2C5F57 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }}></div>

      <div className="container mx-auto max-w-7xl relative z-10">

        {/* Section Header */}
        <div className="text-center mb-20" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2C5F57]/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#2C5F57] rounded-full animate-pulse"></span>
            <span className="text-sm text-[#2C5F57] font-medium tracking-wide uppercase">My Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-4 tracking-tight">
            Research & <span className="text-[#2C5F57] relative inline-block">
              Projects
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E86A58]/20" viewBox="0 0 200 9" fill="none">
                <path d="M2.00025 6.99997C25.7501 2.99999 83.2344 -3.10684 198.001 6.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            From ongoing research initiatives to completed developments, exploring the intersection of technology and impact.
          </p>
        </div>

        {/* 🔥 ONGOING PROJECTS SECTION - NEW 🔥 */}
        <div className="mb-24" data-aos="fade-up">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 bg-gradient-to-br from-[#E86A58] to-[#F4A261] rounded-2xl flex items-center justify-center text-2xl shadow-lg animate-pulse">
              🔄
            </div>
            <div>
              <span className="text-xs text-[#E86A58] font-bold uppercase tracking-wider">Active Research</span>
              <h3 className="text-3xl font-bold text-[#1A1A1A]">Ongoing Projects</h3>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-[#E86A58]/30 to-transparent ml-6"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ongoingProjects.map((project, index) => (
              <div
                key={index}
                className="group relative bg-[#F9F8F4] rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 border-[#E86A58]/20 hover:border-[#E86A58]"
              >
                {/* Animated Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#E86A58]/5 via-transparent to-[#E86A58]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Header */}
                <div className={`h-28 bg-gradient-to-r ${project.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>

                  {/* Progress Ring */}
                  <div className="absolute top-4 right-4">
                    <div className="relative w-16 h-16">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/20" />
                        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent"
                          strokeDasharray={175.93}
                          strokeDashoffset={175.93 - (175.93 * project.progress) / 100}
                          className="text-white transition-all duration-1000" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                        {project.progress}%
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-6 flex items-center gap-3">
                    <div className="text-5xl filter drop-shadow-lg">{project.icon}</div>
                    <div>
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                        LIVE
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 relative">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-[#E86A58]/10 text-[#E86A58] text-xs font-bold rounded-full">
                      {project.status}
                    </span>
                    <span className="text-xs text-gray-400">Expected: {project.expectedCompletion}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#E86A58] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-xs text-gray-500 mb-2">
                      <span>Project Progress</span>
                      <span className="font-bold text-[#E86A58]">{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#E86A58] to-[#F4A261] rounded-full transition-all duration-1000"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs font-semibold bg-white text-gray-600 px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Classified Button */}
                  <button
                    onClick={() => handleClassifiedClick(project)}
                    className="w-full py-3 bg-[#1A1A1A] text-white rounded-xl font-bold hover:bg-[#E86A58] transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    View Classified Details
                    <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COMPLETED PROJECTS SECTION */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 bg-gradient-to-br from-[#2C5F57] to-[#4CA193] rounded-2xl flex items-center justify-center text-2xl shadow-lg">
              ✅
            </div>
            <div>
              <span className="text-xs text-[#2C5F57] font-bold uppercase tracking-wider">Completed Work</span>
              <h3 className="text-3xl font-bold text-[#1A1A1A]">Featured Projects</h3>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-[#2C5F57]/30 to-transparent ml-6"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {featuredCompleted.map((project, index) => (
              <div
                key={index}
                className="group relative bg-[#F9F8F4] rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-[#2C5F57]/20"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className={`h-32 bg-gradient-to-r ${project.color} relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                  <div className="absolute inset-0 flex items-center justify-between px-8">
                    <div className="text-6xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">{project.icon}</div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#1A1A1A] transition-all duration-300"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#2C5F57] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs font-semibold bg-white text-[#2C5F57] px-4 py-2 rounded-full shadow-sm hover:bg-[#2C5F57] hover:text-white transition-all duration-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Other Completed Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherCompleted.map((project, index) => (
              <div
                key={index}
                className="group bg-[#F9F8F4] rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-[#2C5F57]/20"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform">{project.icon}</div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-400 hover:bg-[#2C5F57] hover:text-white transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2 group-hover:text-[#2C5F57] transition-colors">{project.title}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-xs bg-white text-gray-600 px-2 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub CTA */}
        <div className="bg-[#1A1A1A] rounded-3xl p-8 md:p-12 relative overflow-hidden" data-aos="fade-up">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2C5F57]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#E86A58]/20 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Want to see more?</h3>
              <p className="text-gray-400">Explore my GitHub for all completed and ongoing work.</p>
            </div>
            <a
              href="https://github.com/nayem-117"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-white text-[#1A1A1A] rounded-full font-bold hover:bg-[#2C5F57] hover:text-white transition-all shadow-lg"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.341 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Visit GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Classified Modal */}
      {showClassifiedModal && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowClassifiedModal(false)}>
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl transform scale-100 animate-in fade-in zoom-in duration-200" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#E86A58] to-[#F4A261] rounded-2xl flex items-center justify-center text-3xl">
                {selectedProject.icon}
              </div>
              <div>
                <span className="px-3 py-1 bg-[#E86A58]/10 text-[#E86A58] text-xs font-bold rounded-full">🔒 Classified</span>
                <h3 className="text-xl font-bold text-[#1A1A1A] mt-1">{selectedProject.title}</h3>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-gray-600">Status: <strong className="text-[#1A1A1A]">{selectedProject.status}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-400">📅</span>
                <span className="text-gray-600">Expected Completion: <strong className="text-[#1A1A1A]">{selectedProject.expectedCompletion}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-400">📊</span>
                <span className="text-gray-600">Progress: <strong className="text-[#E86A58]">{selectedProject.progress}%</strong></span>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6 text-sm">
              {selectedProject.longDesc}
            </p>

            <div className="bg-[#F9F8F4] p-4 rounded-2xl mb-6">
              <p className="text-xs text-gray-500 text-center">
                🔒 This project is classified and under active research. Full details will be published upon completion.
              </p>
            </div>

            <button
              onClick={() => setShowClassifiedModal(false)}
              className="w-full py-3 bg-[#1A1A1A] text-white rounded-xl font-bold hover:bg-[#E86A58] transition-colors"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;