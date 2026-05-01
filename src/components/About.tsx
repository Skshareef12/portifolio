import React from 'react';
import { FiCode, FiTarget, FiUsers, FiTrendingUp } from 'react-icons/fi';
import { aboutMeIntro, aboutMeParagraphs, myProjects, myApproachPoints } from '../data/portfolio';

const About: React.FC = () => {
  const stats = [
    { value: '1.5+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Delivered' },
    { value: '100%', label: 'Client Satisfaction' },
  ];

  const highlights = [
    {
      icon: <FiCode className="w-8 h-8" />,
      title: "Clean Code",
      description: "Building scalable, maintainable solutions with best practices"
    },
    {
      icon: <FiTarget className="w-8 h-8" />,
      title: "Problem Solving",
      description: "Breaking down complex problems into production-ready solutions"
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: "Real Impact",
      description: "Creating applications that solve real business problems"
    },
    {
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: "Continuous Learning",
      description: "Always exploring new technologies and best practices"
    },
  ];

  return (
    <section id="about" className="py-32 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-700/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">About Me</h2>
          <p className="text-xl text-slate-400">{aboutMeIntro}</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-16 items-start mb-20">
          {/* Left: About Text */}
          <div className="space-y-6 animate-fade-in-up">
            {aboutMeParagraphs.map((paragraph, index) => (
              <p key={index} className="text-lg text-slate-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Right: Stats & Highlights */}
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-6 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:border-blue-400/50 transition-all duration-300 text-center group"
                  style={{
                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.1)',
                  }}
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:border-blue-400/50 hover:bg-slate-800/50 transition-all duration-300 group"
                  style={{
                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.05)',
                  }}
                >
                  <div className="text-blue-400 mb-3 group-hover:text-cyan-400 transition-colors">{item.icon}</div>
                  <h3 className="font-bold text-white mb-2 text-sm">{item.title}</h3>
                  <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Highlight */}
        <div className="mt-20 p-8 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl" style={{
          boxShadow: '0 0 40px rgba(59, 130, 246, 0.1)',
        }}>
          <h3 className="text-3xl font-bold text-white mb-8">Real-World Projects I've Built</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {myProjects.map((project, index) => (
              <div key={index} className="p-6 bg-slate-900/50 border border-slate-700/50 rounded-xl hover:border-blue-400/50 transition-all duration-300 group">
                <h4 className="font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h4>
                <p className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">{project.description}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-400 mt-6">Plus multiple React websites and responsive web applications built for various clients.</p>
        </div>

        {/* My Approach Section */}
        <div className="mt-20 p-12 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl" style={{
          boxShadow: '0 0 60px rgba(59, 130, 246, 0.15)',
        }}>
          <h2 className="text-4xl font-bold text-white mb-8">My Approach</h2>
          <p className="text-lg text-slate-300 mb-6 leading-relaxed">
            I specialize in building production-ready solutions that combine technical excellence with real business value. Every project I work on is approached with a focus on scalability, performance, and user experience.
          </p>
          <p className="text-lg text-slate-300 mb-12 leading-relaxed">
            Whether it's a complex backend system, a responsive web application, or a mobile app, I bring the same level of dedication and expertise to ensure the solution not only works but excels.
          </p>
          <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-slate-700/50">
            {myApproachPoints.map((point, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3">{point.title}</div>
                <p className="text-slate-400">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
