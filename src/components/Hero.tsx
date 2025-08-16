import React from 'react';
import { ChevronDown, Download, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-white relative overflow-hidden">
      {/* Removed Background Pattern */}
      {/* <div className="absolute inset-0 opacity-10"> ... </div> */}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center py-24 gap-12">
        {/* Left: Text Content */}
        <div className="w-full lg:w-2/3">
          <div className="text-center lg:text-left">
            <div className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4 leading-tight">
                Hello, I'm{' '}
                <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                  Venkataramana
                </span>
              </h1>
              <div className="text-xl md:text-2xl text-gray-700 mb-6">
                <span className="inline-block">Full Stack Developer</span>
                <span className="mx-2 text-gray-400">•</span>
                <span className="inline-block">Web Engineer</span>
                <span className="mx-2 text-gray-400">•</span>
                <span className="inline-block">Problem Solver</span>
              </div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Passionate about creating exceptional digital experiences through clean code, 
                innovative solutions, and user-centered design. Let's build something amazing together.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a 
                href="/resume.pdf" 
                download
                className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:from-blue-600 hover:to-teal-600 hover:shadow-lg hover:scale-105 flex items-center gap-2"
              >
                <Download size={20} />
                Download Resume
              </a>
              <button 
                onClick={scrollToProjects}
                className="border-2 border-blue-900 text-blue-900 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-blue-900 hover:text-white hover:shadow-lg"
              >
                View Projects
              </button>
            </div>

            <div className="flex gap-6 justify-center lg:justify-start">
              <a 
                href="https://github.com/Venkat893828" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-900 hover:text-blue-500 transition-colors group"
              >
                <Github size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.linkedin.com/in/gondu-venkataramana" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-900 hover:text-blue-500 transition-colors group"
              >
                <Linkedin size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="mailto:venkataramanagondu893@gmail.com" 
                className="text-blue-900 hover:text-blue-500 transition-colors group"
              >
                <Mail size={24} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>
        {/* Right: Profile Photo */}
        <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
          {/* Replace '/profile.jpg' with your uploaded image path */}
          <img src="/profile.jpg" alt="Profile" className="w-96 h-96 object-cover rounded-full shadow-lg border-8 border-blue-100 bg-gray-100" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <ChevronDown size={32} className="text-blue-900 opacity-70" />
        </div>
      </div>
    </section>
  );
};

export default Hero;