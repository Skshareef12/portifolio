import React from 'react';
import { FiLinkedin, FiGithub, FiTwitter, FiMail } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-950 to-slate-900 text-slate-300 py-16 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Sharif Shaik
            </h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Full-stack software engineer crafting scalable digital products. Building the future, one line of code at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#hero" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">About</a></li>
              <li><a href="#skills" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Skills</a></li>
              <li><a href="#projects" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Projects</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Web Development</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Mobile Apps</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Backend Systems</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Consulting</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Get In Touch</h4>
            <div className="space-y-4">
              <a href="mailto:sharifshaik.dev@gmail.com" className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors text-sm">
                <FiMail className="w-5 h-5" />
                <span>sharifshaik.dev@gmail.com</span>
              </a>
              <div className="flex gap-4 pt-4">
                <a href="https://www.linkedin.com/in/shaik-shareef-a94110233/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <FiLinkedin className="w-6 h-6" />
                </a>
                <a href="https://github.com/Skshareef12" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <FiGithub className="w-6 h-6" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <FiTwitter className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm">
              © {currentYear} Sharif Shaik. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Sitemap</a>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 italic text-sm">
            "Building the future, one line of code at a time. Crafting scalable digital products that drive real business impact."
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
