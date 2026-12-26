import { motion } from 'framer-motion';
import { Cloud, Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 lg:px-12 w-full">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-slate-200 mb-16 flex items-center gap-4"
      >
        About Me
        <div className="h-px bg-white/10 flex-grow ml-4"></div>
      </motion.h2>
      
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          whileHover={{ scale: 1.02, rotateY: 2, rotateX: -2 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel p-8 md:p-12 group transform-gpu"
        >
          <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-cyan-300 transition-colors">My Background</h3>
          <div className="space-y-4 text-slate-200 text-lg leading-relaxed">
            <p>
              I am a <span className="text-cyan-400 font-medium">Full Stack Developer</span> with 10+ months of experience building web, real-time, and mobile applications with React, Node.js, TypeScript, PostgreSQL, Redis, and React Native.
            </p>
            <p>
              At Radiaant Captive India, I have worked across live production systems—building a high-traffic multi-seller marketplace, a field officer tracking portal, an insurance video verification platform, a WebRTC video meeting app, and a multi-role mobile ordering app.
            </p>
          </div>

          {/* Key Strengths */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-cyan-300 transition-colors">Key Strengths</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-slate-200 text-lg">Problem-solving</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-slate-200 text-lg">Leadership</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-slate-200 text-lg">Teamwork</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-slate-200 text-lg">Communication Skills</span>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-cyan-300 transition-colors">Certifications</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/40 border border-white/5 hover:bg-slate-800/60 transition-colors cursor-pointer">
                <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400">
                  <Cloud size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Cloud Computing (Elite)</h4>
                  <p className="text-slate-400 text-sm flex items-center gap-2">
                    <span>NPTEL, IIT Kharagpur</span>
                    <span className="text-slate-600">|</span>
                    <span>2026</span>
                  </p>
                </div>
              </div>
              
              {/* You can duplicate the block above for more certifications */}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap gap-4 items-center">
            <a href="https://github.com/sahilmak24" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/50 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-md">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/sahil-makwana-b9539a31b/" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/50 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-md">
              <FaLinkedin size={20} />
            </a>
            <button onClick={() => { navigator.clipboard.writeText('sahil.pravin.makwana@gmail.com'); alert('Email address copied to clipboard!'); }} className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/50 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-md cursor-pointer">
              <Mail size={20} />
            </button>
            <a href="tel:9579006627" className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/50 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-md">
              <Phone size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
