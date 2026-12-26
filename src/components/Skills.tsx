import { motion } from 'framer-motion';
import { Cloud, Cpu, Database, Layout, Radio, Server } from 'lucide-react';
import type { ReactNode } from 'react';

interface SkillCategory {
  title: string;
  icon: ReactNode;
  accent: {
    hover: string;
    bgIcon: string;
    badge: string;
    line: string;
  };
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: <Layout size={24} />,
    accent: {
      hover: 'hover:border-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]',
      bgIcon: 'text-blue-500/10 group-hover:text-blue-500/20',
      badge: 'bg-blue-500/20 text-blue-400',
      line: 'bg-blue-500/50 group-hover:bg-blue-400',
    },
    skills: ['React.js', 'Vite', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Redux Toolkit'],
  },
  {
    title: 'Backend',
    icon: <Server size={24} />,
    accent: {
      hover: 'hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]',
      bgIcon: 'text-emerald-500/10 group-hover:text-emerald-500/20',
      badge: 'bg-emerald-500/20 text-emerald-400',
      line: 'bg-emerald-500/50 group-hover:bg-emerald-400',
    },
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Database & Cache',
    icon: <Database size={24} />,
    accent: {
      hover: 'hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]',
      bgIcon: 'text-cyan-500/10 group-hover:text-cyan-500/20',
      badge: 'bg-cyan-500/20 text-cyan-400',
      line: 'bg-cyan-500/50 group-hover:bg-cyan-400',
    },
    skills: ['PostgreSQL', 'Redis', 'Supabase'],
  },
  {
    title: 'Real-Time & Mobile',
    icon: <Radio size={24} />,
    accent: {
      hover: 'hover:border-purple-500/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]',
      bgIcon: 'text-purple-500/10 group-hover:text-purple-500/20',
      badge: 'bg-purple-500/20 text-purple-400',
      line: 'bg-purple-500/50 group-hover:bg-purple-400',
    },
    skills: ['WebRTC', 'LiveKit', 'Socket.IO', 'React Native (CLI)'],
  },
  {
    title: 'DevOps & Tools',
    icon: <Cloud size={24} />,
    accent: {
      hover: 'hover:border-amber-500/40 hover:shadow-[0_0_30px_rgba(245,158,11,0.2)]',
      bgIcon: 'text-amber-500/10 group-hover:text-amber-500/20',
      badge: 'bg-amber-500/20 text-amber-400',
      line: 'bg-amber-500/50 group-hover:bg-amber-400',
    },
    skills: ['Git', 'GitHub', 'k6', 'Render', 'Netlify', 'Contabo'],
  },
  {
    title: 'AI & Integrations',
    icon: <Cpu size={24} />,
    accent: {
      hover: 'hover:border-pink-500/40 hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]',
      bgIcon: 'text-pink-500/10 group-hover:text-pink-500/20',
      badge: 'bg-pink-500/20 text-pink-400',
      line: 'bg-pink-500/50 group-hover:bg-pink-400',
    },
    skills: ['Razorpay', 'face-api.js', 'AI-assisted development'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6 lg:px-12 w-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-slate-200 mb-16 flex items-center gap-4"
      >
        Technical Arsenal
        <div className="h-px bg-white/10 flex-grow ml-4"></div>
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SKILL_CATEGORIES.map((category, catIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03, y: -8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: catIdx * 0.08 }}
            className={`glass-panel p-8 group ${category.accent.hover} relative overflow-hidden`}
          >
            <div className={`absolute -right-8 -top-8 transition-colors duration-500 ${category.accent.bgIcon}`}>
              <div className="scale-[5] origin-top-right opacity-80">{category.icon}</div>
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-lg ${category.accent.badge}`}>{category.icon}</div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-col gap-3">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + index * 0.05, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className={`h-[2px] w-4 group-hover:w-6 transition-all duration-300 ${category.accent.line}`}
                    ></div>
                    <span className="text-slate-200 font-medium text-sm sm:text-base group-hover:text-white transition-colors">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
