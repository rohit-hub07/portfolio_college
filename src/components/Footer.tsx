import { motion } from 'framer-motion';
import { Heart, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <GithubIcon size={20} />,
      href: 'https://github.com/rohit-hub07',
      label: 'GitHub',
    },
    {
      icon: <LinkedinIcon size={20} />,
      href: 'https://www.linkedin.com/in/rohit-singh-17b31727b/',
      label: 'LinkedIn',
    },
    {
      icon: <Mail size={20} />,
      href: 'mailto:rohitsingh986491@gmail.com',
      label: 'Email',
    },
  ];

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-slate-900/80 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.a
              href="#"
              className="text-2xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent inline-block mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Rohit Singh
            </motion.a>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full Stack Developer passionate about creating efficient and scalable web solutions.
              Let's build something amazing together!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-800/50 rounded-xl text-gray-400 hover:text-cyan-400 hover:bg-slate-700/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm flex items-center gap-1">
              © {currentYear} Rohit Singh. Made with{' '}
              <Heart size={14} className="text-red-400 fill-red-400" /> using React & Tailwind CSS
            </p>
            <p className="text-gray-500 text-sm">All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
