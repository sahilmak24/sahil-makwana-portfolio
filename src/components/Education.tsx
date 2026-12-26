import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const credentials = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Sinhgad Institute of Management (SIOM), Pune (SPPU)",
      date: "2024 – 2026",
      score: "CGPA: 7.62"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "MES Garware College of Commerce, Pune",
      date: "2021 – 2024",
      score: "CGPA: 8.05"
    },
    {
      degree: "Cloud Computing (Elite)",
      institution: "NPTEL, IIT Kharagpur",
      date: "2026",
      score: "Elite Certification"
    }
  ];

  return (
    <section id="education" className="py-32 px-6 lg:px-12 w-full">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-slate-200 mb-16 flex items-center gap-4"
      >
        Education
        <div className="h-px bg-white/10 flex-grow ml-4"></div>
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">
        {credentials.map((cred, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel p-8 flex flex-col group hover:-translate-y-4 hover:border-cyan-500/40 hover:shadow-[0_20px_40px_rgba(6,182,212,0.15)] transition-all duration-500 relative overflow-hidden transform-gpu"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[60px] rounded-full group-hover:bg-cyan-500/20 transition-colors duration-500"></div>

            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-cyan-400 mb-8 group-hover:bg-cyan-500/20 group-hover:scale-110 group-hover:border-cyan-500/50 transition-all duration-300 relative z-10">
              <GraduationCap size={28} />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors line-clamp-3 relative z-10">
              {cred.degree}
            </h3>
            
            <p className="text-slate-400 text-lg mb-8 flex-grow relative z-10">
              {cred.institution}
            </p>
            
            <div className="pt-6 border-t border-white/10 flex flex-col gap-4 relative z-10">
              <div className="flex items-center gap-3 text-slate-300 text-sm font-mono">
                <Calendar size={16} className="text-cyan-500" />
                {cred.date}
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-sm font-mono">
                <Award size={16} className="text-cyan-500" />
                {cred.score}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-24 text-center"
      >
        <p className="text-slate-300 text-xl">
          Available for Full-Time Opportunities • <span className="text-black bg-white font-medium px-4 py-2 rounded-full inline-block mt-4 md:mt-0 md:ml-2">Let's build something great.</span>
        </p>
      </motion.div>
    </section>
  );
};

export default Education;
