import { AnimatePresence, motion } from 'framer-motion';
import { Layers, MessageSquareText, Sparkles, X } from 'lucide-react';
import ArchitectureFlow from './ArchitectureFlow';
import type { ProjectDeepDive } from '../data/knowledgeBase';

interface ProjectDeepDiveModalProps {
  project: ProjectDeepDive | null;
  onClose: () => void;
  onAskRag: (projectId: string, initialQuestion?: string) => void;
}

const ACCENT_STYLES: Record<ProjectDeepDive['accent'], { badge: string; bullet: string; border: string }> = {
  cyan: {
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    bullet: 'text-cyan-400',
    border: 'border-cyan-500/30',
  },
  blue: {
    badge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    bullet: 'text-blue-400',
    border: 'border-blue-500/30',
  },
  purple: {
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    bullet: 'text-purple-400',
    border: 'border-purple-500/30',
  },
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    bullet: 'text-emerald-400',
    border: 'border-emerald-500/30',
  },
  amber: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    bullet: 'text-amber-400',
    border: 'border-amber-500/30',
  },
};

const ProjectDeepDiveModal = ({ project, onClose, onAskRag }: ProjectDeepDiveModalProps) => {
  const styles = project ? ACCENT_STYLES[project.accent] : ACCENT_STYLES.cyan;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-4xl max-h-[90vh] sm:max-h-[88vh] bg-slate-950/95 border ${styles.border} rounded-2xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.8)] flex flex-col`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 p-4 sm:p-6 border-b border-white/10 bg-black/50">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                  <span className={`px-2.5 py-0.5 text-xs font-mono rounded-full border ${styles.badge}`}>
                    Architecture Deep Dive
                  </span>
                  <span className="text-xs font-mono text-slate-400">{project.period}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">{project.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">{project.tagline}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close architecture modal"
                className="text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X size={22} />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6">
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 sm:p-5">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  {project.role}
                </p>
                <p className="text-slate-200 text-sm leading-relaxed">{project.overview}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono bg-black/50 border border-white/10 rounded-md text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <ArchitectureFlow stages={project.architectureFlow} accent={project.accent} />

              {project.architectureDiagram && (
                <div className="bg-black/60 border border-white/10 rounded-xl p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 text-sm font-semibold text-white mb-3">
                    <div className="flex items-center gap-2">
                      <Layers size={16} className={styles.bullet} />
                      <span>System Topology Diagram</span>
                    </div>
                    <span className="sm:hidden text-[10px] font-mono text-slate-400">
                      Swipe →
                    </span>
                  </div>
                  <pre className="text-[10px] sm:text-xs font-mono text-cyan-200/90 overflow-x-auto leading-relaxed whitespace-pre pb-1">
                    {project.architectureDiagram}
                  </pre>
                </div>
              )}

              <div className="space-y-4">
                {project.sections.map((section) => (
                  <div
                    key={section.title}
                    className="bg-black/40 border border-white/10 rounded-xl p-5"
                  >
                    <h4 className="text-base font-bold text-white mb-3">{section.title}</h4>
                    <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className={`${styles.bullet} mt-0.5`}>▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Interactive RAG Prompts */}
              <div className="bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl p-5">
                <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Sparkles size={16} className="text-cyan-400" />
                    Ask Portfolio RAG Assistant about {project.title}
                  </div>
                  <button
                    onClick={() => {
                      const id = project.id;
                      onClose();
                      onAskRag(id);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-medium hover:bg-cyan-500/30 transition-colors cursor-pointer"
                  >
                    <MessageSquareText size={14} />
                    Open RAG Chat
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.sampleQuestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => {
                        const id = project.id;
                        onClose();
                        onAskRag(id, question);
                      }}
                      className="text-left text-xs px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors cursor-pointer"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDeepDiveModal;
