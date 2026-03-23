import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Rocket, Users } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Full Stack Development',
      description:
        'Building complete web applications from frontend to backend using modern technologies like React, Next.js, and Node.js.',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Performance Optimization',
      description:
        'Improving UI/UX and performance by refactoring components and optimizing API calls for better user experience.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Open Source Collaboration',
      description:
        'Contributing to open-source projects, following GitHub best practices, and collaborating with global developers.',
    },
  ];

  return (
    <section id="about" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I'm a Computer Science undergraduate at Assam Downtown University, passionate about
              building innovative web solutions. With hands-on experience in developing production-ready
              applications, I specialize in creating full-stack web applications using the MERN stack
              and Next.js.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              As an open-source contributor at GirlScript Summer of Code (GSSoC), I've collaborated
              with maintainers and developers worldwide, merging 28+ pull requests while following
              industry best practices. Currently, I'm interning at Helping Hands Technologies, where
              I work on software development and web design projects.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm enthusiastic about learning new technologies, solving complex problems, and building
              applications that make a difference. When I'm not coding, you'll find me exploring the
              latest tech trends and contributing to the developer community.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="group p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
