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

  const ProjectActionButtons = ({
    projectId,
    onOpenDeepDive,
    onAskRag,
  }: {
    projectId: string;
    onOpenDeepDive: (projectId: string) => void;
    onAskRag: (projectId: string) => void;
  }) => (
    <div className="flex flex-wrap items-center gap-2 mt-4 pt-3.5 border-t border-white/10">
      <button
        type="button"
        onClick={() => onOpenDeepDive(projectId)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-colors cursor-pointer"
      >
        <Layers size={13} className="text-cyan-400 shrink-0" />
        <span>Architecture &amp; Deep Dive</span>
      </button>
      <button
        type="button"
        onClick={() => onAskRag(projectId)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs font-medium text-cyan-300 hover:bg-cyan-500/20 transition-colors cursor-pointer"
      >
        <Sparkles size={13} className="shrink-0" />
        <span>Ask AI about this</span>
      </button>
    </div>
  );

  const ProjectContent = ({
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
        <>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-3">
            <h4 className="text-lg sm:text-xl font-bold text-white">{project.title}</h4>
            <span className="text-slate-400 text-xs sm:text-sm sm:border-l sm:border-slate-600 sm:pl-2">
              — {project.subtitle}
            </span>
          </div>

          <ul className="space-y-2 text-slate-200 text-xs sm:text-sm leading-relaxed">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2.5 sm:gap-3">
                <span className={`${project.bulletColor} mt-0.5 shrink-0`}>▹</span>
                <span className="min-w-0 break-words">{bullet}</span>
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

        <ProjectActionButtons
          projectId={project.id}
          onOpenDeepDive={onOpenDeepDive}
          onAskRag={onAskRag}
        />
      </>
    );
  };

    const Experience = ({ onOpenDeepDive, onAskRag }: ExperienceProps) => {
      return (
          <section id="experience" className="py-16 md:py-24 px-3 sm:px-6 lg:px-12 w-full">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-200 mb-8 sm:mb-14 flex items-center gap-4">
              Professional Experience
              <div className="h-px bg-white/10 flex-grow ml-2 sm:ml-4"></div>
            </h2>

                {/* MOBILE EXPERIENCE VIEW (< md): Full-width native stack without left timeline indentation */}
                <div className="md:hidden space-y-5">
                  <div className="rounded-2xl bg-black/70 border border-white/10 backdrop-blur-xl p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-white">Full Stack Developer</h3>
                      <span className="px-2.5 py-0.5 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 font-mono text-[11px]">
                        Feb 2026 – Present
                      </span>
                    </div>
                    <h4 className="text-sm text-cyan-400 font-medium">
                      Radiaant Captive India Pvt. Ltd. · Pune
                    </h4>
                  </div>

                    <div className="space-y-4">
                      {EXPERIENCE_PROJECTS.map((project) => (
                        <div
                          key={project.id}
                          className="rounded-2xl bg-black/70 border border-white/10 backdrop-blur-xl p-3.5"
                        >
                          <ProjectContent
                            project={project}
                            onOpenDeepDive={onOpenDeepDive}
                            onAskRag={onAskRag}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* DESKTOP EXPERIENCE VIEW (>= md): Timeline rail + glass panel */}
                  <div className="hidden md:block relative border-l border-white/10 ml-4 lg:ml-8 space-y-12 pb-6">
                    <div className="relative pl-10 lg:pl-14 group">
                      <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] group-hover:scale-125 transition-transform duration-300"></div>

                      <div className="glass-panel p-8 lg:p-10 hover:border-cyan-500/50 hover:shadow-[0_20px_40px_rgba(6,182,212,0.15)] transition-all relative">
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
                            <div
                              key={project.id}
                              className="bg-black/40 p-6 rounded-xl border border-white/10"
                            >
                              <ProjectContent
                                project={project}
                                onOpenDeepDive={onOpenDeepDive}
                                onAskRag={onAskRag}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                  </div>
                </div>
              </section>
              );
};

              export default Experience;
