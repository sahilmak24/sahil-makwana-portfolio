import { Cloud, Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 px-3 sm:px-6 lg:px-12 w-full">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-200 mb-8 sm:mb-14 flex items-center gap-4">
        About Me
        <div className="h-px bg-white/10 flex-grow ml-2 sm:ml-4"></div>
      </h2>

      <div className="max-w-6xl mx-auto">
        <div className="glass-panel p-4 sm:p-8 md:p-12 group">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 group-hover:text-cyan-300 transition-colors">
            My Background
          </h3>
          <div className="space-y-4 text-slate-200 text-sm sm:text-lg leading-relaxed">
            <p>
              I am a <span className="text-cyan-400 font-medium">Full Stack Developer</span> with 10+ months of experience building web, real-time, and mobile applications with React, Node.js, TypeScript, PostgreSQL, Redis, and React Native.
            </p>
            <p>
              At Radiaant Captive India, I have worked across live production systems—building a high-traffic multi-seller marketplace, a field officer tracking portal, an insurance video verification platform, a WebRTC video meeting app, and a multi-role mobile ordering app.
            </p>
          </div>

          {/* Key Strengths */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/10">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 group-hover:text-cyan-300 transition-colors">
              Key Strengths
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-8">
              {['Problem-solving', 'Leadership', 'Teamwork', 'Communication Skills'].map((strength) => (
                <div key={strength} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></div>
                  <span className="text-slate-200 text-sm sm:text-lg">{strength}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/10">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 group-hover:text-cyan-300 transition-colors">
              Certifications
            </h3>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 rounded-xl bg-slate-800/40 border border-white/5 hover:bg-slate-800/60 transition-colors">
                <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center bg-cyan-500/10 rounded-lg text-cyan-400">
                  <Cloud size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-white font-bold text-base sm:text-lg mb-1">
                    Cloud Computing (Elite)
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>NPTEL, IIT Kharagpur</span>
                    <span className="text-slate-600">|</span>
                    <span className="text-cyan-300 font-medium">2026</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10 flex flex-wrap gap-3 sm:gap-4 items-center">
            <a
              href="https://github.com/sahilmak24"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-slate-900/50 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-md"
            >
              <FaGithub size={19} />
            </a>
            <a
              href="https://www.linkedin.com/in/sahil-makwana-b9539a31b/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-slate-900/50 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-md"
            >
              <FaLinkedin size={19} />
            </a>
            <button
              type="button"
              aria-label="Copy email address"
              onClick={() => {
                navigator.clipboard.writeText('sahil.pravin.makwana@gmail.com');
                alert('Email address copied to clipboard!');
              }}
              className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-slate-900/50 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              <Mail size={19} />
            </button>
            <a
              href="tel:9579006627"
              aria-label="Call phone number"
              className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-slate-900/50 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-md"
            >
              <Phone size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
