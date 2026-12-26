import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, ChevronDown, ChevronUp, Database, Send, X } from 'lucide-react';
import { KNOWLEDGE_CHUNKS } from '../data/knowledgeBase';
import { askPortfolioRag, type RetrievedChunk } from '../utils/ragEngine';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: RetrievedChunk[];
  mode?: 'local-rag' | 'remote-llm-rag';
  latencyMs?: number;
}

interface PortfolioRagAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  activeProjectId?: string;
  pendingQuestion?: string | null;
  onClearPendingQuestion?: () => void;
}

const DEFAULT_PROMPTS = [
  'How does Radiaant Mart prevent flash-sale overselling?',
  'Explain MangoBox’s 3-role architecture and 10-table PostgreSQL schema.',
  'How did Sahil solve the Android screen-share bug in Radiaant Meet?',
  'What is Sahil’s tech stack and education background?',
];

const renderFormattedText = (text: string) => {
  return text.split('\n').map((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={index} className="h-2" />;

    // Render **bold** spans safely without dangerouslySetInnerHTML
    const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={index} className="leading-relaxed">
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={i} className="font-semibold text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('_') && part.endsWith('_')) {
            return (
              <em key={i} className="text-slate-400">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </p>
    );
  });
};

const PortfolioRagAssistant = ({
  isOpen,
  onClose,
  activeProjectId,
  pendingQuestion,
  onClearPendingQuestion,
}: PortfolioRagAssistantProps) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm Sahil's **Portfolio RAG Assistant**. Ask me deep technical questions about **Radiaant Mart**, **Trackify (FOS)**, **PIVC**, **Radiaant Meet**, **MangoBox**, or Sahil's stack—I'll retrieve the exact architecture specs for you.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  const runQuery = async (question: string, projectScope?: string) => {
    const clean = question.trim();
    if (!clean || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await askPortfolioRag(clean, {
        projectId: projectScope ?? activeProjectId,
        topK: 3,
      });

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: result.answer,
        sources: result.sources,
        mode: result.mode,
        latencyMs: result.latencyMs,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && pendingQuestion) {
      void runQuery(pendingQuestion, activeProjectId);
      onClearPendingQuestion?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, pendingQuestion]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const toggleSources = (msgId: string) => {
    setExpandedSources((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[120] w-[calc(100vw-2rem)] sm:w-[440px] h-[580px] max-h-[82vh] bg-slate-950/95 border border-cyan-500/30 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10 bg-black/60">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    Portfolio RAG Assistant
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      Grounded
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Retrieves architecture specs across {KNOWLEDGE_CHUNKS.length} indexed chunks
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close RAG assistant"
                className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm space-y-1.5 ${
                      msg.role === 'user'
                        ? 'bg-cyan-500/20 border border-cyan-500/40 text-white rounded-br-sm'
                        : 'bg-white/[0.04] border border-white/10 text-slate-200 rounded-bl-sm'
                    }`}
                  >
                    {renderFormattedText(msg.text)}
                  </div>

                  {/* RAG Source Trace */}
                  {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-1.5 max-w-[90%]">
                      <button
                        onClick={() => toggleSources(msg.id)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        <Database size={12} />
                        <span>
                          RAG Context ({msg.sources.length} chunks • {msg.latencyMs ?? 1}ms •{' '}
                          {msg.mode === 'remote-llm-rag' ? 'LLM+RAG' : 'Local Retrieval'})
                        </span>
                        {expandedSources[msg.id] ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </button>

                      {expandedSources[msg.id] && (
                        <div className="mt-1.5 space-y-1.5">
                          {msg.sources.map((src) => (
                            <div
                              key={src.chunk.id}
                              className="p-2 rounded-lg bg-black/60 border border-white/10 text-[11px]"
                            >
                              <div className="flex items-center justify-between gap-2 text-cyan-300 font-mono">
                                <span>
                                  {src.chunk.projectTitle} · {src.chunk.section}
                                </span>
                                <span className="text-slate-400">score {src.score}</span>
                              </div>
                              {src.matchedTerms.length > 0 && (
                                <p className="text-slate-400 mt-1">
                                  Matched: {src.matchedTerms.join(', ')}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="text-xs font-mono text-cyan-400 animate-pulse">
                  Retrieving matching architecture chunks...
                </div>
              )}

              {/* Quick Suggestions */}
              {messages.length <= 2 && !isLoading && (
                <div className="pt-2 space-y-1.5">
                  <p className="text-[11px] font-mono text-slate-400">Suggested questions:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {DEFAULT_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        onClick={() => void runQuery(prompt)}
                        className="text-left text-[11px] px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void runQuery(input);
              }}
              className="p-3 border-t border-white/10 bg-black/60 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about flash-sale Lua gate, B2B RFQ, LiveKit..."
                className="flex-1 bg-white/[0.05] border border-white/10 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Send question"
                className="p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/30 disabled:opacity-40 transition-colors cursor-pointer"
              >
                <Send size={16} />
              </button>
            </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PortfolioRagAssistant;
