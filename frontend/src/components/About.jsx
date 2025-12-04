import React from "react";

import { Award, Trophy, BookOpen, Code2 } from "lucide-react";

import { useTheme } from "../context/ThemeContext";

import DeveloperImage from "../assets/altumcode-oZ61KFUQsus-unsplash.jpg";

const About = () => {
  const { isDarkMode } = useTheme();
  const achievements = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "250+ Problems Solved",
      description: "LeetCode & GeeksforGeeks",
      color: isDarkMode
        ? "from-blue-500 to-purple-500"
        : "from-blue-600 to-purple-600",
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Multiple Certifications",
      description: "Full-Stack Development",
      color: isDarkMode
        ? "from-purple-500 to-pink-500"
        : "from-purple-600 to-pink-600",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Top Performer",
      description: "Academic Excellence",
      color: isDarkMode
        ? "from-pink-500 to-red-500"
        : "from-pink-600 to-red-600",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Continuous Learner",
      description: "Latest Technologies",
      color: isDarkMode
        ? "from-green-500 to-teal-500"
        : "from-green-600 to-teal-600",
    },
  ];

  return (
    <section
      id="about"
      className={`py-20 px-4 ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-900"
          : "bg-gradient-to-br from-white via-blue-50 to-purple-50"
      }`}
    >
      {" "}
      <div className="max-w-6xl mx-auto">
        {" "}
        <div className="text-center mb-16 animate-fadeIn">
          {" "}
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            About{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Me
            </span>{" "}
          </h2>{" "}
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>{" "}
        </div>{" "}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {" "}
          <div className="relative animate-fadeIn">
            {" "}
            <div
              className={`relative rounded-2xl overflow-hidden shadow-2xl ${
                isDarkMode
                  ? "bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-500/20"
                  : "bg-gradient-to-br from-blue-100 to-purple-100 border border-blue-300"
              }`}
            >
              {" "}
              <div className="aspect-square flex items-center justify-center">
                {" "}
                <img
                  src={DeveloperImage}
                  alt="Passionate Developer - Building the Future"
                  className="object-cover w-full h-full rounded-2xl"
                />{" "}
              </div>{" "}
            </div>{" "}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500 rounded-full opacity-20 blur-2xl"></div>{" "}
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500 rounded-full opacity-20 blur-2xl"></div>{" "}
          </div>{" "}
          <div className="space-y-6 animate-fadeIn">
            {" "}
            <h3
              className={`text-3xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Full-Stack Developer & Problem Solver{" "}
            </h3>{" "}
            <p
              className={`text-lg leading-relaxed ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              I'm a passionate full-stack developer with a strong foundation in
              both frontend and backend technologies. My journey in software
              development is driven by curiosity and a desire to create
              impactful solutions.{" "}
            </p>{" "}
            <p
              className={`text-lg leading-relaxed ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              With expertise in the MERN stack, I specialize in building
              scalable web applications that deliver exceptional user
              experiences. I'm constantly learning and adapting to new
              technologies to stay at the forefront of web development.{" "}
            </p>{" "}
            <div
              className={`p-6 rounded-xl ${
                isDarkMode
                  ? "bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-500/20"
                  : "bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200"
              }`}
            >
              {" "}
              <h4
                className={`text-xl font-semibold mb-3 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                What I Bring to the Table:{" "}
              </h4>{" "}
              <ul className="space-y-2">
                {" "}
                {[
                  "Strong problem-solving skills",
                  "Clean, maintainable code",
                  "Collaborative team player",
                  "Continuous learning mindset",
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex items-center gap-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {" "}
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                    {item}{" "}
                  </li>
                ))}{" "}
              </ul>{" "}
            </div>{" "}
          </div>{" "}
        </div>
         {" "}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {" "}
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`group p-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fadeIn ${
                isDarkMode
                  ? "bg-gray-800/50 border border-gray-700 hover:border-blue-500/50"
                  : "bg-white border border-gray-200 hover:border-blue-400 shadow-md"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {" "}
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-r ${achievement.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                {achievement.icon}{" "}
              </div>{" "}
              <h4
                className={`text-lg font-bold mb-2 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {achievement.title}{" "}
              </h4>{" "}
              <p className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                {achievement.description}{" "}
              </p>{" "}
            </div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
};

export default About;
