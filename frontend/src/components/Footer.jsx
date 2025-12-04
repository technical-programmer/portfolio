import React from 'react';
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Footer = ({ scrollToSection }) => {
  const { isDarkMode } = useTheme();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', section: 'home' },
    { name: 'About', section: 'about' },
    { name: 'Skills', section: 'skills' },
    { name: 'Projects', section: 'projects' },
    { name: 'Contact', section: 'contact' }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      url: 'https://github.com/yourusername',
      color: 'hover:text-gray-300'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      url: 'https://linkedin.com/in/yourusername',
      color: 'hover:text-blue-400'
    },
    {
      name: 'Email',
      icon: <Mail className="w-5 h-5" />,
      url: 'mailto:ankitupadhyay1051@gmail.com',
      color: 'hover:text-purple-400'
    }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-100 pt-16 pb-8">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

      <div className="max-w-6xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-white">Ankit </span>
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Upadhyay
              </span>
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Full-Stack Developer passionate about creating scalable and efficient web applications. 
              Always learning, always building.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 bg-gray-800 rounded-lg transition-all duration-300 hover:scale-110 hover:bg-gray-700 ${social.color}`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.section}>
                  <button
                    onClick={() => scrollToSection(link.section)}
                    className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 inline-block"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-white">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <a 
                href="mailto:ankitupadhyay1051@gmail.com"
                className="block hover:text-white transition-colors duration-300"
              >
                ankitupadhyay1051@gmail.com
              </a>
              <a 
                href="tel:+918901144564"
                className="block hover:text-white transition-colors duration-300"
              >
                +91 8901144564
              </a>
              <p>Yamunanagar, Haryana</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-gray-400 text-sm">
              © {currentYear} Ankit Upadhyay. All rights reserved.
            </p>

            {/* Made with Love */}
            <p className="text-gray-400 text-sm flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 animate-pulse" /> by Ankit
            </p>

            {/* Back to Top Button */}
            <button
              onClick={() => scrollToSection('home')}
              className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:scale-105"
            >
              <span className="text-sm font-medium text-white">Back to Top</span>
              <ArrowUp className="w-4 h-4 text-white group-hover:translate-y-[-2px] transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full opacity-5 blur-3xl"></div>
    </footer>
  );
};

export default Footer;