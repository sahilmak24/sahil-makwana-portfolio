import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-10 px-4 sm:px-6 lg:px-12 border-t border-white/10 mt-16 sm:mt-24 backdrop-blur-md bg-black/40">
      <div className="w-full flex flex-col items-center">
        <div className="flex gap-8 mb-8">
          <a href="https://github.com/sahilmak24" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 hover:-translate-y-1 transition-all duration-300">
            <FaGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/sahil-makwana-b9539a31b/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 hover:-translate-y-1 transition-all duration-300">
            <FaLinkedin size={24} />
          </a>
          <button onClick={() => { navigator.clipboard.writeText('sahil.pravin.makwana@gmail.com'); alert('Email address copied to clipboard!'); }} className="text-slate-400 hover:text-cyan-400 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            <Mail size={24} />
          </button>
          <a href="tel:9579006627" className="text-slate-400 hover:text-cyan-400 hover:-translate-y-1 transition-all duration-300">
            <Phone size={24} />
          </a>
        </div>
        
        <p className="text-slate-400 text-sm font-mono text-center">
          Designed & Built by <span className="text-slate-200 font-semibold">Sahil Makwana</span>
        </p>
        <p className="text-slate-500/80 text-xs font-mono mt-3 text-center">
          Powered by React, Tailwind CSS, & Framer Motion
        </p>
      </div>
    </footer>
  );
};

export default Footer;
