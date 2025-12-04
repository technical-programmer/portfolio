import React, { useState } from 'react';
import { ExternalLink, Github, Database, Server, Code } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const { isDarkMode } = useTheme();

  const projects = [
    {
      id: 1,
      title: "TweetHub",
      description: "A full-featured social media platform with real-time interactions, user authentication, and engagement features.",
      longDescription: "Built a comprehensive Twitter-like application with RESTful APIs for managing posts, likes, retweets, and comments. Implemented JWT authentication for secure user access and role-based permissions.",
      technologies: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "Mongoose"],
      features: [
        "User authentication with JWT",
        "CRUD operations for posts and interactions",
        "Real-time updates",
        "Role-based access control",
        "Secure API endpoints"
      ],
      gradient: "from-blue-500 to-cyan-500",
      icon: <Code className="w-6 h-6" />,
      github:"https://github.com/technical-programmer/TweetHub",
      live: ""
    },
    {
      id: 2,
      title: "Smart Help Desk",
      description: "An intelligent ticketing system for managing customer support requests with role-based access control.",
      longDescription: "Developed a full-stack help desk application with comprehensive ticket management, user roles differentiation (agent vs. standard user), and secure authentication mechanisms.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Docker"],
      features: [
        "Ticket creation and management",
        "Status tracking and updates",
        "Agent and user role separation",
        "Secure authentication",
        "RESTful API architecture"
      ],
      gradient: "from-purple-500 to-pink-500",
      icon: <Server className="w-6 h-6" />,
      github: "https://github.com/technical-programmer/Smart-Helpdesk",
      live: "https://smart-helpdesk-8u8z.vercel.app/"
    },
    {
      id: 3,
      title: "SweetRush",
      description: "A modern e-commerce platform for sweet treats with comprehensive shopping cart and inventory management.",
      longDescription: "Created a responsive e-commerce application with Spring Boot backend, featuring product catalog management, shopping cart functionality, and secure payment integration.",
      technologies: ["React", "Spring Boot", "Spring Data JPA", "MySQL", "JWT"],
      features: [
        "Product catalog management",
        "Shopping cart functionality",
        "Inventory synchronization",
        "Secure user authentication",
        "Responsive design"
      ],
      gradient: "from-green-500 to-teal-500",
      icon: <Database className="w-6 h-6" />,
      github: "https://github.com/technical-programmer/SweetRush",
      live: "https://sweet-rush-qvme.vercel.app/"
    }
  ];

  return (
    <section 
      id="projects" 
      className={`min-h-screen py-20 px-4 relative overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-black' : 'bg-gray-50'
      }`}
    >
      <div className={`absolute inset-0 transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-b from-black via-gray-900 to-black' 
          : 'bg-gradient-to-b from-white via-gray-50 to-white'
      }`}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Featured <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
          <p className={`mt-4 max-w-2xl mx-auto transition-colors ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Showcasing my best work in full-stack development
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Card */}
              <div className={`rounded-2xl backdrop-blur-sm overflow-hidden transform transition-all duration-500 hover:scale-105 h-full flex flex-col border ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50 hover:border-gray-600' 
                  : 'bg-white border-gray-200 hover:border-gray-300 shadow-lg hover:shadow-xl'
              }`}>
                
                {/* Header with Icon */}
                <div className={`p-6 bg-gradient-to-r ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="p-3 bg-white/10 backdrop-blur-sm rounded-lg">
                      {project.icon}
                    </div>
                    <div className="flex space-x-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className={`text-2xl font-bold mb-3 transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>{project.title}</h3>
                  
                  <p className={`mb-4 leading-relaxed transition-colors ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {hoveredProject === project.id ? project.longDescription : project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                            isDarkMode 
                              ? 'bg-gray-700/50 text-gray-300 border border-gray-600/50' 
                              : 'bg-gray-100 text-gray-700 border border-gray-300'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features - Show on hover */}
                  {hoveredProject === project.id && (
                    <div className="mt-auto">
                      <h4 className="text-sm font-semibold text-blue-400 mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {project.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className={`text-xs flex items-start transition-colors ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            <span className="text-blue-400 mr-2">▹</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-6 pb-6">
                  <a
                    href={project.live || project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full py-2 text-center bg-gradient-to-r ${project.gradient} rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-white`}
                  >
                    View Details
                  </a>
                </div>
              </div>

              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10`}></div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 text-white">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;