import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-[#F9F8F4] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#2C5F57]/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/4"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#E86A58]/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/4"></div>
      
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
            <span className="text-sm text-[#2C5F57] font-medium tracking-wide uppercase">Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-4 tracking-tight">
            Let's <span className="text-[#2C5F57] relative inline-block">
              Connect
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E86A58]/20" viewBox="0 0 200 9" fill="none">
                <path d="M2.00025 6.99997C25.7501 2.99999 83.2344 -3.10684 198.001 6.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Have a project in mind or want to discuss Quantum Physics & ML? I'm always open to research collaborations and innovative ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Contact Info - 5 cols */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            
            {/* Main Contact Card */}
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500">
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Contact Information</h3>
              <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                Currently available for research collaborations, freelance projects, and speaking opportunities.
              </p>

              <div className="space-y-5">
                {/* Email */}
                <a href="mailto:nash0378@gmail.com" className="flex items-center gap-4 group p-4 bg-[#F9F8F4] rounded-2xl hover:bg-[#2C5F57] transition-all duration-300">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#2C5F57] shadow-sm group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 group-hover:text-white/70 font-medium uppercase tracking-wider">Email</p>
                    <p className="font-bold text-[#1A1A1A] group-hover:text-white transition-colors">nash0378@gmail.com</p>
                  </div>
                </a>

                {/* Phone */}
                <a href="tel:+8801303561424" className="flex items-center gap-4 group p-4 bg-[#F9F8F4] rounded-2xl hover:bg-[#E86A58] transition-all duration-300">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#E86A58] shadow-sm group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 group-hover:text-white/70 font-medium uppercase tracking-wider">Phone</p>
                    <p className="font-bold text-[#1A1A1A] group-hover:text-white transition-colors">+880 1303 561 424</p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 bg-[#F9F8F4] rounded-2xl">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#2C5F57] shadow-sm">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Location</p>
                    <p className="font-bold text-[#1A1A1A]">Sylhet, Bangladesh</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links - Dark Card */}
            <div className="bg-[#1A1A1A] p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#2C5F57]/20 rounded-full blur-2xl"></div>
              
              <div className="relative z-10">
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-6">Connect With Me</p>
                
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: 'GitHub', url: 'https://github.com/nayem-117', icon: '💻', color: 'hover:bg-[#1A1A1A]' },
                    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/nayem-talukder-4166b43b2/', icon: '💼', color: 'hover:bg-[#0077B5]' },
                    { name: 'Facebook', url: 'https://www.facebook.com/share/1FjiSRpiHs/', icon: '👥', color: 'hover:bg-[#1877F2]' },
                    { name: 'Instagram', url: 'https://instagram.com/iam.nuhash01', icon: '📸', color: 'hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737]' },
                    { name: 'X / Twitter', url: 'https://x.com/iam_nuhash', icon: '🐦', color: 'hover:bg-black' },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 p-3 bg-white/5 rounded-xl text-white ${social.color} hover:text-white transition-all duration-300 border border-white/10 hover:border-transparent`}
                    >
                      <span className="text-xl">{social.icon}</span>
                      <span className="text-sm font-medium">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Response Badge */}
            <div className="bg-[#2C5F57]/10 p-6 rounded-3xl border border-[#2C5F57]/20 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#2C5F57] rounded-full flex items-center justify-center text-white animate-pulse">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-[#1A1A1A]">Fast Response</p>
                <p className="text-sm text-gray-500">Usually reply within 24 hours</p>
              </div>
            </div>

          </div>

          {/* Right: Contact Form - 7 cols */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 h-full">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-[#2C5F57]/10 rounded-xl flex items-center justify-center text-2xl">✉️</div>
                <div>
                  <h3 className="text-2xl font-bold text-[#1A1A1A]">Send a Message</h3>
                  <p className="text-gray-500 text-sm">Fill out the form and I'll get back to you soon</p>
                </div>
              </div>
              
              <form action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST" className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      name="firstName" 
                      placeholder="John"
                      className="w-full px-4 py-3 bg-[#F9F8F4] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#2C5F57] focus:bg-white transition-all placeholder:text-gray-400"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      name="lastName" 
                      placeholder="Doe"
                      className="w-full px-4 py-3 bg-[#F9F8F4] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#2C5F57] focus:bg-white transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 bg-[#F9F8F4] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#2C5F57] focus:bg-white transition-all placeholder:text-gray-400"
                  />
                </div>

                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                  <div className="relative">
                    <select name="subject" className="w-full px-4 py-3 bg-[#F9F8F4] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#2C5F57] focus:bg-white transition-all appearance-none cursor-pointer">
                      <option>Research Collaboration</option>
                      <option>Project Inquiry</option>
                      <option>Freelance Work</option>
                      <option>Speaking Opportunity</option>
                      <option>Other</option>
                    </select>
                    <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea 
                    name="message" 
                    rows="5" 
                    placeholder="Tell me about your project or idea..."
                    required
                    className="w-full px-4 py-3 bg-[#F9F8F4] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#2C5F57] focus:bg-white transition-all resize-none placeholder:text-gray-400"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#2C5F57] text-white font-bold py-4 rounded-xl hover:bg-[#1A1A1A] transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 group"
                >
                  <span>Send Message</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;