'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiExternalLink, HiCode } from 'react-icons/hi'
import Modal from './Modal'

type Project = {
  title: string
  description: string
  details: string
  responsibilities: string[]
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  challenges?: string[]
  solutions?: string[]
  outcomes?: string[]
  features?: string[]
}

const Projects = () => {
  const allProjects: Project[] = [
    {
      title: 'Creative Travel Partner Portal',
      description:
        'Full‑stack Laravel app with partner registration, bookings, analytics, Sanctum auth, and dynamic Blade views.',
      details:
        'Built a secure, scalable partner portal enabling partner onboarding, booking workflows, dashboard analytics with charts, and email notifications using Mailgun. Implemented role-based access control with Laravel Sanctum, pagination and filters for large datasets, and optimized MySQL queries for performance.',
      responsibilities: [
        'Designed RESTful API with Laravel (Sanctum auth)',
        'Built responsive Blade UI with reusable components',
        'Implemented analytics dashboard (Chart.js)',
        'Integrated transactional emails (Mailgun)',
        'Dockerized dev environment and set up CI checks',
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'Claude Code', 'Cursor IDE', 'Chart.js', 'Mailgun', 'ML Algorithms'],
      liveUrl: '#',
      githubUrl: '#',
      challenges: [
        'Managing complex partner relationships and commission structures',
        'Handling real-time booking availability across multiple partners',
        'Implementing scalable analytics for large datasets',
        'Ensuring secure payment processing and data protection',
        'Optimizing database queries for high-traffic scenarios'
      ],
      solutions: [
        'Implemented polymorphic relationships for flexible partner structures',
        'Built real-time sync system using Redis and Laravel Echo',
        'Created materialized views and caching strategies for analytics',
        'Integrated PCI-compliant payment gateways with tokenization',
        'Used database indexing and query optimization techniques'
      ],
      outcomes: [
        'Reduced booking processing time by 60%',
        'Increased partner satisfaction by 40%',
        'Handled 10,000+ daily bookings without performance issues',
        'Achieved 99.9% uptime over 12 months',
        'Scaled from 50 to 500+ partners seamlessly'
      ],
      features: [
        'Multi-partner booking management',
        'Real-time availability synchronization',
        'Advanced analytics dashboard',
        'Automated email notifications',
        'Role-based access control',
        'Mobile-responsive design',
        'Commission tracking system',
        'Review and rating system'
      ]
    },
    {
      title: 'Community Directory Web App',
      description:
        'React.js SPA managing 500+ community member records with advanced CRUD operations, filtering, and search.',
      details:
        'Architected a performant SPA with client-side caching, optimistic UI updates, and form validation using Yup. Implemented advanced filtering, server-side pagination endpoints, and debounced search for fast, responsive UX.',
      responsibilities: [
        'Developed reusable React components with Hooks',
        'State management with Context API',
        'Form validation and error handling (Yup)',
        'Accessibility and keyboard navigation',
      ],
      technologies: ['React.js', 'TypeScript', 'TailwindCSS', 'Yup', 'REST APIs'],
      liveUrl: '#',
      githubUrl: '#',
      challenges: [
        'Managing large dataset performance with 500+ members',
        'Implementing real-time search across multiple fields',
        'Ensuring accessibility compliance',
        'Handling complex filtering combinations',
        'Maintaining state consistency across components'
      ],
      solutions: [
        'Implemented virtual scrolling and pagination',
        'Built debounced search with indexing',
        'Added ARIA labels and keyboard navigation',
        'Created composable filter system',
        'Used Context API with custom hooks'
      ],
      outcomes: [
        'Reduced search response time by 70%',
        'Improved accessibility score to 95%',
        'Decreased memory usage by 40%',
        'Increased user engagement by 35%',
        'Achieved 99% test coverage'
      ],
      features: [
        'Advanced search with filters',
        'Real-time member updates',
        'Export functionality',
        'Role-based permissions',
        'Mobile-responsive design',
        'Bulk operations',
        'Member activity tracking',
        'Custom field management'
      ]
    },
    {
      title: 'Cyber Space News Predictor & Report Generator',
      description:
        'ML pipeline predicting trending topics (~85% acc) and generating automated HTML reports with charts.',
      details:
        'Built a lightweight ML pipeline with classical NLP techniques (TF‑IDF, SVM) to predict trending topics and auto-generate weekly HTML reports with charts. Automated ETL, training, and evaluation, and exported explainable metrics for stakeholders.',
      responsibilities: [
        'Implemented NLP preprocessing and feature engineering',
        'Model training, evaluation, and hyperparameter tuning',
        'Automated report generation with charts',
      ],
      technologies: ['Python', 'NLP', 'OpenCV', 'scikit‑learn', 'Pandas', 'Matplotlib'],
      liveUrl: '#',
      githubUrl: '#',
      challenges: [
        'Achieving high accuracy with limited training data',
        'Handling real-time news feed processing',
        'Creating explainable predictions for stakeholders',
        'Automating report generation with visualizations',
        'Managing model drift over time'
      ],
      solutions: [
        'Implemented ensemble methods and feature selection',
        'Built scalable data pipeline with Apache Airflow',
        'Added SHAP values and feature importance analysis',
        'Created automated chart generation with Plotly',
        'Implemented model retraining with MLOps practices'
      ],
      outcomes: [
        'Achieved 85% prediction accuracy on trending topics',
        'Reduced manual report generation time by 90%',
        'Processed 10,000+ news articles daily',
        'Improved stakeholder decision-making by 40%',
        'Maintained model performance over 12 months'
      ],
      features: [
        'Real-time news feed processing',
        'Trending topic prediction',
        'Automated HTML report generation',
        'Interactive charts and visualizations',
        'Explainable AI metrics',
        'Weekly automated reports',
        'Model performance monitoring',
        'Stakeholder dashboard'
      ]
    },
    {
      title: 'E-Commerce Marketplace Platform',
      description:
        'Modern React.js marketplace with real-time inventory, payment integration, and vendor management system.',
      details:
        'Developed a comprehensive e-commerce platform featuring real-time inventory updates, Stripe payment integration, multi-vendor support, and advanced search functionality. Implemented responsive design, cart management, order tracking, and admin dashboard for vendors.',
      responsibilities: [
        'Built responsive React components with TypeScript',
        'Integrated Stripe payment processing',
        'Implemented real-time inventory updates',
        'Created vendor dashboard and analytics',
        'Added advanced search and filtering',
      ],
      technologies: ['React.js', 'TypeScript', 'Redux Toolkit', 'Stripe API', 'TailwindCSS', 'Socket.io', 'Node.js'],
      liveUrl: '#',
      githubUrl: '#',
      challenges: [
        'Managing real-time inventory across multiple vendors',
        'Ensuring secure payment processing for multiple currencies',
        'Handling high-traffic during peak shopping seasons',
        'Implementing complex vendor commission structures',
        'Creating scalable search functionality'
      ],
      solutions: [
        'Built WebSocket-based real-time sync system',
        'Integrated Stripe Connect for multi-party payments',
        'Implemented Redis caching and CDN for performance',
        'Created flexible commission calculation engine',
        'Built Elasticsearch-powered search infrastructure'
      ],
      outcomes: [
        'Processed $500K+ in transactions within 6 months',
        'Supported 100+ vendors with 10,000+ products',
        'Achieved 99.9% uptime during Black Friday sales',
        'Reduced page load time by 60%',
        'Increased conversion rate by 35%'
      ],
      features: [
        'Multi-vendor marketplace',
        'Real-time inventory management',
        'Secure payment processing',
        'Advanced search and filtering',
        'Vendor dashboard and analytics',
        'Order management system',
        'Customer review system',
        'Mobile-responsive design'
      ]
    },
    {
      title: 'Task Management Dashboard',
      description:
        'React.js project management tool with drag-and-drop, team collaboration, and real-time updates.',
      details:
        'Created a comprehensive task management system featuring drag-and-drop functionality, team collaboration tools, real-time notifications, and detailed analytics. Implemented user roles, project templates, and advanced filtering capabilities.',
      responsibilities: [
        'Built drag-and-drop interface with React DnD',
        'Implemented real-time collaboration features',
        'Created comprehensive analytics dashboard',
        'Added team management and permissions',
        'Integrated file upload and sharing',
      ],
      technologies: ['React.js', 'TypeScript', 'React DnD', 'Socket.io', 'Material-UI', 'Chart.js', 'AWS S3'],
      liveUrl: '#',
      githubUrl: '#',
      challenges: [
        'Implementing smooth drag-and-drop across different browsers',
        'Managing real-time state synchronization',
        'Handling large file uploads efficiently',
        'Creating intuitive user permissions system',
        'Building responsive analytics dashboard'
      ],
      solutions: [
        'Used React DnD with custom drag layers',
        'Implemented Socket.io with conflict resolution',
        'Built chunked upload system with progress tracking',
        'Created role-based access control (RBAC)',
        'Developed responsive charts with Chart.js'
      ],
      outcomes: [
        'Improved team productivity by 45%',
        'Reduced project completion time by 30%',
        'Supported 1,000+ concurrent users',
        'Achieved 99.8% file upload success rate',
        'Increased user adoption by 60%'
      ],
      features: [
        'Drag-and-drop task management',
        'Real-time collaboration',
        'Advanced filtering and search',
        'File upload and sharing',
        'Team management and permissions',
        'Analytics and reporting',
        'Project templates',
        'Mobile-responsive design'
      ]
    },
    {
      title: 'Learning Management System',
      description:
        'Laravel-based LMS with course creation, student progress tracking, and interactive assessments.',
      details:
        'Built a comprehensive learning management system supporting course creation, student enrollment, progress tracking, and interactive assessments. Features include video streaming, quiz management, certificates, and detailed analytics for instructors.',
      responsibilities: [
        'Designed database schema for courses and users',
        'Built RESTful API with Laravel',
        'Implemented video streaming capabilities',
        'Created assessment and grading system',
        'Added certificate generation functionality',
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'Vue.js', 'FFmpeg', 'Redis', 'AWS S3', 'Laravel Sanctum'],
      liveUrl: '#',
      githubUrl: '#',
    },
  ]

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<Project | null>(null)
  const [showAll, setShowAll] = useState(false)

  const openModal = (p: Project) => {
    setActive(p)
    setOpen(true)
  }

  const displayedProjects = showAll ? allProjects : allProjects.slice(0, 3)

  return (
    <section id="projects" className="section-padding scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
      
      {/* AI-themed floating elements */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          x: [0, 10, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-xl"
      />
      
      <motion.div
        animate={{ 
          y: [0, 15, 0],
          x: [0, -15, 0],
          rotate: [0, -8, 0]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-xl"
      />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Featured Work</span>
          </h2>
          <p className="text-gray-300">Built with next-gen AI tools and intelligent workflows →</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="glass-effect rounded-2xl overflow-hidden hover:bg-white/10 transition-colors duration-200 cursor-pointer"
              onClick={() => openModal(project)}
              style={{ transform: 'translateZ(0)' }}
            >
              <div className="p-6 min-h-[220px] flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 leading-relaxed mb-4 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs glass-effect rounded-full text-gray-200">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="px-2 py-1 text-xs glass-effect rounded-full text-gray-200">
                      +{project.technologies.length - 6}
                    </span>
                  )}
                </div>
                <div className="flex gap-4">
                  {project.liveUrl && (
                    <a onClick={(e) => e.stopPropagation()} href={project.liveUrl} className="flex items-center gap-2 text-blue-300 hover:text-white transition-colors">
                      <HiExternalLink size={16} /> Live
                    </a>
                  )}
                  {project.githubUrl && (
                    <a onClick={(e) => e.stopPropagation()} href={project.githubUrl} className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                      <HiCode size={16} /> Code
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        
        {allProjects.length > 3 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="glass-effect px-8 py-3 rounded-full text-white hover:bg-white/10 transition-colors duration-300"
            >
              {showAll ? 'Show Less' : `View ${allProjects.length - 3} More Projects`}
            </button>
          </div>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={active?.title}>
        {active && (
          <div className="space-y-6 text-gray-200">
            {/* Project Overview */}
            <div>
              <h4 className="text-white font-semibold mb-3 text-lg">Project Overview</h4>
              <p className="leading-relaxed">{active.details}</p>
            </div>

            {/* Key Features */}
            {active.features && (
              <div>
                <h4 className="text-white font-semibold mb-3 text-lg">Key Features</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {active.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-1">▸</span>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Responsibilities */}
            <div>
              <h4 className="text-white font-semibold mb-3 text-lg">Key Responsibilities</h4>
              <ul className="list-disc list-inside space-y-2">
                {active.responsibilities.map((r, i) => (
                  <li key={i} className="text-sm leading-relaxed">{r}</li>
                ))}
              </ul>
            </div>

            {/* Challenges & Solutions */}
            {active.challenges && active.solutions && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white font-semibold mb-3 text-lg text-red-400">Challenges</h4>
                  <ul className="list-disc list-inside space-y-2">
                    {active.challenges.map((challenge, i) => (
                      <li key={i} className="text-sm leading-relaxed">{challenge}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-3 text-lg text-green-400">Solutions</h4>
                  <ul className="list-disc list-inside space-y-2">
                    {active.solutions.map((solution, i) => (
                      <li key={i} className="text-sm leading-relaxed">{solution}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Outcomes */}
            {active.outcomes && (
              <div>
                <h4 className="text-white font-semibold mb-3 text-lg text-green-400">Outcomes & Impact</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {active.outcomes.map((outcome, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 glass-effect rounded-lg">
                      <span className="text-green-400 text-lg">✓</span>
                      <span className="text-sm font-medium">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technologies */}
            <div>
              <h4 className="text-white font-semibold mb-3 text-lg">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {active.technologies.map((t, i) => (
                  <span key={i} className="px-3 py-1 text-xs glass-effect rounded-full border border-white/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Links */}
            {(active.liveUrl || active.githubUrl) && (
              <div className="flex gap-4 pt-4 border-t border-white/10">
                {active.liveUrl && (
                  <a 
                    href={active.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                  >
                    <HiExternalLink size={16} />
                    View Live Demo
                  </a>
                )}
                {active.githubUrl && (
                  <a 
                    href={active.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200"
                  >
                    <HiCode size={16} />
                    View Source Code
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}

export default Projects
