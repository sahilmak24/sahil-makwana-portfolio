import { motion } from 'framer-motion';
import { ArrowDownRight, Cpu, GitBranch } from 'lucide-react';
import type { ArchitectureStep, ProjectDeepDive } from '../data/knowledgeBase';

interface ArchitectureFlowProps {
  stages: ArchitectureStep[];
  accent: ProjectDeepDive['accent'];
  compact?: boolean;
}

const ACCENT_MAP: Record<
  ProjectDeepDive['accent'],
  {
    frameBorder: string;
    headerDot: string;
    node: string;
    railGlow: string;
    beam: string;
    tag: string;
    techIcon: string;
    techBorder: string;
    rowHover: string;
  }
> = {
  cyan: {
    frameBorder: 'border-cyan-500/25',
    headerDot: 'bg-cyan-400',
    node: 'bg-slate-950 border-cyan-400/70 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.35)]',
    railGlow: 'bg-cyan-500/25',
    beam: 'from-transparent via-cyan-400 to-transparent',
    tag: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    techIcon: 'text-cyan-400',
    techBorder: 'border-cyan-500/40',
    rowHover: 'hover:bg-cyan-500/[0.03]',
  },
  blue: {
    frameBorder: 'border-blue-500/25',
    headerDot: 'bg-blue-400',
    node: 'bg-slate-950 border-blue-400/70 text-blue-300 shadow-[0_0_10px_rgba(59,130,246,0.35)]',
    railGlow: 'bg-blue-500/25',
    beam: 'from-transparent via-blue-400 to-transparent',
    tag: 'bg-blue-500/10 text-blue-300 border-blue-500/25',
    techIcon: 'text-blue-400',
    techBorder: 'border-blue-500/40',
    rowHover: 'hover:bg-blue-500/[0.03]',
  },
  purple: {
    frameBorder: 'border-purple-500/25',
    headerDot: 'bg-purple-400',
    node: 'bg-slate-950 border-purple-400/70 text-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.35)]',
    railGlow: 'bg-purple-500/25',
    beam: 'from-transparent via-purple-400 to-transparent',
    tag: 'bg-purple-500/10 text-purple-300 border-purple-500/25',
    techIcon: 'text-purple-400',
    techBorder: 'border-purple-500/40',
    rowHover: 'hover:bg-purple-500/[0.03]',
  },
  emerald: {
    frameBorder: 'border-emerald-500/25',
    headerDot: 'bg-emerald-400',
    node: 'bg-slate-950 border-emerald-400/70 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.35)]',
    railGlow: 'bg-emerald-500/25',
    beam: 'from-transparent via-emerald-400 to-transparent',
    tag: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    techIcon: 'text-emerald-400',
    techBorder: 'border-emerald-500/40',
    rowHover: 'hover:bg-emerald-500/[0.03]',
  },
  amber: {
    frameBorder: 'border-amber-500/25',
    headerDot: 'bg-amber-400',
    node: 'bg-slate-950 border-amber-400/70 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.35)]',
    railGlow: 'bg-amber-500/25',
    beam: 'from-transparent via-amber-400 to-transparent',
    tag: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    techIcon: 'text-amber-400',
    techBorder: 'border-amber-500/40',
    rowHover: 'hover:bg-amber-500/[0.03]',
  },
};

