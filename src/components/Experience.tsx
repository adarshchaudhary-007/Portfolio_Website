'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOfficeBuilding, HiCalendar, HiChevronRight } from 'react-icons/hi'
import Modal from './Modal'

const Experience = () => {
  const [open, setOpen] = useState(false)

  const internshipDetails = {
    title: 'Full Stack Web Development Intern (React.js & Laravel)',
    company: 'Panalink Infotech Pvt. Ltd.',
    duration: 'November 2024 - October 2025',
    summary: 'Led development of multiple client projects using React.js and Laravel, contributing to both frontend and backend systems with modern development practices.',
    responsibilities: [
      'Developed and maintained 5+ client web applications using React.js and Laravel',
      'Implemented RESTful APIs with Laravel including authentication, CRUD operations, and complex business logic',
      'Built responsive, accessible React components with TypeScript and modern hooks',
      'Integrated third-party services including Stripe payments, AWS S3 storage, and SendGrid email services',
      'Optimized database queries and implemented caching strategies reducing load times by 40%',
      'Participated in daily standups, code reviews, and sprint planning in an Agile environment',
      'Wrote comprehensive unit and integration tests achieving 85% code coverage',
      'Mentored junior developers and conducted knowledge sharing sessions on React best practices'
    ],
    achievements: [
      'Reduced page load time by 40% through optimization techniques',
      'Successfully delivered 3 major client projects ahead of schedule',
      'Improved code quality metrics by implementing ESLint and Prettier configurations',
      'Increased user engagement by 25% through improved UI/UX implementations'
    ],
    technologies: ['React.js', 'JavaScript', 'Laravel', 'PHP', 'MySQL', 'Redis', 'Docker', 'AWS', 'Git', 'Jest', 'Cypress']
  }

  return (
    <section id="experience" className="section-padding scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
      <div className="container-custom relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3 }} className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-4"><span className="gradient-text">Experience</span></h2>
        </motion.div>

        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 16 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.2 }} 
            className="glass-effect p-6 rounded-2xl cursor-pointer hover:bg-white/5 transition-all duration-200"
            onClick={() => setOpen(true)}
            style={{ transform: 'translateZ(0)' }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="flex items-center gap-3 text-white">
                <HiOfficeBuilding className="w-6 h-6 text-blue-300" />
                <div>
                  <h3 className="text-xl font-bold">{internshipDetails.title}</h3>
                  <p className="text-gray-300">{internshipDetails.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <HiCalendar className="w-5 h-5" />
                <span>{internshipDetails.duration}</span>
              </div>
            </div>
            <p className="text-gray-300 mt-4">{internshipDetails.summary}</p>
            <div className="mt-4">
              <div className="flex flex-wrap gap-2">
                {internshipDetails.technologies.slice(0, 6).map((tech) => (
                  <span key={tech} className="px-2 py-1 text-xs glass-effect rounded-full text-gray-200">
                    {tech}
                  </span>
                ))}
                {internshipDetails.technologies.length > 6 && (
                  <span className="px-2 py-1 text-xs glass-effect rounded-full text-gray-200">
                    +{internshipDetails.technologies.length - 6}
                  </span>
                )}
              </div>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors">
              <HiChevronRight /> Click to view detailed experience
            </div>
          </motion.div>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={internshipDetails.title}>
        <div className="space-y-6 text-gray-200">
          <div>
            <h4 className="text-white font-semibold mb-3">Company & Duration</h4>
            <p className="text-gray-300">{internshipDetails.company} • {internshipDetails.duration}</p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-3">Overview</h4>
            <p>{internshipDetails.summary}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Key Responsibilities</h4>
            <ul className="list-disc list-inside space-y-2">
              {internshipDetails.responsibilities.map((resp, i) => (
                <li key={i}>{resp}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Key Achievements</h4>
            <ul className="list-disc list-inside space-y-2">
              {internshipDetails.achievements.map((achievement, i) => (
                <li key={i}>{achievement}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {internshipDetails.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 text-sm glass-effect rounded-full">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </section>
  )
}

export default Experience
