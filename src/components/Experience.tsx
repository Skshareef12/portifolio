import React from 'react';
import { experiences, whyChoosePoints } from '../data/portfolio';
import { FiCheckCircle } from 'react-icons/fi';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 left-20 w-96 h-96 bg-slate-700/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Professional Experience */}
        <div className="mb-32">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Professional Experience</h2>
            <p className="text-xl text-slate-400">1.5+ years of hands-on expertise</p>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="group relative p-8 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl hover:border-blue-400/50 transition-all duration-300 hover:bg-slate-800/60"
                style={{
                  boxShadow: '0 0 30px rgba(59, 130, 246, 0.1)',
                }}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300">
                      <FiCheckCircle className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{exp.title}</h3>
                    <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Me */}
        <div>
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Why Choose Me</h2>
            <p className="text-xl text-slate-400">What sets me apart</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {whyChoosePoints.map((point, index) => (
              <div
                key={index}
                className="group p-6 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl hover:border-blue-400/50 hover:bg-slate-800/60 transition-all duration-300"
                style={{
                  boxShadow: '0 0 20px rgba(59, 130, 246, 0.05)',
                }}
              >
                <div className="text-4xl font-bold text-blue-400 mb-4 group-hover:text-cyan-400 transition-colors">{point.icon}</div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{point.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">{point.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div
          className="p-12 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl text-center"
          style={{
            boxShadow: '0 0 60px rgba(59, 130, 246, 0.15)',
          }}
        >
          <h3 className="text-4xl font-bold text-white mb-8">Career Mission</h3>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            "To architect and deliver world-class digital products that solve meaningful business problems, drive innovation, and create lasting value for clients and users worldwide through cutting-edge technology and exceptional craftsmanship."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
