import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiExternalLink, HiAcademicCap, HiSparkles, HiDocumentText } from 'react-icons/hi'
import { certifications } from '../data'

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

const typeConfig = {
  Certificate: { icon: HiAcademicCap, color: 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400', label: 'View Certificate' },
  Badge: { icon: HiSparkles, color: 'bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400', label: 'View Badge' },
  Post: { icon: HiDocumentText, color: 'bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400', label: 'View Post' },
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Certifications & Badges
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-16 max-w-2xl mx-auto">
            Click any certificate to view the full PDF in a new tab.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, idx) => {
            const config = typeConfig[cert.type] || typeConfig.Certificate
            const Icon = config.icon
            const hasPdf = cert.pdf && cert.pdf.length > 0
            const hasUrl = cert.url && cert.url.length > 0 && !cert.url.includes('YOUR_')
            const linkTarget = hasPdf ? cert.pdf : (hasUrl ? cert.url : null)

            const CardWrapper = linkTarget ? motion.a : motion.div
            const wrapperProps = linkTarget
              ? {
                  href: linkTarget,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  whileHover: { y: -8, scale: 1.02 },
                  whileTap: { scale: 0.98 },
                }
              : {
                  whileHover: { y: -8, scale: 1.02 },
                }

            return (
              <AnimatedSection key={cert.name} delay={idx * 0.1}>
                <CardWrapper
                  {...wrapperProps}
                  className={`group block bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-700 transition-all duration-300 h-full cursor-${linkTarget ? 'pointer' : 'default'}`}
                >
                  {/* Certificate Preview / Thumbnail Area */}
                  <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 overflow-hidden">
                    {cert.thumbnail ? (
                      <img
                        src={cert.thumbnail}
                        alt={`${cert.name} certificate preview`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling.style.display = 'flex'
                        }}
                      />
                    ) : null}
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ display: cert.thumbnail ? 'none' : 'flex' }}
                    >
                      <div className={`p-4 rounded-2xl ${config.color}`}>
                        <Icon className="w-12 h-12" />
                      </div>
                    </div>

                    {/* Overlay on hover */}
                    {linkTarget && (
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-slate-900 font-medium text-sm">
                          <HiExternalLink className="w-4 h-4" />
                          {hasPdf ? 'Open PDF' : config.label}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Certificate Info */}
                  <div className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${config.color} flex-shrink-0`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {cert.name}
                        </h3>
                        <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
                          {cert.provider}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                      {cert.description}
                    </p>

                    <div className="flex items-center justify-between">
                      {cert.date ? (
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">
                          {cert.date}
                        </span>
                      ) : <span />}
                      {linkTarget && (
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400">
                          <HiExternalLink className="w-4 h-4" />
                          {hasPdf ? 'PDF' : config.label}
                        </span>
                      )}
                    </div>
                  </div>
                </CardWrapper>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
