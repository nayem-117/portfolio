import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2C5F57]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#E86A58]/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-[#2C5F57] font-medium tracking-wider uppercase text-xs">Discover My Story</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mt-2 mb-4">
            About <span className="text-[#2C5F57]">Me</span>
          </h2>
          <div className="w-16 h-1 bg-[#E86A58] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Main Content */}
          <div className="space-y-6" data-aos="fade-right">
            
            {/* Main Heading */}
            <h3 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] leading-snug">
              Bridging the gap between{' '}
              <span className="text-[#E86A58]">Artificial Intelligence</span> and{' '}
              <span className="text-[#2C5F57]">Quantum Physics</span>
            </h3>

            {/* Bio Content - Smaller Font */}
            <div className="space-y-4 text-gray-600 leading-relaxed text-sm md:text-base text-justify">
              <p>
                I am a final-year <strong className="text-[#1A1A1A]">Computer Science & Engineering</strong> student at 
                <span className="text-[#2C5F57] font-semibold"> Metropolitan University, Sylhet</span>, currently maintaining an exceptional 
                <span className="bg-[#2C5F57]/10 text-[#2C5F57] px-2 py-0.5 rounded font-bold mx-1">CGPA of 3.94/4.00</span>. 
                My academic journey has been marked by a relentless curiosity to understand the fundamental forces that shape our digital and physical worlds.
              </p>

              <p>
                What truly sets me apart is my <span className="text-[#E86A58] font-semibold">unique interdisciplinary approach</span>. 
                I don't just write code—I architect solutions that bridge the seemingly disparate realms of 
                <strong className="text-[#1A1A1A]"> Machine Learning</strong> and 
                <strong className="text-[#1A1A1A]"> Quantum Mechanics</strong>. 
                This fusion allows me to tackle complex problems with novel perspectives, whether it's optimizing neural networks or exploring quantum encryption protocols.
              </p>

              <p>
                Currently, I serve as a <span className="text-[#2C5F57] font-bold">Research Assistant</span> at the 
                <em className="text-[#1A1A1A] font-semibold"> Centre for Strategy and Policy Innovations (CSPI)</em>, 
                where I leverage advanced data analytics and statistical modeling to decode socio-economic patterns. 
                My work involves transforming raw data into actionable insights that drive policy decisions and community development initiatives.
              </p>

              {/* Quote Box */}
              <div className="bg-[#F9F8F4] p-5 rounded-xl border-l-4 border-[#E86A58] my-6">
                <p className="text-[#1A1A1A] italic font-medium text-sm">
                  "Beyond the algorithms and equations, I believe in leadership that serves. 
                  Every line of code I write is aimed at creating a more informed, equitable, and innovative society."
                </p>
              </div>

              <p>
                My commitment extends beyond the research lab. As the <span className="text-[#2C5F57] font-bold">Treasurer</span> of 
                <strong className="text-[#1A1A1A]"> Metropolitan University Model United Nations (MUMUN)</strong>, 
                I manage financial operations for one of the region's largest diplomatic simulations, fostering global citizenship among youth. 
                Simultaneously, as <span className="text-[#E86A58] font-bold">Deputy Commandant</span> at 
                <strong className="text-[#1A1A1A]"> MUDRU (Disaster Response Unit)</strong>, 
                I coordinate emergency preparedness and response training, ensuring campus safety and community resilience.
              </p>

              <p>
                Whether I'm <span className="text-[#2C5F57]">training machine learning models</span>, 
                <span className="text-[#E86A58]"> analyzing quantum algorithms</span>, or 
                <span className="text-[#2C5F57]"> leading student initiatives</span>, 
                my goal remains constant: to leverage technology and leadership for meaningful impact. 
                I'm always eager to collaborate on research projects, innovative startups, or initiatives that push the boundaries of what's possible.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 pt-4">
              <a href="#contact" className="px-6 py-3 bg-[#2C5F57] text-white rounded-full font-medium hover:bg-[#1A1A1A] transition-all duration-300 text-sm">
                Let's Collaborate
              </a>
              <a href="#projects" className="px-6 py-3 border-2 border-[#1A1A1A]/10 text-[#1A1A1A] rounded-full font-medium hover:border-[#2C5F57] hover:text-[#2C5F57] transition-all duration-300 text-sm">
                View Research
              </a>
            </div>
          </div>

          {/* Right Column: Info Cards */}
          <div className="space-y-4" data-aos="fade-left">
            
            {/* Academic Card */}
            <div className="bg-[#F9F8F4] p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#2C5F57] rounded-xl flex items-center justify-center text-xl">🎓</div>
                <h4 className="text-lg font-bold text-[#1A1A1A]">Academic Excellence</h4>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Final-year CSE with <span className="text-[#2C5F57] font-bold">3.94/4.00 CGPA</span> at Metropolitan University
              </p>
            </div>

            {/* Research Card */}
            <div className="bg-gradient-to-br from-[#2C5F57] to-[#1A4A43] p-6 rounded-2xl text-white hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl">🔬</div>
                <h4 className="text-lg font-bold">Research @ CSPI</h4>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-3">
                Data analytics and socio-economic pattern analysis
              </p>
              <div className="flex flex-wrap gap-2">
                {['Data Analysis', 'Policy', 'Statistics'].map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-white/20 rounded text-xs">{tag}</span>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="bg-[#F9F8F4] p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#E86A58] rounded-xl flex items-center justify-center text-xl">⚡</div>
                <h4 className="text-lg font-bold text-[#1A1A1A]">Tech Stack</h4>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['Python', 'C++', 'ML/AI', 'Quantum', 'React', 'SQL'].map((skill, i) => (
                  <div key={i} className="text-center p-2 bg-white rounded-lg">
                    <span className="text-xs font-semibold text-[#1A1A1A]">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership */}
            <div className="bg-white border border-gray-100 p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#F9F8F4] rounded-xl flex items-center justify-center text-xl">👑</div>
                <h4 className="text-lg font-bold text-[#1A1A1A]">Leadership</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>💰</span>
                  <span className="text-gray-600">Treasurer, <strong className="text-[#1A1A1A]">MUMUN 2026</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🚨</span>
                  <span className="text-gray-600">Deputy Commandant, <strong className="text-[#1A1A1A]">MUDRU 2025</strong></span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;