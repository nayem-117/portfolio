import React from 'react';
import profilePic from '../assets/nayem.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden bg-[#F9F8F4]">

      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#2C5F57]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#E86A58]/5 rounded-full blur-3xl"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(#2C5F57 1px, transparent 1px), linear-gradient(90deg, #2C5F57 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }}></div>

      <div className="container mx-auto px-6 lg:px-12 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8" data-aos="fade-right">

            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#2C5F57]/10 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm text-[#1A1A1A]/70 font-medium">Available for Research</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <p className="text-[#2C5F57] font-medium tracking-wide uppercase text-sm">Welcome to my portfolio</p>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#1A1A1A] leading-[0.9] tracking-tight">
                Hey There,<br />
                <span className="relative inline-block mt-2">
                  I'm <span className="text-[#2C5F57]">Nayem</span>
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E86A58]/30" viewBox="0 0 200 9" fill="none">
                    <path d="M2.00025 6.99997C25.7501 2.99999 83.2344 -3.10684 198.001 6.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-lg text-[#1A1A1A]/60 max-w-md leading-relaxed">
              Research Assistant at CSPI, passionate about exploring innovative solutions in AI, Quantum Computing, and Data Science.
            </p>

            {/* Stats */}
            <div className="flex gap-12 items-center pt-4">
              <div className="group cursor-default">
                <h3 className="text-5xl font-bold text-[#1A1A1A] group-hover:text-[#2C5F57] transition-colors duration-300">5+</h3>
                <p className="text-gray-500 text-sm uppercase tracking-wider mt-1">Research Works</p>
              </div>
              <div className="w-px h-16 bg-[#1A1A1A]/10"></div>
              <div className="group cursor-default">
                <h3 className="text-5xl font-bold text-[#1A1A1A] group-hover:text-[#2C5F57] transition-colors duration-300">3.94</h3>
                <p className="text-gray-500 text-sm uppercase tracking-wider mt-1">Current CGPA</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-4 flex-wrap">
              <a href="#contact" className="group relative px-8 py-4 bg-[#2C5F57] text-white rounded-full font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#2C5F57]/25 inline-flex items-center gap-2">
                <span className="relative z-10">Get in Touch</span>
                <svg className="w-4 h-4 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
                <div className="absolute inset-0 bg-[#1A1A1A] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              </a>
              <a href="#projects" className="px-8 py-4 border-2 border-[#1A1A1A]/10 text-[#1A1A1A] rounded-full font-medium hover:border-[#2C5F57] hover:text-[#2C5F57] transition-all duration-300">
                View Works
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-6">
              <a href="https://www.linkedin.com/in/nayem-talukder-4166b43b2/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A]/60 hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5] transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="https://github.com/nayem-117" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A]/60 hover:bg-[#1A1A1A] hover:text-white hover:border-[#1A1A1A] transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
              </a>
              <a href="https://www.facebook.com/share/1FjiSRpiHs/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A]/60 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
              <a href="https://instagram.com/iam.nuhash01" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A]/60 hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737] hover:text-white hover:border-transparent transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
              </a>
              <a href="https://x.com/iam_nuhash" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A]/60 hover:bg-[#000000] hover:text-white hover:border-[#000000] transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center lg:justify-end" data-aos="fade-left">
            <div className="relative w-[350px] h-[450px] lg:w-[400px] lg:h-[500px] overflow-hidden rounded-[60%_40%_30%_70%/60%_30%_70%_40%] shadow-2xl border-4 border-white/50 backdrop-blur-sm animate-morph">
              <img
                src={profilePic}
                alt="Nayem Talukder"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C5F57]/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Floating Badge */}
            <a
              href="https://www.linkedin.com/company/mucspi/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-20 -left-4 lg:left-0 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-4 hover:shadow-2xl hover:scale-105 transition-all duration-300 group border border-white/50"
            >
              <div className="bg-[#2C5F57] text-white p-3 rounded-xl group-hover:rotate-12 transition-transform duration-300 text-xl">
                🏆
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Research</p>
                <p className="text-sm font-bold text-[#1A1A1A] group-hover:text-[#2C5F57] transition-colors">Assistant @ CSPI</p>
              </div>
              <svg className="w-4 h-4 text-gray-400 group-hover:text-[#2C5F57] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>

            {/* Decorative Elements */}
            <div className="absolute -top-4 right-10 w-20 h-20 border-2 border-[#E86A58]/20 rounded-full animate-spin-slow"></div>
            <div className="absolute bottom-10 right-0 w-16 h-16 bg-[#E86A58]/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-[#1A1A1A]/40 uppercase tracking-widest">Scroll</span>
        <svg className="w-5 h-5 text-[#2C5F57]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      {/* Custom Styles */}
      <style>{`
        @keyframes morph {
          0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
          50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
        }
        .animate-morph {
          animation: morph 8s ease-in-out infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;