import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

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
    <section className="py-16 md:py-24 px-3 sm:px-6 lg:px-12 relative" id="contact">
      <div className="w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-slate-100">
          Get In Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {contactLinks.map((contact) => (
            <a
              key={contact.name}
              href={contact.link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center p-4 sm:p-6 rounded-2xl bg-slate-800/40 hover:bg-slate-800/60 border border-white/5 hover:border-cyan-500/30 hover:shadow-[0_20px_40px_rgba(6,182,212,0.15)] transition-all duration-300 group min-w-0 md:hover:-translate-y-1"
            >
              <div className="mr-4 sm:mr-6 shrink-0 transition-transform duration-300 group-hover:scale-110">
                {contact.icon}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base sm:text-lg font-semibold text-slate-200">{contact.name}</h3>
                <p className="text-slate-400 mt-0.5 text-xs sm:text-base break-all sm:break-normal">
                  {contact.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-center">
          <span className="text-slate-300 text-base sm:text-xl font-medium flex items-center">
            Available for Full-Time Opportunities{' '}
            <span className="text-slate-500 ml-4 hidden sm:inline">•</span>
          </span>
          <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=sahil.pravin.makwana@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="bg-white text-black px-6 py-3 rounded-full font-semibold text-sm sm:text-lg hover:bg-slate-200 transition-colors duration-300 hover:scale-105 active:scale-95"
          >
          Let's build something great.
        </a>
      </div>
    </div>
    </section >
  );
};

export default GetInTouch;
