import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/nayem-117",
      icon: "💻",
      color: "from-[#1A1A1A] to-[#333]"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/nayem-talukder-4166b43b2/",
      icon: "💼",
      color: "from-[#0077B5] to-[#005885]"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/1FjiSRpiHs/",
      icon: "👥",
      color: "from-[#1877F2] to-[#0d65d9]"
    },
    {
      name: "Instagram",
      url: "https://instagram.com/iam.nuhash01",
      icon: "📸",
      color: "from-[#833AB4] via-[#FD1D1D] to-[#F77737]"
    },
    {
      name: "X",
      url: "https://x.com/iam_nuhash",
      icon: "🐦",
      color: "from-[#000000] to-[#333333]"
    }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#0a0a0a] text-white relative overflow-hidden">
      {/* Top Gradient Border */}
      <div className="h-1 bg-gradient-to-r from-[#2C5F57] via-[#E86A58] to-[#2C5F57]"></div>
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#2C5F57]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#E86A58]/10 rounded-full blur-3xl"></div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(#2C5F57 1px, transparent 1px), linear-gradient(90deg, #2C5F57 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Section - 5 cols */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
              <span className="w-2 h-2 bg-[#2C5F57] rounded-full animate-pulse"></span>
              <span className="text-xs text-gray-400 font-medium tracking-wide uppercase">Available for Work</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold font-serif italic">
              Nayem<span className="text-[#E86A58]">.</span>
            </h2>
            
            <p className="text-gray-400 max-w-md leading-relaxed text-sm">
              Research Assistant at CSPI | CSE Undergraduate | Passionate about AI, 
              Quantum Computing, and Data Science. Building the future, one line of code at a time.
            </p>

            {/* Social Grid */}
            <div className="grid grid-cols-5 gap-3 max-w-sm">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl overflow-hidden transition-all duration-300 hover:scale-110 hover:-translate-y-1 border border-white/10 hover:border-transparent"
                  title={social.name}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  <span className="relative z-10 group-hover:scale-110 transition-transform">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - 3 cols */}
          <div className="lg:col-span-3 lg:pl-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-[#E86A58] rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-[#2C5F57] group-hover:w-3 transition-all duration-300"></span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - 4 cols */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-[#2C5F57] rounded-full"></span>
              Get In Touch
            </h3>
            
            <div className="space-y-4">
              <a href="mailto:nash0378@gmail.com" className="group flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-[#2C5F57]/20 transition-all duration-300 border border-white/5 hover:border-[#2C5F57]/30">
                <div className="w-10 h-10 bg-[#2C5F57]/20 rounded-xl flex items-center justify-center text-[#2C5F57] group-hover:bg-[#2C5F57] group-hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                  <p className="text-white font-medium group-hover:text-[#2C5F57] transition-colors">nash0378@gmail.com</p>
                </div>
              </a>

              <a href="tel:+8801303561424" className="group flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-[#E86A58]/20 transition-all duration-300 border border-white/5 hover:border-[#E86A58]/30">
                <div className="w-10 h-10 bg-[#E86A58]/20 rounded-xl flex items-center justify-center text-[#E86A58] group-hover:bg-[#E86A58] group-hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
                  <p className="text-white font-medium group-hover:text-[#E86A58] transition-colors">+880 1303 561 424</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Location</p>
                  <p className="text-white font-medium">Sylhet, Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Large CTA */}
        <div className="bg-gradient-to-r from-[#2C5F57]/20 to-[#E86A58]/20 rounded-3xl p-8 md:p-12 mb-16 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2C5F57]/20 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Have a project in mind?</h3>
              <p className="text-gray-400">Let's collaborate and build something amazing together.</p>
            </div>
            <a href="#contact" className="group flex items-center gap-3 px-8 py-4 bg-white text-[#1A1A1A] rounded-full font-bold hover:bg-[#2C5F57] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap">
              Start a Conversation
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm flex items-center gap-2">
            <span>&copy; {currentYear} Nayem Talukder.</span>
            <span className="hidden md:inline">All rights reserved.</span>
          </p>
          
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              Crafted with <span className="text-[#E86A58] animate-pulse">❤</span> in Sylhet
            </span>
            <span className="hidden md:inline text-gray-700">|</span>
            <a href="#home" className="hover:text-white transition-colors flex items-center gap-1">
              Back to Top
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;