const ArchitectureFlow = ({ stages, accent, compact = false }: ArchitectureFlowProps) => {
  const styles = ACCENT_MAP[accent];

  return (
    <div
      className={`rounded-xl bg-[#070b14]/90 border ${styles.frameBorder} overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.45)] ${compact ? 'mt-4 sm:mt-5' : ''
        }`}
    >
        {/* Shared Frame Title Bar */}
        <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-white/[0.03] border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`w-2 h-2 rounded-full animate-pulse shrink-0 ${styles.headerDot}`} />
            <GitBranch size={13} className="text-slate-400 shrink-0" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-slate-200 truncate">
              System Architecture
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400 shrink-0">
            {stages.length} Stages
          </span>
        </div>

                      {/* MOBILE VIEW (< md): Same blueprint structure proportioned for small screens */}
      <div className="md:hidden">
                      <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/[0.06] bg-black/30 text-[9px] font-mono uppercase tracking-wider text-slate-500">
                        <span className="pl-7">Operational &amp; Tech Flow</span>
                      </div>

                      <div className="relative">
                        {/* Compact Left Vertical Spine (centered through 20px circle at px-3 -> 12 + 10 = 22px -> left-[21px]) */}
                        <div
                          className={`absolute left-[21px] top-5 bottom-5 w-[2px] ${styles.railGlow} overflow-hidden pointer-events-none`}
                        >
                          <motion.div
                            className={`w-full h-14 bg-gradient-to-b ${styles.beam}`}
                            animate={{ y: ['-100%', '450%'] }}
                            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                          />
                        </div>

                        <div className="divide-y divide-white/[0.06]">
                          {stages.map((stage) => (
                            <div key={stage.step} className="relative px-3 py-3">
                              <div className="flex items-start gap-2.5">
                                <div
                                  className={`relative z-10 shrink-0 w-5 h-5 rounded-full border text-[9px] font-mono font-bold flex items-center justify-center mt-0.5 ${styles.node}`}
                                >
                                  {stage.step}
                  </div>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h5 className="text-xs font-semibold text-white leading-snug">
                              {stage.operationTitle}
                            </h5>
                            <span
                              className={`px-1.5 py-0.5 text-[9px] font-mono rounded border ${styles.tag}`}
                            >
                              {stage.tag}
                            </span>
                            {stage.connector && (
                              <span className="inline-flex items-center gap-0.5 text-[9px] font-mono text-slate-400">
                                <ArrowDownRight size={10} className={styles.techIcon} />
                                {stage.connector}
                              </span>
                            )}
                          </div>

                    <p className="text-[11px] text-slate-300 leading-relaxed break-words">
                      {stage.operation}
                    </p>

                    <div className={`pl-2.5 border-l-2 ${styles.techBorder} flex items-start gap-1.5 min-w-0`}>
                      <Cpu size={11} className={`${styles.techIcon} shrink-0 mt-0.5`} />
                      <p className="text-[10.5px] text-slate-200 font-mono leading-snug break-words min-w-0">
                        {stage.techWork}
                      </p>
                    </div>
                            </div>
                          </div>
                      </div>
            ))}
                  </div>
                </div>
              </div>

              {/* DESKTOP VIEW (>= md): 2-Column Blueprint Table */}
              <div className="hidden md:block">
                <div className="grid grid-cols-12 px-5 py-2 border-b border-white/[0.06] bg-black/30 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  <div className="col-span-7 pl-9">Operational Flow</div>
                  <div className="col-span-5 pl-5 border-l border-white/[0.06]">Technical Implementation</div>
                </div>

                <div className="relative">
                  <div
                    className={`absolute left-[33px] top-6 bottom-6 w-[2px] ${styles.railGlow} overflow-hidden pointer-events-none`}
                  >
                    <motion.div
                      className={`w-full h-16 bg-gradient-to-b ${styles.beam}`}
                      animate={{ y: ['-100%', '450%'] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>

                  <div className="divide-y divide-white/[0.06]">
                    {stages.map((stage) => (
                      <div
                        key={stage.step}
                        className={`relative px-5 ${compact ? 'py-3.5' : 'py-4'
                          } transition-colors duration-200 ${styles.rowHover}`}
                      >
                        <div className="grid grid-cols-12 items-center">
                          <div className="col-span-7 flex items-start gap-3.5 pr-5">
                            <div
                              className={`relative z-10 shrink-0 w-7 h-7 rounded-full border text-[10px] font-mono font-bold flex items-center justify-center mt-0.5 ${styles.node}`}
                            >
                              {stage.step}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h5 className="text-sm font-semibold text-white">
                                  {stage.operationTitle}
                                </h5>
                                <span
                                  className={`px-1.5 py-0.5 text-[9px] font-mono rounded border ${styles.tag}`}
                                >
                                  {stage.tag}
                                </span>
                                {stage.connector && (
                                  <span className="inline-flex items-center gap-0.5 text-[10px] font-mono text-slate-400">
                                    <ArrowDownRight size={11} className={styles.techIcon} />
                                    {stage.connector}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-300/90 mt-1 leading-relaxed">
                                {stage.operation}
                              </p>
                            </div>
                          </div>

                          <div className="col-span-5 pl-5 border-l border-white/[0.08]">
                            <div className="flex items-start gap-2">
                              <Cpu size={13} className={`${styles.techIcon} shrink-0 mt-0.5`} />
                              <p className="text-xs text-slate-200 font-mono leading-relaxed">
                                {stage.techWork}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
};

          export default ArchitectureFlow;
