import { useEffect, useState } from 'react';
import { ChevronDown, Database, Server, Code, Cpu, Globe, Cloud, Layers } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

const Hero = ({ onOpenResume }: { onOpenResume: () => void }) => {
  const [isDesktop, setIsDesktop] = useState(false);
  const { scrollY } = useScroll();

  // Scroll Parallax effects (desktop only so stacked mobile layout never overlaps)
  const textYOffset = useTransform(scrollY, [0, 800], [0, 120]);
  const visualYOffset = useTransform(scrollY, [0, 800], [0, -80]);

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
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);

    const handleMouseMove = (e: MouseEvent) => {
      if (!mq.matches) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <section className="min-h-screen flex flex-col justify-between relative px-4 sm:px-6 lg:px-12 pt-24 pb-8 sm:pt-28 sm:pb-10 overflow-hidden">
      <div className="w-full my-auto flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12">
        {/* Text Column */}
        <motion.div
          style={isDesktop ? { y: textYOffset } : undefined}
          className="space-y-4 sm:space-y-6 w-full lg:w-1/2 z-10 text-center lg:text-left"
        >
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-cyan-400 font-mono tracking-wider uppercase text-sm sm:text-lg lg:text-xl"
          >
            Hello, I am
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tighter"
          >
            Sahil Makwana
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-xl sm:text-3xl lg:text-5xl font-bold text-slate-300 tracking-tight"
          >
            I build <span className="gradient-text">production-ready software</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-slate-300 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-lg lg:text-xl leading-relaxed"
          >
            Full Stack Developer with 10+ months of experience building web, real-time, and mobile apps with React, Node.js, TypeScript, PostgreSQL, Redis, and React Native.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 sm:pt-4"
          >
            <button
              type="button"
              onClick={onOpenResume}
              className="relative group overflow-hidden px-7 py-3 sm:px-8 sm:py-4 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm sm:text-base font-medium hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all duration-300 cursor-pointer"
            >
              <span className="relative z-10">My Resume</span>
            </button>
          </motion.div>
        </motion.div>

        {/* MOBILE ORBIT VIEW (< lg): Natively sized to fit small screens without edge clipping */}
        <div className="flex lg:hidden w-full justify-center items-center py-2">
          <div className="relative w-[248px] h-[248px] sm:w-[310px] sm:h-[310px] flex items-center justify-center shrink-0">
            <div className="absolute w-20 h-20 bg-cyan-500/20 rounded-full blur-2xl animate-pulse" />

            {/* Central Core */}
            <div className="relative z-20 w-11 h-11 sm:w-14 sm:h-14 bg-gradient-to-tr from-cyan-600 to-purple-600 rounded-xl flex items-center justify-center shadow-[0_0_25px_rgba(6,182,212,0.5)] [animation:spin_20s_linear_infinite]">
              <div className="[animation:spin_20s_linear_infinite_reverse]">
                <Layers size={22} className="text-white" />
              </div>
            </div>

            {/* Inner Orbit */}
            <div className="absolute w-[104px] h-[104px] sm:w-[132px] sm:h-[132px] border border-cyan-500/30 rounded-full flex items-center justify-center [animation:spin_15s_linear_infinite]">
              <div className="absolute -top-3.5 w-7 h-7 sm:w-8 sm:h-8 bg-slate-900 border border-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.4)] [animation:spin_15s_linear_infinite_reverse]">
                <Code size={13} className="text-cyan-400" />
              </div>
              <div className="absolute -bottom-3.5 w-7 h-7 sm:w-8 sm:h-8 bg-slate-900 border border-purple-500 rounded-full flex items-center justify-center shadow-[0_0_12px_rgba(168,85,247,0.4)] [animation:spin_15s_linear_infinite_reverse]">
                <Server size={13} className="text-purple-400" />
              </div>
            </div>

            {/* Middle Orbit */}
            <div className="absolute w-[160px] h-[160px] sm:w-[204px] sm:h-[204px] border border-dashed border-purple-500/25 rounded-full flex items-center justify-center [animation:spin_25s_linear_infinite_reverse]">
              <div className="absolute -left-4 w-8 h-8 sm:w-9 sm:h-9 bg-slate-900 border border-blue-500 rounded-full flex items-center justify-center shadow-[0_0_12px_rgba(59,130,246,0.4)] [animation:spin_25s_linear_infinite]">
                <Database size={15} className="text-blue-400" />
              </div>
              <div className="absolute -right-4 w-8 h-8 sm:w-9 sm:h-9 bg-slate-900 border border-pink-500 rounded-full flex items-center justify-center shadow-[0_0_12px_rgba(236,72,153,0.4)] [animation:spin_25s_linear_infinite]">
                <Cpu size={15} className="text-pink-400" />
              </div>
            </div>

            {/* Outer Orbit (contained inside 248px wrapper with zero cutoff) */}
            <div className="absolute w-[212px] h-[212px] sm:w-[272px] sm:h-[272px] border border-slate-700/60 rounded-full flex items-center justify-center [animation:spin_40s_linear_infinite]">
              <div className="absolute top-3 right-3 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 bg-slate-900 border border-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_14px_rgba(16,185,129,0.4)] [animation:spin_40s_linear_infinite_reverse]">
                <Cloud size={17} className="text-emerald-400" />
              </div>
              <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 w-9 h-9 sm:w-10 sm:h-10 bg-slate-900 border border-amber-500 rounded-full flex items-center justify-center shadow-[0_0_14px_rgba(245,158,11,0.4)] [animation:spin_40s_linear_infinite_reverse]">
                <Globe size={17} className="text-amber-400" />
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP ORBIT VIEW (>= lg): Full interactive parallax orbit stage */}
        <motion.div
          style={
            isDesktop
              ? {
                y: visualYOffset,
                rotateX,
                rotateY,
                x: translateX,
              }
              : undefined
          }
          className="hidden lg:flex lg:w-1/2 relative justify-center items-center h-[580px] group cursor-default"
        >
              {/* Central Core */}
              <motion.div
                style={{ y: translateY }}
                className="absolute w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"
              />
              <div className="absolute w-24 h-24 bg-gradient-to-tr from-cyan-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.5)] z-20 [animation:spin_20s_linear_infinite] group-hover:[animation-play-state:paused] transition-transform duration-500 group-hover:scale-110">
                <div className="[animation:spin_20s_linear_infinite_reverse] group-hover:[animation-play-state:paused]">
                  <Layers size={40} className="text-white" />
                </div>
              </div>

                {/* Orbit 1 (Inner) */}
                <div className="absolute w-[260px] h-[260px] border border-cyan-500/30 rounded-full flex items-center justify-center [animation:spin_15s_linear_infinite] group-hover:[animation-play-state:paused]">
                  <div className="absolute -top-6 w-12 h-12 bg-slate-900 border border-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] [animation:spin_15s_linear_infinite_reverse] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(6,182,212,0.8)] transition-all duration-300 cursor-pointer">
                    <Code size={20} className="text-cyan-400" />
                  </div>
                  <div className="absolute -bottom-6 w-12 h-12 bg-slate-900 border border-purple-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)] [animation:spin_15s_linear_infinite_reverse] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] transition-all duration-300 cursor-pointer">
                    <Server size={20} className="text-purple-400" />
                  </div>
                </div>

                  {/* Orbit 2 (Middle) */}
                  <div className="absolute w-[400px] h-[400px] border border-dashed border-purple-500/20 rounded-full flex items-center justify-center [animation:spin_25s_linear_infinite_reverse] group-hover:[animation-play-state:paused]">
                    <div className="absolute -left-7 w-14 h-14 bg-slate-900 border border-blue-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.4)] [animation:spin_25s_linear_infinite] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] transition-all duration-300 cursor-pointer">
                      <Database size={24} className="text-blue-400" />
                    </div>
                    <div className="absolute -right-7 w-14 h-14 bg-slate-900 border border-pink-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.4)] [animation:spin_25s_linear_infinite] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(236,72,153,0.8)] transition-all duration-300 cursor-pointer">
                      <Cpu size={24} className="text-pink-400" />
                    </div>
                  </div>

                    {/* Orbit 3 (Outer) */}
                    <div className="absolute w-[560px] h-[560px] border border-slate-700/50 rounded-full flex items-center justify-center [animation:spin_40s_linear_infinite] group-hover:[animation-play-state:paused]">
                      <div className="absolute top-16 right-16 w-16 h-16 bg-slate-900 border border-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)] [animation:spin_40s_linear_infinite_reverse] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(16,185,129,0.8)] transition-all duration-300 cursor-pointer">
                        <Cloud size={28} className="text-emerald-400" />
                      </div>
                      <div className="absolute bottom-16 left-16 w-16 h-16 bg-slate-900 border border-amber-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.4)] [animation:spin_40s_linear_infinite_reverse] group-hover:[animation-play-state:paused] hover:scale-125 hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] transition-all duration-300 cursor-pointer">
                        <Globe size={28} className="text-amber-400" />
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Scroll Down Chevron */}
                <motion.a
                  href="#about"
                  aria-label="Scroll to About section"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="mx-auto mt-4 animate-bounce text-slate-400 hover:text-cyan-400 transition-colors z-10"
                >
                  <ChevronDown size={26} />
                </motion.a>
              </section>
              );
};

              export default Hero;
