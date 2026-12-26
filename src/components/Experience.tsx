import { motion } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import ArchitectureFlow from './ArchitectureFlow';
import { PROJECT_DEEP_DIVES, type ProjectDeepDive } from '../data/knowledgeBase';

interface ExperienceProps {
  onOpenDeepDive: (projectId: string) => void;
  onAskRag: (projectId: string) => void;
}

interface ExperienceProjectItem {
  id: string;
  title: string;
  subtitle: string;
  bulletColor: string;
  bullets: string[];
}

const EXPERIENCE_PROJECTS: ExperienceProjectItem[] = [
  {
    id: 'radiaant-mart',
    title: 'Radiaant Mart',
    subtitle: 'multi-seller electronics marketplace (retail + wholesale)',
    bulletColor: 'text-cyan-500',
    bullets: [
      'Built a Redis + PostgreSQL stock-holding system tested with k6 for 10,000 concurrent users, connection pooling (2,000+ → 60 DB connections), and <50ms typo-tolerant search across 10,00,000+ products.',
      'Delivered retail + B2B checkout (GST check, seller KYC, bulk pricing, RFQs, Razorpay GST invoices/TDS/TCS), Argon2id auth, rotating refresh tokens, 2FA, and AES-256 bank detail encryption.',
    ],
  },
  {
    id: 'trackify',
    title: 'Trackify (FOS)',
    subtitle: 'field officer trip tracking (web admin portal)',
    bulletColor: 'text-blue-500',
    bullets: [
      'Built the React admin portal for 3 roles (Super Admin, HOD, Team Lead) with dashboards, team structure, and live officer map tracking via Socket.IO.',
      'Added attendance, trip, and reimbursement reports plus bulk Excel upload for daily targets.',
    ],
  },
  {
    id: 'pivc',
    title: 'PIVC',
    subtitle: 'insurance video verification platform (team project)',
    bulletColor: 'text-purple-500',
    bullets: [
      'Built the video verification workflow, QA review dashboard, and improved face matching using React, Node.js, and PostgreSQL.',
    ],
  },
  {
    id: 'radiaant-meet',
    title: 'Radiaant Meet',
    subtitle: 'video meeting app (web + Android)',
    bulletColor: 'text-emerald-500',
    bullets: [
      'Built the React website and Node.js server (Render) on LiveKit with chat, whiteboard, reactions, live captions, device selection, virtual backgrounds, speaker pin, and late-joiner chat history.',
      'Implemented screen-capture blocking, rotating watermarks (name, email, time), and fixed the Android screen-share/recording capture conflict.',
    ],
  },
  {
    id: 'mangobox',
    title: 'MangoBox',
    subtitle: 'mango ordering mobile app (React Native)',
    bulletColor: 'text-amber-500',
    bullets: [
      'Built a React Native + TypeScript app with 3 roles (Customer, Vendor, Admin), managing cart, orders, favorites, and vendor products via Redux Toolkit and React Navigation.',
      'Designed the 10-table PostgreSQL database and end-to-end order lifecycle: customer places order, vendor updates status, customer tracks progress.',
    ],
  },
];

const ExperienceProjectCard = ({
  project,
  onOpenDeepDive,
  onAskRag,
}: {
  project: ExperienceProjectItem;
  onOpenDeepDive: (projectId: string) => void;
  onAskRag: (projectId: string) => void;
}) => {
  const deepDive: ProjectDeepDive | undefined = PROJECT_DEEP_DIVES[project.id];

  return (
    <div className="bg-black/30 p-6 rounded-xl border border-white/5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
        <h4 className="text-xl font-bold text-white">{project.title}</h4>
        <span className="text-slate-400 text-sm sm:border-l sm:border-slate-600 sm:pl-2">
          — {project.subtitle}
        </span>
      </div>

      <ul className="space-y-2 text-slate-200 text-sm leading-relaxed">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span className={`${project.bulletColor} mt-0.5`}>▹</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {deepDive && (
        <ArchitectureFlow
          stages={deepDive.architectureFlow}
          accent={deepDive.accent}
          compact
        />
      )}

      <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-white/5">
        <button
          type="button"
          onClick={() => onOpenDeepDive(project.id)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-colors cursor-pointer"
        >
          <Layers size={13} className="text-cyan-400" />
          Architecture & Deep Dive
        </button>
        <button
          type="button"
          onClick={() => onAskRag(project.id)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs font-medium text-cyan-300 hover:bg-cyan-500/20 transition-colors cursor-pointer"
        >
          <Sparkles size={13} />
          Ask AI about this
        </button>
      </div>
    </div>
  );
};

const Experience = ({ onOpenDeepDive, onAskRag }: ExperienceProps) => {
  return (
    <section id="experience" className="py-32 px-6 lg:px-12 w-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-slate-200 mb-20 flex items-center gap-4"
      >
        Professional Experience
        <div className="h-px bg-white/10 flex-grow ml-4"></div>
      </motion.h2>

      <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-16 pb-8">
        <div className="relative pl-8 md:pl-16 group">
          <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] group-hover:scale-125 transition-transform duration-300"></div>

          <motion.div
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel p-8 md:p-10 hover:border-cyan-500/50 hover:shadow-[0_20px_40px_rgba(6,182,212,0.15)] transition-all relative transform-gpu"
          >
            <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  Full Stack Developer
                </h3>
                <h4 className="text-lg text-cyan-400 font-medium mt-1">
                  Radiaant Captive India Pvt. Ltd. · Pune
                </h4>
              </div>
              <div className="text-left xl:text-right">
                <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300 font-mono text-sm">
                  Feb 2026 – Present
                </span>
              </div>
            </div>

            <div className="space-y-6">
              {EXPERIENCE_PROJECTS.map((project) => (
                <ExperienceProjectCard
                  key={project.id}
                  project={project}
                  onOpenDeepDive={onOpenDeepDive}
                  onAskRag={onAskRag}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
