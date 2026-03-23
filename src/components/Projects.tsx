import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Folder } from 'lucide-react';
import { GithubIcon } from './icons';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'Blog Website',
      description:
        'Full-stack blogging platform with JWT-based authentication and authorization. Implemented two user roles: User can create, edit, and submit blogs for approval. Admin can approve/reject posts and manage published content. Features an approval workflow where content must be reviewed before public visibility.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT', 'CSS/Bootstrap', 'Git'],
      features: [
        'Role-based access control',
        'Content approval workflow',
        'RESTful API architecture',
        'Cloud-based storage',
      ],
      github: 'https://github.com/rohit-hub07/blogWebiste',
      demo: 'https://my-blogs-frontend.vercel.app/auth/login',
      image: '📰',
    },
    {
      title: 'Video Calling Web App',
      description:
        'Real-time peer-to-peer video calling application built with WebRTC technology. Features seamless audio and video streaming between users with a Node.js backend for signaling and connection management. MongoDB stores user data and call history. Includes user authentication, contact management, and call quality optimization.',
      technologies: ['WebRTC', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JavaScript'],
      features: [
        'Real-time peer-to-peer video/audio',
        'User authentication and profiles',
        'Call history and contact management',
        'Connection signaling and management',
      ],
      github: 'https://github.com/rohit-hub07/videoCallingWeb-client-',
      demo: 'https://video-calling-web-client.vercel.app/login',
      image: '📹',
    },
    {
      title: 'AI Mock Interviewer',
      description:
        'AI-powered mock interview platform built with MERN stack, leveraging Google Gemini API for intelligent question generation and feedback. Helps users practice interview skills with realistic scenarios, real-time feedback, and performance analytics. Features speech recognition, response evaluation, and personalized improvement suggestions based on interview performance.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Speech Recognition'],
      features: [
        'AI-generated interview questions',
        'Real-time speech recognition',
        'Intelligent feedback and evaluation',
        'Interview history and analytics',
      ],
      github: 'https://github.com/rohit-hub07/AiMockInterviewer',
      image: '🤖',
    },
     {
      title: 'Note Application',
      description:
        'Desktop note-taking application built with Next.js. Features secure authentication flow with sign up, login, and logout. Create personal notes with title and description. Display notes in a responsive grid layout with timestamps. Search notes by title or content in real time. Delete notes with instant UI updates (no page refresh).',
      technologies: ['Next.js', 'Tailwind CSS', 'Authentication', 'Real-time Search'],
      features: [
        'Secure authentication flow',
        'Responsive grid layout',
        'Real-time search functionality',
        'Instant UI updates',
      ],
      github: 'https://github.com/rohit-hub07/NoteApplication',
      demo: 'https://note-application-wine.vercel.app/',
      image: '📝',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" className="py-20 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Here are some of the projects I've built that showcase my skills in full-stack development.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500"
            >
              {/* Project Header */}
              <div className="p-6 pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-linear-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center text-2xl">
                      {project.image}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      className="p-2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                      aria-label="View GitHub"
                    >
                      <GithubIcon size={20} />
                    </a>
                    <a
                      href={project.demo}
                      className="p-2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                      aria-label="View Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                    <Folder size={16} className="text-cyan-400" />
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-gray-400 text-sm flex items-center"
                      >
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-700/50 text-cyan-400 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* More Projects Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/rohit-hub07?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-600 rounded-full text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
          >
            <GithubIcon size={20} />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
