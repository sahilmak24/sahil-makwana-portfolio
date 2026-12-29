import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const credentials = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Sinhgad Institute of Management (SIOM), Pune (SPPU)',
      date: '2024 – 2026',
      score: 'CGPA: 7.62',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'MES Garware College of Commerce, Pune',
      date: '2021 – 2024',
      score: 'CGPA: 8.05',
    },
    {
      degree: 'Cloud Computing (Elite)',
      institution: 'NPTEL, IIT Kharagpur',
      date: '2026',
      score: 'Elite Certification',
    },
  ];

  return (
    <section id="education" className="py-16 md:py-24 px-3 sm:px-6 lg:px-12 w-full">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-200 mb-8 sm:mb-14 flex items-center gap-4">
        Education
        <div className="h-px bg-white/10 flex-grow ml-2 sm:ml-4"></div>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
        {credentials.map((cred) => (
          <div
            key={cred.degree}
            className="glass-panel p-5 sm:p-8 flex flex-col group md:hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-[0_20px_40px_rgba(6,182,212,0.15)] transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[60px] rounded-full group-hover:bg-cyan-500/20 transition-colors duration-500 pointer-events-none"></div>

            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-cyan-400 mb-5 sm:mb-8 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-all duration-300 relative z-10">
              <GraduationCap size={26} />
            </div>

            <h3 className="text-lg sm:text-2xl font-bold text-white mb-2 sm:mb-4 group-hover:text-cyan-300 transition-colors relative z-10">
              {cred.degree}
            </h3>

            <p className="text-slate-400 text-sm sm:text-lg mb-5 sm:mb-8 flex-grow relative z-10">
              {cred.institution}
            </p>

            <div className="pt-4 sm:pt-6 border-t border-white/10 flex flex-col gap-2.5 sm:gap-4 relative z-10">
              <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm font-mono">
                <Calendar size={15} className="text-cyan-500 shrink-0" />
                <span>{cred.date}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm font-mono">
                <Award size={15} className="text-cyan-500 shrink-0" />
                <span>{cred.score}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 sm:mt-16 text-center">
        <p className="text-slate-300 text-sm sm:text-xl flex flex-col sm:flex-row items-center justify-center gap-3">
          <span>Available for Full-Time Opportunities</span>
          <span className="hidden sm:inline text-slate-500">•</span>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sahil.pravin.makwana@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="text-black bg-white font-medium px-4 py-2 rounded-full inline-block text-sm sm:text-base hover:bg-slate-200 transition-colors duration-300 hover:scale-105 active:scale-95"
            >
              Let's build something great.
        </a>
      </p>
    </div>
    </section >
  );
};

export default Education;
