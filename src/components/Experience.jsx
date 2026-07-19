import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiBriefcase } from 'react-icons/hi'
import { experience } from '../data'

function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Experience
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-16 max-w-2xl mx-auto">
            My professional journey — from customer support to enterprise QA engineering.
          </p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700" />

            <div className="space-y-12">
              {experience.map((job, idx) => (
                <AnimatedSection key={job.id} delay={idx * 0.15}>
                  <div className="relative pl-12 sm:pl-20">
                    {/* Timeline dot */}
                    <div className="absolute left-2 sm:left-6 top-1 w-5 h-5 rounded-full bg-primary-500 dark:bg-primary-400 ring-4 ring-white dark:ring-slate-900" />

                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 dark:border-slate-700">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            {job.role}
                          </h3>
                          <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium mt-1">
                            <HiBriefcase className="w-4 h-4" />
                            {job.company}
                          </div>
                        </div>
                        <div className="mt-2 sm:mt-0 text-sm text-slate-500 dark:text-slate-400">
                          <span className="inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700">
                            {job.dates}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {job.achievements.map((achievement, aIdx) => (
                          <li
                            key={aIdx}
                            className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-sm leading-relaxed"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-400 dark:bg-primary-500 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
