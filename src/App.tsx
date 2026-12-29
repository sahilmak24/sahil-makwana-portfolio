import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useMotionValue } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import GetInTouch from './components/GetInTouch';
import ProjectDeepDiveModal from './components/ProjectDeepDiveModal';
import PortfolioRagAssistant from './components/PortfolioRagAssistant';
import { PROJECT_DEEP_DIVES } from './data/knowledgeBase';

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [deepDiveProjectId, setDeepDiveProjectId] = useState<string | null>(null);
  const [isRagOpen, setIsRagOpen] = useState(false);
  const [ragProjectId, setRagProjectId] = useState<string | undefined>(undefined);
  const [pendingRagQuestion, setPendingRagQuestion] = useState<string | null>(null);

  const handleOpenRag = (projectId?: string, initialQuestion?: string) => {
    setRagProjectId(projectId);
    if (initialQuestion) {
      setPendingRagQuestion(initialQuestion);
    } else if (projectId && PROJECT_DEEP_DIVES[projectId]) {
      setPendingRagQuestion(`Give me an architectural overview of ${PROJECT_DEEP_DIVES[projectId].title}.`);
    }
    setIsRagOpen(true);
  };
  
  // Scroll Progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Custom Cursor
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    window.addEventListener("mousemove", moveCursor);
    
    // Prevent the browser from restoring the previous scroll position on refresh
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <div className="relative z-10 min-h-screen font-sans overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 z-[9999] shadow-[0_0_15px_rgba(6,182,212,0.8)]"
        style={{ scaleX }}
      />
      
      {/* Custom Trailing Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-400/50 pointer-events-none z-[9999] items-center justify-center hidden md:flex"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(6,182,212,1)]" />
      </motion.div>

      <Header onOpenResume={() => setIsResumeOpen(true)} />
      <Hero onOpenResume={() => setIsResumeOpen(true)} />
      <About />
      <Experience
        onOpenDeepDive={(projectId) => setDeepDiveProjectId(projectId)}
        onAskRag={(projectId) => handleOpenRag(projectId)}
      />
      <Skills />
      <Education />
      <GetInTouch />
      <Footer />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <ProjectDeepDiveModal
        project={deepDiveProjectId ? (PROJECT_DEEP_DIVES[deepDiveProjectId] ?? null) : null}
        onClose={() => setDeepDiveProjectId(null)}
        onAskRag={(projectId, initialQuestion) => handleOpenRag(projectId, initialQuestion)}
      />
      <PortfolioRagAssistant
        isOpen={isRagOpen}
        onClose={() => setIsRagOpen(false)}
        activeProjectId={ragProjectId}
        pendingQuestion={pendingRagQuestion}
        onClearPendingQuestion={() => setPendingRagQuestion(null)}
      />
    </div>
  );
}

export default App;
