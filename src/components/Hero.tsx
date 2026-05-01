import React from 'react';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Hero: React.FC = () => {
  const profileImage = new URL('../assets/images/image5.jpg', import.meta.url).href;

  // Technology badges to float around the profile
  const techBadges = [
    { name: 'React', top: '10%', left: '5%', delay: '0s' },
    { name: 'Spring Boot', top: '20%', right: '8%', delay: '0.2s' },
    { name: 'Flutter', bottom: '25%', left: '10%', delay: '0.4s' },
    { name: 'TypeScript', bottom: '15%', right: '12%', delay: '0.6s' },
    { name: 'Node.js', top: '35%', right: '5%', delay: '0.3s' },
    { name: 'MySQL', bottom: '35%', right: '25%', delay: '0.5s' },
  ];

  return (
    <section id="hero" className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-700/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex items-center justify-center">
        <div className="grid md:grid-cols-2 gap-16 items-center w-full py-20">
          {/* Left Content */}
          <div className="animate-fade-in-up space-y-8">
            {/* Greeting */}
            <div>
              <p className="text-blue-400 font-semibold text-lg tracking-wide">Welcome to my portfolio</p>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
                Full Stack Engineer
                <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  Crafting Scalable Digital Products
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
              I build enterprise-grade applications, mobile experiences, and innovative solutions. With 1.5+ years of professional expertise, I transform ideas into scalable digital products that drive real business impact.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="contact" smooth={true} duration={500}>
                <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105 border border-blue-400/30">
                  Hire Me
                </button>
              </Link>
              <a href="#resume" className="px-8 py-3 border-2 border-slate-600 text-slate-300 hover:text-white hover:border-blue-400 font-semibold rounded-lg transition-all duration-300 hover:bg-slate-800/50 hover:shadow-lg hover:shadow-blue-500/20 bg-slate-800/20 backdrop-blur-sm">
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6 pt-8 border-t border-slate-700/50">
              <span className="text-slate-400 text-sm font-medium">Connect with me:</span>
              <a href="https://github.com/Skshareef12" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-blue-400 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20" title="Visit my GitHub">
                <FiGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/shaik-shareef-a94110233/" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-blue-400 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20" title="Visit my LinkedIn">
                <FiLinkedin size={20} />
              </a>
              <a href="mailto:shaiknagurshareef35@gmail.com" className="p-3 bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-blue-400 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
                <FiMail size={20} />
              </a>
            </div>
          </div>

          {/* Right Side - Premium Profile Image */}
          <div className="hidden md:flex justify-center items-center relative">
            <div className="relative w-full max-w-md flex justify-center">
              {/* Floating tech badges */}
              {techBadges.map((badge, index) => (
                <div
                  key={index}
                  className="absolute px-4 py-2 bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 text-slate-300 text-xs font-semibold rounded-full hover:border-blue-400/50 hover:text-blue-400 transition-all duration-300 cursor-default"
                  style={{
                    top: badge.top,
                    bottom: badge.bottom,
                    left: badge.left,
                    right: badge.right,
                    animation: `float 6s ease-in-out infinite`,
                    animationDelay: badge.delay,
                  }}
                >
                  {badge.name}
                </div>
              ))}

              {/* Profile Image Container */}
              <div className="relative w-80 h-80 flex items-center justify-center">
                {/* Glowing border effect - gradient */}
                <div
                  className="absolute inset-0 rounded-full opacity-75 blur-xl"
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 50%, #3b82f6 100%)',
                    animation: 'pulse 3s ease-in-out infinite',
                  }}
                ></div>

                {/* Thin elegant border */}
                <div className="absolute inset-0 rounded-full border-2 border-blue-400/50 shadow-2xl" style={{
                  boxShadow: '0 0 40px rgba(59, 130, 246, 0.3), inset 0 0 40px rgba(59, 130, 246, 0.1)',
                }}></div>

                {/* Image container */}
                <div className="absolute inset-3 rounded-full overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900">
                  <img
                    src={profileImage}
                    alt="Sharif Shaik - Full Stack Engineer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%231e293b" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="20" fill="%2364748b" text-anchor="middle" dy=".3em" font-family="system-ui"%3EProfile Image%3C/text%3E%3C/svg%3E';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add floating animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-15px) translateX(5px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
