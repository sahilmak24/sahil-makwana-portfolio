import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';

const GetInTouch = () => {
  const contactLinks = [
    {
      name: 'Email',
      value: 'sahil.pravin.makwana@gmail.com',
      icon: <Mail className="text-cyan-500" size={24} />,
      link: 'mailto:sahil.pravin.makwana@gmail.com',
    },
    {
      name: 'GitHub',
      value: 'github.com/sahilmak24',
      icon: <FaGithub className="text-slate-300" size={24} />,
      link: 'https://github.com/sahilmak24',
    },
    {
      name: 'LinkedIn',
      value: 'Sahil Makwana',
      icon: <FaLinkedin className="text-blue-500" size={24} />,
      link: 'https://www.linkedin.com/in/sahil-makwana-b9539a31b/',
    },
    {
      name: 'Phone',
      value: '+91 9579006627',
      icon: <Phone className="text-green-500" size={24} />,
      link: 'tel:9579006627',
    },
  ];

  return (
    <section className="py-20 px-6 lg:px-12 relative" id="contact">
      <div className="w-full">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-100"
        >
          Get In Touch
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactLinks.map((contact, index) => (
            <motion.a
              key={contact.name}
              href={contact.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center p-6 rounded-2xl bg-slate-800/40 hover:bg-slate-800/60 border border-white/5 hover:border-cyan-500/30 hover:shadow-[0_20px_40px_rgba(6,182,212,0.15)] transition-all duration-500 group transform-gpu"
            >
              <div className="mr-6 transition-transform duration-300 group-hover:scale-110">
                {contact.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-200">{contact.name}</h3>
                <p className="text-slate-400 mt-1">{contact.value}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <span className="text-slate-300 text-lg sm:text-xl font-medium flex items-center">
            Available for Full-Time Opportunities <span className="text-slate-500 ml-4 hidden sm:inline">•</span>
          </span>
          <a 
            href="mailto:sahil.pravin.makwana@gmail.com" 
            className="bg-white text-black px-6 py-3 rounded-full font-semibold text-lg hover:bg-slate-200 transition-colors duration-300 hover:scale-105 active:scale-95"
          >
            Let's build something great.
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GetInTouch;
