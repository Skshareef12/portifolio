import React from 'react';
import { FiServer } from 'react-icons/fi';
import { SiSpringboot, SiReact, SiTypescript, SiFlutter, SiNodedotjs, SiMysql, SiGithub } from 'react-icons/si';

const Skills: React.FC = () => {
  const technologies = [
    { name: 'Java', icon: FiServer, color: 'from-orange-500 to-red-500' },
    { name: 'Spring Boot', icon: SiSpringboot, color: 'from-green-500 to-emerald-500' },
    { name: 'React JS', icon: SiReact, color: 'from-cyan-400 to-blue-500' },
    { name: 'TypeScript', icon: SiTypescript, color: 'from-blue-600 to-blue-400' },
    { name: 'Flutter', icon: SiFlutter, color: 'from-blue-400 to-cyan-400' },
    { name: 'Node.js', icon: SiNodedotjs, color: 'from-green-600 to-green-400' },
    { name: 'MySQL', icon: SiMysql, color: 'from-blue-700 to-blue-500' },
    { name: 'REST API', icon: FiServer, color: 'from-purple-500 to-pink-500' },
    { name: 'Git/GitHub', icon: SiGithub, color: 'from-gray-700 to-gray-500' },
  ];

  const skillCategories = [
    {
      category: "Backend & Core Development",
      items: ["Java", "Advanced Java", "Spring Boot", "RESTful APIs", "Node.js"],
    },
    {
      category: "Frontend & Mobile",
      items: ["React.js", "TypeScript", "Flutter", "Tailwind CSS", "UI/UX Implementation"],
    },
    {
      category: "Database & Infrastructure",
      items: ["MySQL", "Firebase", "Cloud Solutions", "Database Design"],
    },
    {
      category: "Development Practices",
      items: ["Version Control (GitHub)", "Clean Code Architecture", "Agile Development", "Full-Stack Integration"],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-32 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 left-20 w-96 h-96 bg-slate-700/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6">Core Technology Expertise</h2>
          <p className="text-base md:text-xl text-slate-400">Premium tech stack for building scalable digital products</p>
        </div>

        {/* Premium Tech Cards Grid */}
        <div className="mb-12 md:mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 mb-8 md:mb-12">
            {technologies.map((tech, index) => {
              const IconComponent = tech.icon;
              return (
                <div
                  key={index}
                  className="group relative"
                >
                  {/* Glowing background */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 rounded-2xl blur-xl transition-all duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${tech.color.split(' ')[1]} 0%, ${tech.color.split(' ')[3]} 100%)`,
                    }}
                  ></div>

                  {/* Card */}
                  <div className="relative p-4 md:p-6 bg-gradient-to-br from-blue-900/40 to-slate-900/40 backdrop-blur-sm border border-blue-700/50 rounded-2xl hover:border-blue-500/80 transition-all duration-300 group-hover:bg-blue-900/50 flex flex-col items-center justify-center gap-3 md:gap-4 h-full cursor-default"
                    style={{
                      boxShadow: '0 0 20px rgba(59, 130, 246, 0.1)',
                    }}
                  >
                    {/* Icon */}
                    <div className={`text-3xl md:text-4xl bg-gradient-to-br ${tech.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent />
                    </div>

                    {/* Tech Name */}
                    <p className="text-xs md:text-sm font-semibold text-slate-300 group-hover:text-blue-400 transition-colors text-center">
                      {tech.name}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-20">
          {skillCategories.map((skillGroup, index) => (
            <div
              key={index}
              className="p-6 md:p-8 bg-gradient-to-br from-blue-900/40 to-slate-900/40 backdrop-blur-sm border border-blue-700/50 rounded-2xl hover:border-blue-500/80 transition-all duration-300 group"
              style={{
                boxShadow: '0 0 30px rgba(59, 130, 246, 0.1)',
              }}
            >
              <h3 className="text-lg md:text-2xl font-bold text-white mb-6 md:mb-8 pb-4 border-b border-blue-700/50 group-hover:border-blue-500/80 transition-colors">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {skillGroup.items.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 md:px-4 py-2 bg-blue-900/50 border border-blue-700/50 text-slate-300 rounded-lg font-medium hover:border-blue-500/50 hover:text-blue-400 hover:bg-blue-900/70 transition-all duration-300 cursor-default text-xs md:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Favorite Technology Stack */}
        <div
          className="p-8 md:p-12 bg-gradient-to-br from-blue-900/40 to-slate-900/40 backdrop-blur-sm border border-blue-700/50 rounded-2xl"
          style={{
            boxShadow: '0 0 60px rgba(59, 130, 246, 0.15)',
          }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 md:mb-12 text-center">Favorite Technology Stack</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
            {['Java Spring Boot', 'React JS', 'Flutter', 'TypeScript', 'MySQL'].map((tech, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className="p-4 md:p-6 bg-blue-900/50 border border-blue-700/50 rounded-xl text-center hover:border-blue-500/80 hover:bg-blue-900/70 transition-all duration-300 cursor-default"
                  style={{
                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.1)',
                  }}
                >
                  <p className="font-bold text-white group-hover:text-blue-400 transition-colors text-sm md:text-base">{tech}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
