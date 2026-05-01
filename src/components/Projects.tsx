import React from 'react';
import { projects } from '../data/portfolio';
import { FiGithub } from 'react-icons/fi';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 md:py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-700/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6">Featured Projects</h2>
          <p className="text-base md:text-xl text-slate-400">Showcase of innovative solutions and real-world applications</p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-20">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-gradient-to-br from-blue-900/40 to-slate-900/40 backdrop-blur-sm border border-blue-700/50 rounded-2xl overflow-hidden hover:border-blue-500/80 transition-all duration-300"
              style={{
                boxShadow: '0 0 30px rgba(59, 130, 246, 0.15)',
              }}
            >
              {/* Project Header */}
              <div className="relative h-32 md:h-40 bg-gradient-to-br from-blue-600/30 to-slate-900/50 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 group-hover:from-blue-500/20 group-hover:to-cyan-500/20 transition-all duration-300"></div>
                <div className="text-5xl md:text-6xl font-bold text-blue-700/40 group-hover:text-blue-600/50 transition-colors">
                  {String(project.id).padStart(2, '0')}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 md:p-8">
                <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed text-sm group-hover:text-slate-300 transition-colors line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-900/50 border border-blue-700/50 text-slate-300 rounded-full text-xs font-semibold hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 md:gap-3 pt-4 border-t border-blue-700/30">
                  {project.isPrivate ? (
                    <a
                      href="https://github.com/Skshareef12"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3 md:px-4 py-2 bg-blue-900/50 border border-blue-700/50 text-slate-300 hover:text-blue-400 hover:border-blue-500/80 hover:bg-blue-900/70 font-semibold rounded-lg transition-all duration-300 text-sm md:text-base"
                      title="Private repository - Contact for access"
                    >
                      <FiGithub size={16} /> 
                      <span className="hidden sm:inline">Private</span>
                    </a>
                  ) : (
                    project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 md:px-4 py-2 bg-blue-900/50 border border-blue-700/50 text-slate-300 hover:text-blue-400 hover:border-blue-500/80 hover:bg-blue-900/70 font-semibold rounded-lg transition-all duration-300 text-sm md:text-base"
                      >
                        <FiGithub size={16} /> 
                        <span className="hidden sm:inline">Code</span>
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center p-8 md:p-12 bg-gradient-to-br from-blue-900/40 to-slate-900/40 backdrop-blur-sm border border-blue-700/50 rounded-2xl" style={{
          boxShadow: '0 0 40px rgba(59, 130, 246, 0.15)',
        }}>
          <p className="text-base md:text-xl text-slate-300 mb-6 md:mb-8">
            Interested in seeing more of my work or discussing a new project?
          </p>
          <button className="px-6 md:px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105 border border-blue-400/30 text-sm md:text-base">
            Let's Collaborate
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
