import { useEffect } from 'react';
import { ChevronDown, Database, Server, Code, Cpu, Globe, Cloud, Layers } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

const Hero = ({ onOpenResume }: { onOpenResume: () => void }) => {
  const { scrollY } = useScroll();
  
  // Scroll Parallax effects
  const textYOffset = useTransform(scrollY, [0, 800], [0, 150]);
  const visualYOffset = useTransform(scrollY, [0, 800], [0, -100]);

  // Cursor Parallax effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 150 };
  const cursorXSpring = useSpring(mouseX, springConfig);
  const cursorYSpring = useSpring(mouseY, springConfig);

  const rotateX = useTransform(cursorYSpring, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(cursorXSpring, [-0.5, 0.5], [-15, 15]);
  const translateX = useTransform(cursorXSpring, [-0.5, 0.5], [-30, 30]);
  const translateY = useTransform(cursorYSpring, [-0.5, 0.5], [-30, 30]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="min-h-screen flex flex-col justify-center relative px-6 lg:px-12 overflow-hidden">
      <div className="w-full pt-20 flex flex-col lg:flex-row items-center justify-between gap-12">
        <motion.div 
          style={{ y: textYOffset }}
          className="space-y-6 lg:w-1/2 z-10"
        >
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-cyan-400 font-mono tracking-wider uppercase text-base sm:text-lg lg:text-xl"
          >
            Hello, I am
          </motion.h2>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tighter"
          >
            Sahil Makwana
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-2xl sm:text-3xl lg:text-5xl font-bold text-slate-300 mt-2 tracking-tight"
          >
            I build <span className="gradient-text">production-ready software</span>.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-slate-300 max-w-2xl text-lg sm:text-xl mt-8 leading-relaxed"
          >
            Full Stack Developer with 10+ months of experience building web, real-time, and mobile apps with React, Node.js, TypeScript, PostgreSQL, Redis, and React Native.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex flex-wrap items-center gap-6 mt-12"
          >
            <button onClick={onOpenResume} className="relative group overflow-hidden px-8 py-4 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-medium hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all duration-300">
              <span className="relative z-10">My Resume</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Right side animation */}
        <motion.div 
          style={{ 
            y: visualYOffset,
            rotateX,
            rotateY,
            x: translateX,
          }}
          className="hidden lg:flex lg:w-1/2 relative justify-center items-center h-[600px] group cursor-default"
        >
          {/* Central Core */}
          <motion.div style={{ y: translateY }} className="absolute w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute w-24 h-24 bg-gradient-to-tr from-cyan-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.5)] z-20 [animation:spin_20s_linear_infinite] group-hover:[animation-play-state:paused] transition-transform duration-500 group-hover:scale-110">
            <div className="[animation:spin_20s_linear_infinite_reverse] group-hover:[animation-play-state:paused]">
              <Layers size={40} className="text-white" />
            </div>
          </div>

          {/* Orbit 1 (Inner) */}
          <div className="absolute w-[260px] h-[260px] border border-cyan-500/30 rounded-full flex items-center justify-center [animation:spin_15s_linear_infinite] group-hover:[animation-play-state:paused]">
            {/* Frontend Icon */}
            <div className="absolute -top-6 w-12 h-12 bg-slate-900 border border-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] [animation:spin_15s_linear_infinite_reverse] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(6,182,212,0.8)] transition-all duration-300 cursor-pointer">
              <Code size={20} className="text-cyan-400" />
            </div>
            
            {/* Backend Icon */}
            <div className="absolute -bottom-6 w-12 h-12 bg-slate-900 border border-purple-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)] [animation:spin_15s_linear_infinite_reverse] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] transition-all duration-300 cursor-pointer">
              <Server size={20} className="text-purple-400" />
            </div>
          </div>

          {/* Orbit 2 (Middle) */}
          <div className="absolute w-[400px] h-[400px] border border-dashed border-purple-500/20 rounded-full flex items-center justify-center [animation:spin_25s_linear_infinite_reverse] group-hover:[animation-play-state:paused]">
            {/* Database Icon */}
            <div className="absolute -left-7 w-14 h-14 bg-slate-900 border border-blue-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.4)] [animation:spin_25s_linear_infinite] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] transition-all duration-300 cursor-pointer">
              <Database size={24} className="text-blue-400" />
            </div>

            {/* AI/Compute Icon */}
            <div className="absolute -right-7 w-14 h-14 bg-slate-900 border border-pink-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.4)] [animation:spin_25s_linear_infinite] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(236,72,153,0.8)] transition-all duration-300 cursor-pointer">
              <Cpu size={24} className="text-pink-400" />
            </div>
          </div>

          {/* Orbit 3 (Outer) */}
          <div className="absolute w-[560px] h-[560px] border border-slate-700/50 rounded-full flex items-center justify-center [animation:spin_40s_linear_infinite] group-hover:[animation-play-state:paused]">
            {/* Cloud Icon */}
            <div className="absolute top-16 right-16 w-16 h-16 bg-slate-900 border border-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)] [animation:spin_40s_linear_infinite_reverse] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(16,185,129,0.8)] transition-all duration-300 cursor-pointer">
              <Cloud size={28} className="text-emerald-400" />
            </div>

            {/* Global/Web Icon */}
            <div className="absolute bottom-16 left-16 w-16 h-16 bg-slate-900 border border-amber-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.4)] [animation:spin_40s_linear_infinite_reverse] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] transition-all duration-300 cursor-pointer">
              <Globe size={28} className="text-amber-400" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-slate-500"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
};

export default Hero;
