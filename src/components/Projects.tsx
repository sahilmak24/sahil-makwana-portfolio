import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 lg:px-12 w-full">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-slate-200 mb-16 flex items-center gap-4"
      >
        <span className="text-cyan-500 font-mono text-xl font-normal">03.</span> Additional Projects
        <div className="h-px bg-white/10 flex-grow ml-4"></div>
      </motion.h2>

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-panel group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <h3 className="text-2xl font-bold text-white mb-2 relative z-10 group-hover:text-cyan-300 transition-colors">SchoolKonnect — Management</h3>
          <p className="text-cyan-400 font-mono text-xs mb-6 relative z-10 tracking-wide">PHP | MySQL | HTML5 | CSS3</p>
          
          <p className="text-slate-300 leading-relaxed font-light relative z-10">
            Developed a centralized school management system featuring a custom Role-Based Access Control (RBAC) architecture for Admins, Teachers, Parents, and Students. Designed complex relational database schemas to effectively manage academic records, assignments, and digital notices.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-panel group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <h3 className="text-2xl font-bold text-white mb-2 relative z-10 group-hover:text-purple-300 transition-colors">Waste-to-Best E-Commerce</h3>
          <p className="text-purple-400 font-mono text-xs mb-6 relative z-10 tracking-wide">Full-Stack PHP | SQL</p>
          
          <p className="text-slate-300 leading-relaxed font-light relative z-10">
            Built an innovative online marketplace aimed at turning discarded materials into marketable products. Implemented full shopping cart functionality, secure checkout flows, and real-time inventory management.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
