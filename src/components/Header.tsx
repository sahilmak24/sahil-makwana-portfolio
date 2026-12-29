import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const Header = ({ onOpenResume }: { onOpenResume: () => void }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 py-4 px-4 sm:py-5 sm:px-6 lg:px-12 backdrop-blur-md bg-black/50 border-b border-white/10"
    >
      <div className="w-full flex items-center justify-between">
        <a href="#" className="flex items-center hover:opacity-80 transition-opacity">
          <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tighter">
            SM
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="px-4 py-2 text-sm font-medium text-cyan-400 border border-cyan-500/50 rounded-md hover:bg-cyan-500/10 transition-colors cursor-pointer"
          >
            Resume
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-3 py-1.5 text-xs font-medium text-cyan-300 border border-cyan-500/50 rounded-md bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors cursor-pointer"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:text-cyan-300 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden border-t border-white/10 mt-3 pt-3 pb-2"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:text-cyan-300 hover:bg-white/5 transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
