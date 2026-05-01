import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiTwitter } from 'react-icons/fi';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '' });
    alert('Thank you for your message! I will get back to you soon.');
  };

  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-slate-700/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Let's Build Something Extraordinary</h2>
          <p className="text-xl text-slate-400">Have a project idea or want to collaborate? Let's connect!</p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <p className="text-lg text-slate-300 leading-relaxed">
              Have a project idea, a business challenge, or a technology requirement? I'm always open to discussing innovative software solutions, professional collaborations, and exciting development opportunities. Let's connect and build impactful digital products together.
            </p>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300">
                    <FiMail className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Email</h3>
                  <a href="mailto:sharifshaik.dev@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors">
                    sharifshaik.dev@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300">
                    <FiPhone className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Phone</h3>
                  <p className="text-slate-400">+91 XXXXX XXXXX</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300">
                    <FiMapPin className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Location</h3>
                  <p className="text-slate-400">India | Available for Remote & On-site Collaboration</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-slate-700/50">
              <h3 className="font-bold text-white mb-6">Connect With Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/shaik-shareef-a94110233/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-12 w-12 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:text-blue-400 hover:border-blue-400/50 hover:bg-slate-800 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <FiLinkedin className="h-6 w-6" />
                </a>
                <a
                  href="https://github.com/Skshareef12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-12 w-12 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:text-blue-400 hover:border-blue-400/50 hover:bg-slate-800 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <FiGithub className="h-6 w-6" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-12 w-12 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:text-blue-400 hover:border-blue-400/50 hover:bg-slate-800 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <FiTwitter className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl" style={{
            boxShadow: '0 0 40px rgba(59, 130, 246, 0.1)',
          }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-white mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Project Subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button type="submit" className="w-full px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 border border-blue-400/30">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Trust Statement */}
        <div className="mt-20 text-center p-12 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl" style={{
          boxShadow: '0 0 40px rgba(59, 130, 246, 0.1)',
        }}>
          <p className="text-2xl font-bold text-white mb-4">
            Trusted by clients to deliver high-quality, scalable solutions
          </p>
          <p className="text-lg text-slate-400">
            Committed to excellence, transparency, and your success
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
