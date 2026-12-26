import { motion } from 'framer-motion';

const Header = ({ onOpenResume }: { onOpenResume: () => void }) => {
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
  ];

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 py-6 px-6 lg:px-12 backdrop-blur-md bg-black/20 border-b border-white/5"
    >
      <div className="w-full flex items-center justify-between">
        <a href="#" className="flex items-center hover:opacity-80 transition-opacity">
          <span className="text-3xl md:text-4xl font-black text-white tracking-tighter">SM</span>
        </a>
        
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button 
            onClick={onOpenResume}
            className="px-4 py-2 text-sm font-medium text-cyan-400 border border-cyan-500/50 rounded-md hover:bg-cyan-500/10 transition-colors"
          >
            Resume
          </button>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
