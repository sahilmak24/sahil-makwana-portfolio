import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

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
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[85vh] bg-slate-900 border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black/60">
              <h3 className="text-white font-medium">Sahil Makwana - Resume</h3>
              <button 
                onClick={onClose}
                className="text-slate-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-grow w-full h-full bg-slate-200 overflow-hidden relative">
              {/* Using a wider width and height pushes both the vertical and horizontal native PDF scrollbars outside the visible area */}
              <div className="absolute top-0 left-0 w-[calc(100%+20px)] h-[calc(100%+20px)]">
                <iframe 
                  src="/Sahil_Makwana_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH" 
                  className="w-full h-full border-none"
                  title="Sahil Makwana Resume"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
