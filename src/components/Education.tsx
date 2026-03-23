import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Icon */}
              <div className="shrink-0">
                <div className="w-16 h-16 bg-linear-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-cyan-400" />
                </div>
              </div>

              {/* Content */}
              <div className="grow">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm font-medium">
                    Undergraduate
                  </span>
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar size={14} className="mr-1" />
                    2023 - 2027
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">
                  Bachelor of Technology
                </h3>
                <p className="text-cyan-400 text-lg mb-4">Computer Science</p>
                <p className="text-gray-300 mb-4">Assam Downtown University</p>

                <div className="items-center gap-2 px-4 py-3 bg-slate-700/30 rounded-xl flex">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-300">
                    GPA: <span className="text-white font-semibold">8.06 (aggregate)</span>
                  </span>
                </div>

                {/* Relevant Coursework */}
                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-gray-300 mb-3">Relevant Coursework:</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Data Structures',
                      'Algorithms',
                      'Database Management',
                      'Web Development',
                      'Object-Oriented Programming',
                      'Software Engineering',
                    ].map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded-full text-sm"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
