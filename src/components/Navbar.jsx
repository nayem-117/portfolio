import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-lg py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#home" className="text-3xl font-bold font-serif italic text-[#1A1A1A] hover:opacity-80 transition group">
          Nayem<span className="text-[#E86A58] group-hover:animate-pulse">.</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex gap-8">
          {navLinks.map((link, index) => (
            <li key={index}>
              <a 
                href={link.href} 
                className="relative text-gray-600 font-medium hover:text-[#2C5F57] transition-colors duration-300 py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#2C5F57] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a 
          href="#contact" 
          className="hidden lg:inline-flex px-6 py-3 bg-[#2C5F57] text-white rounded-full font-bold hover:bg-[#1A1A1A] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          Let's Talk
        </a>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-[#1A1A1A]"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 ${
        isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <ul className="py-4 px-6 space-y-2">
          {navLinks.map((link, index) => (
            <li key={index}>
              <a 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 px-4 text-gray-600 font-medium hover:text-[#2C5F57] hover:bg-[#F9F8F4] rounded-xl transition-all"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a 
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-3 px-4 bg-[#2C5F57] text-white text-center rounded-xl font-bold"
            >
              Let's Talk
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;