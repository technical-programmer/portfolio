import React, { useState } from 'react';
import { Code, Server, Database, Wrench, Users } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('languages');
  const { isDarkMode } = useTheme();

  const skillsData = {
    languages: {
      icon: <Code className="w-6 h-6" />,
      title: "Languages",
      color: "blue",
      skills: [
        { name: "Java", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "Python", level: 75 },
        { name: "C/C++", level: 80 },
        { name: "HTML/CSS", level: 90 },
        { name: "SQL", level: 85 }
      ]
    },
    backend: {
      icon: <Server className="w-6 h-6" />,
      title: "Backend & Frameworks",
      color: "purple",
      skills: [
        { name: "Spring Boot", level: 85 },
        { name: "Spring Data JPA", level: 80 },
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "RESTful APIs", level: 90 },
        { name: "JWT Authentication", level: 85 }
      ]
    },
    frontend: {
      icon: <Code className="w-6 h-6" />,
      title: "Frontend",
      color: "pink",
      skills: [
        { name: "React.js", level: 90 },
        { name: "Responsive Design", level: 85 },
        { name: "Tailwind CSS", level: 80 },
        { name: "UI/UX Design", level: 75 }
      ]
    },
    database: {
      icon: <Database className="w-6 h-6" />,
      title: "Databases",
      color: "green",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "Mongoose", level: 85 }
      ]
    },
    tools: {
      icon: <Wrench className="w-6 h-6" />,
      title: "Tools & Technologies",
      color: "yellow",
      skills: [
        { name: "Git/GitHub", level: 90 },
        { name: "Docker", level: 70 },
        { name: "VS Code", level: 95 },
        { name: "IntelliJ IDEA", level: 85 },
        { name: "Unix Shell", level: 75 }
      ]
    },
    soft: {
      icon: <Users className="w-6 h-6" />,
      title: "Soft Skills",
      color: "indigo",
      skills: [
        { name: "Teamwork", level: 90 },
        { name: "Problem Solving", level: 95 },
        { name: "Adaptability", level: 90 },
        { name: "Analytical Thinking", level: 90 },
        { name: "Communication", level: 85 }
      ]
    }
  };

  const categories = Object.keys(skillsData);
  const colorMap = {
    blue: { bg: 'bg-blue-500', text: 'text-blue-400', border: 'border-blue-500', gradient: 'from-blue-400 to-blue-600' },
    purple: { bg: 'bg-purple-500', text: 'text-purple-400', border: 'border-purple-500', gradient: 'from-purple-400 to-purple-600' },
    pink: { bg: 'bg-pink-500', text: 'text-pink-400', border: 'border-pink-500', gradient: 'from-pink-400 to-pink-600' },
    green: { bg: 'bg-green-500', text: 'text-green-400', border: 'border-green-500', gradient: 'from-green-400 to-green-600' },
    yellow: { bg: 'bg-yellow-500', text: 'text-yellow-400', border: 'border-yellow-500', gradient: 'from-yellow-400 to-yellow-600' },
    indigo: { bg: 'bg-indigo-500', text: 'text-indigo-400', border: 'border-indigo-500', gradient: 'from-indigo-400 to-indigo-600' }
  };

  const activeData = skillsData[activeCategory];
  const activeColor = colorMap[activeData.color];

  return (
    <section 
      id="skills" 
      className={`min-h-screen py-20 px-4 relative overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-gray-900' : 'bg-white'
      }`}
    >
      <div className={`absolute inset-0 transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-b from-black via-gray-900 to-black' 
          : 'bg-gradient-to-b from-gray-50 via-white to-gray-50'
      }`}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
          <p className={`mt-4 max-w-2xl mx-auto transition-colors ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            A comprehensive overview of my technical expertise and professional competencies
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const data = skillsData[category];
            const colors = colorMap[data.color];
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === category
                    ? `${colors.bg} text-white shadow-lg`
                    : isDarkMode
                      ? 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 border border-gray-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-300'
                }`}
              >
                {data.icon}
                <span className="hidden sm:inline">{data.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Display */}
        <div className={`p-8 rounded-2xl backdrop-blur-sm border transition-colors duration-500 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-gray-700/50' 
            : 'bg-white/80 border-gray-200 shadow-xl'
        }`}>
          <div className="flex items-center space-x-3 mb-8">
            <div className={`p-3 ${activeColor.bg} rounded-lg`}>
              {activeData.icon}
            </div>
            <h3 className={`text-2xl font-bold transition-colors ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>{activeData.title}</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {activeData.skills.map((skill, index) => (
              <div
                key={skill.name}
                className="group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-between mb-2">
                  <span className={`font-medium transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>{skill.name}</span>
                  <span className={`${activeColor.text} font-semibold`}>{skill.level}%</span>
                </div>
                <div className={`h-3 rounded-full overflow-hidden transition-colors ${
                  isDarkMode ? 'bg-gray-700/50' : 'bg-gray-200'
                }`}>
                  <div
                    className={`h-full bg-gradient-to-r ${activeColor.gradient} rounded-full transition-all duration-1000 ease-out transform group-hover:scale-105`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className={`text-sm transition-colors ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Continuously learning and expanding my skill set to stay current with industry trends
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;