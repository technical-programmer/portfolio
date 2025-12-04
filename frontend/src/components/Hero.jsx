import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Hero = ({ scrollToSection }) => {
  const [displayText, setDisplayText] = useState('');
  const { isDarkMode } = useTheme();
  const fullText = 'Full-Stack Developer';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="home" 
      className={`min-h-screen flex items-center justify-center relative overflow-hidden pt-16 transition-colors duration-500 ${
        isDarkMode ? 'bg-black' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
      }`}
    >
      {/* Animated Background */}
      <div className={`absolute inset-0 transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20' 
          : 'bg-gradient-to-br from-blue-100/30 via-purple-100/30 to-pink-100/30'
      }`}></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-pulse transition-colors ${
              isDarkMode ? 'bg-blue-400/10' : 'bg-blue-600/20'
            }`}
            style={{
              width: Math.random() * 4 + 1 + 'px',
              height: Math.random() * 4 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: Math.random() * 3 + 2 + 's'
            }}
          ></div>
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 animate-fadeIn">
          <span className="text-blue-400 text-sm md:text-base font-medium tracking-wider uppercase">
            Welcome to my portfolio
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Ankit Upadhyay
          </span>
        </h1>
        
        <div className={`text-2xl md:text-3xl mb-8 h-10 animate-fadeIn transition-colors ${
          isDarkMode ? 'text-gray-300' : 'text-gray-700'
        }`} style={{ animationDelay: '0.4s' }}>
          {displayText}<span className="animate-pulse text-blue-400">|</span>
        </div>
        
        <p className={`text-base md:text-lg mb-12 max-w-2xl mx-auto leading-relaxed animate-fadeIn transition-colors ${
          isDarkMode ? 'text-gray-400' : 'text-gray-600'
        }`} style={{ animationDelay: '0.6s' }}>
          Crafting scalable applications with Java/Spring Boot and MERN stack. 
          Passionate about solving complex problems with clean, efficient code.
        </p>
        
        {/* Social Links */}
        <div className="flex justify-center space-x-4 mb-12 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
          <a 
            href="https://github.com/technical-programmer" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50 ${
              isDarkMode 
                ? 'bg-gray-800/50 hover:bg-blue-600' 
                : 'bg-gray-200 hover:bg-blue-500 hover:text-white'
            }`}
          >
            <Github size={24} />
          </a>
          <a 
            href="https://www.linkedin.com/in/ankit-upadhyay-dev/" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50 ${
              isDarkMode 
                ? 'bg-gray-800/50 hover:bg-blue-600' 
                : 'bg-gray-200 hover:bg-blue-500 hover:text-white'
            }`}
          >
            <Linkedin size={24} />
          </a>
          <a 
            href="mailto:ankitupadhyay1051@gmail.com"
            className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50 ${
              isDarkMode 
                ? 'bg-gray-800/50 hover:bg-blue-600' 
                : 'bg-gray-200 hover:bg-blue-500 hover:text-white'
            }`}
          >
            <Mail size={24} />
          </a>
        </div>
        
        {/* CTA Button */}
        <button
          onClick={() => scrollToSection('contact')}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 animate-fadeIn text-white"
          style={{ animationDelay: '1s' }}
        >
          Get In Touch
        </button>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className={`transition-colors ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`} />
        </div>
      </div>
    </section>
  );
};

export default Hero;