import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[88vh] sm:h-[85vh] bg-slate-900 border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-2 p-3.5 sm:p-4 border-b border-white/10 bg-black/60">
              <h3 className="text-white font-medium text-sm sm:text-base">
                Sahil Makwana - Resume
              </h3>
              <div className="flex items-center gap-2">
                <a
                  href="/Sahil_Makwana_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
                >
                  <ExternalLink size={13} />
                  <span>Open</span>
                </a>
                <a
                  href="/Sahil_Makwana_Resume.pdf"
                  download="Sahil_Makwana_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-xs font-medium text-cyan-300 hover:bg-cyan-500/30 transition-colors"
                >
                  <Download size={13} />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="text-slate-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10 cursor-pointer"
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            {/* Desktop PDF Iframe */}
            <div className="hidden md:block flex-grow w-full h-full bg-slate-200 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-[calc(100%+20px)] h-[calc(100%+20px)]">
                <iframe
                  src="/Sahil_Makwana_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
                  className="w-full h-full border-none"
                  title="Sahil Makwana Resume"
                />
              </div>
            </div>

            {/* Mobile Friendly Resume Preview (Mobile browsers cannot embed PDFs in iframes) */}
            <div className="block md:hidden flex-grow overflow-y-auto p-4 space-y-4 bg-slate-950 text-slate-200 text-xs leading-relaxed">
              <div className="border-b border-white/10 pb-3">
                <h4 className="text-lg font-bold text-white">SAHIL MAKWANA</h4>
                <p className="text-cyan-400 font-medium">Full Stack Developer · Pune, Maharashtra</p>
                <p className="text-slate-400 mt-1">
                  +91 9579006627 · sahil.pravin.makwana@gmail.com
                </p>
              </div>

              <div>
                <h5 className="font-mono uppercase tracking-wider text-cyan-300 text-[11px] mb-1">
                  Summary
                </h5>
                <p className="text-slate-300">
                  Full Stack Developer with 10+ months of experience building web, real-time, and mobile apps with React, Node.js, TypeScript, PostgreSQL, Redis, and React Native.
                </p>
              </div>

              <div>
                <h5 className="font-mono uppercase tracking-wider text-cyan-300 text-[11px] mb-1.5">
                  Experience · Radiaant Captive India Pvt. Ltd. (Feb 2026 – Present)
                </h5>
                <ul className="space-y-1.5 text-slate-300">
                  <li><strong className="text-white">Radiaant Mart:</strong> Redis + PostgreSQL flash-sale holds (10k k6 users), pooling (2,000+ → 60 DB conns), &lt;50ms search, B2B/Razorpay GST invoices, Argon2id &amp; AES-256.</li>
                  <li><strong className="text-white">Trackify (FOS):</strong> 3-role RBAC portal, live Socket.IO GPS map, reimbursement &amp; Excel reports.</li>
                  <li><strong className="text-white">PIVC:</strong> Video verification workflow, QA dashboard &amp; face-api.js matching.</li>
                  <li><strong className="text-white">Radiaant Meet:</strong> Web + Android LiveKit meeting app, watermarks, data channels &amp; Android capture fix.</li>
                  <li><strong className="text-white">MangoBox:</strong> 3-role React Native + TypeScript app with Redux Toolkit &amp; 10-table PostgreSQL schema.</li>
                </ul>
              </div>

              <div>
                <h5 className="font-mono uppercase tracking-wider text-cyan-300 text-[11px] mb-1">
                  Education &amp; Certification
                </h5>
                <p className="text-slate-300">
                  MCA — SIOM Pune (2024–2026, CGPA: 7.62) · BCA — MES Garware College (2021–2024, CGPA: 8.05) · Cloud Computing Elite (NPTEL, IIT Kharagpur, 2026).
                </p>
              </div>

              <a
                href="/Sahil_Makwana_Resume.pdf"
                download="Sahil_Makwana_Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-semibold"
              >
                <Download size={15} />
                Download Full PDF Resume
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
