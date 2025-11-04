'use client'

import { motion } from 'framer-motion'
import { 
  SiReact, 
  SiLaravel, 
  SiJavascript, 
  SiTypescript, 
  SiHtml5, 
  SiCss3, 
  SiPhp,
  SiMysql,
  SiGit,
  SiDocker,
  SiTailwindcss,
  SiRedis,
  SiVisualstudiocode
} from 'react-icons/si'
import { HiServer, HiCog, HiUsers, HiLightBulb, HiChartBar } from 'react-icons/hi'

// Custom AI tool icons
const CursorIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
    <path d="M12 12L8 14v-4l4-2 4 2v4l-4-2z" fill="#fff"/>
  </svg>
)

const TraeIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="url(#trae-gradient)"/>
    <path d="M12 6l6 6-6 6-6-6z" fill="#fff"/>
    <defs>
      <linearGradient id="trae-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6"/>
        <stop offset="100%" stopColor="#A855F7"/>
      </linearGradient>
    </defs>
  </svg>
)

const ClaudeCodeIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <rect x="4" y="4" width="16" height="16" rx="4" fill="url(#claude-gradient)"/>
    <path d="M8 12h8M12 8v8" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
    <defs>
      <linearGradient id="claude-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F97316"/>
        <stop offset="100%" stopColor="#EA580C"/>
      </linearGradient>
    </defs>
  </svg>
)

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <HiCog className="w-6 h-6" />,
      skills: [
        { name: 'React.js', icon: <SiReact className="w-6 h-6" />, level: 90, color: 'from-blue-500 to-cyan-500' },
        { name: 'JavaScript', icon: <SiJavascript className="w-6 h-6" />, level: 85, color: 'from-yellow-500 to-orange-500' },
        { name: 'TypeScript', icon: <SiTypescript className="w-6 h-6" />, level: 75, color: 'from-blue-600 to-blue-400' },
        { name: 'HTML5', icon: <SiHtml5 className="w-6 h-6" />, level: 95, color: 'from-orange-500 to-red-500' },
        { name: 'CSS3', icon: <SiCss3 className="w-6 h-6" />, level: 90, color: 'from-blue-500 to-blue-400' },
        { name: 'TailwindCSS', icon: <SiTailwindcss className="w-6 h-6" />, level: 85, color: 'from-cyan-500 to-blue-500' },
      ]
    },
    {
      title: 'Backend Development',
      icon: <HiServer className="w-6 h-6" />,
      skills: [
        { name: 'Laravel', icon: <SiLaravel className="w-6 h-6" />, level: 80, color: 'from-red-500 to-red-400' },
        { name: 'PHP', icon: <SiPhp className="w-6 h-6" />, level: 85, color: 'from-purple-500 to-purple-400' },
        { name: 'REST APIs', icon: <HiServer className="w-6 h-6" />, level: 85, color: 'from-green-500 to-green-400' },
        { name: 'MySQL', icon: <SiMysql className="w-6 h-6" />, level: 80, color: 'from-blue-600 to-blue-400' },
        { name: 'Redis', icon: <SiRedis className="w-6 h-6" />, level: 70, color: 'from-red-600 to-red-400' },
        { name: 'Laravel Sanctum', icon: <HiServer className="w-6 h-6" />, level: 75, color: 'from-green-600 to-green-400' },
      ]
    },
    {
      title: 'Tools and Platforms',
      icon: <HiCog className="w-6 h-6" />,
      skills: [
        { name: 'Git', icon: <SiGit className="w-6 h-6" />, level: 90, color: 'from-orange-500 to-red-500' },
        { name: 'Docker', icon: <SiDocker className="w-6 h-6" />, level: 65, color: 'from-blue-500 to-blue-400' },
        { name: 'VS Code', icon: <SiVisualstudiocode className="w-6 h-6" />, level: 95, color: 'from-blue-500 to-blue-400' },
        { name: 'Cursor', icon: <CursorIcon />, level: 85, color: 'from-green-500 to-green-400' },
        { name: 'Trae', icon: <TraeIcon />, level: 80, color: 'from-purple-500 to-purple-400' },
        { name: 'Claude Code', icon: <ClaudeCodeIcon />, level: 85, color: 'from-orange-600 to-orange-400' },
      ]
    }
  ]

  const softSkills = [
    { name: 'Problem Solving', icon: <HiLightBulb className="w-5 h-5" />, level: 90 },
    { name: 'Quick Learner', icon: <HiLightBulb className="w-5 h-5" />, level: 95 },
    { name: 'Collaboration', icon: <HiUsers className="w-5 h-5" />, level: 85 },
    { name: 'Time Management', icon: <HiChartBar className="w-5 h-5" />, level: 80 },
    { name: 'Agile', icon: <HiUsers className="w-5 h-5" />, level: 85 },
    { name: 'API Design', icon: <HiCog className="w-5 h-5" />, level: 80 },
  ]

  const marquee = [
    { name: 'React.js', icon: <SiReact className="w-5 h-5" /> },
    { name: 'JavaScript', icon: <SiJavascript className="w-5 h-5" /> },
    { name: 'TypeScript', icon: <SiTypescript className="w-5 h-5" /> },
    { name: 'HTML5', icon: <SiHtml5 className="w-5 h-5" /> },
    { name: 'CSS3', icon: <SiCss3 className="w-5 h-5" /> },
    { name: 'TailwindCSS', icon: <SiTailwindcss className="w-5 h-5" /> },
    { name: 'Laravel', icon: <SiLaravel className="w-5 h-5" /> },
    { name: 'PHP', icon: <SiPhp className="w-5 h-5" /> },
    { name: 'REST APIs', icon: <HiServer className="w-5 h-5" /> },
    { name: 'MySQL', icon: <SiMysql className="w-5 h-5" /> },
    { name: 'Redis', icon: <SiRedis className="w-5 h-5" /> },
    { name: 'Git', icon: <SiGit className="w-5 h-5" /> },
    { name: 'Docker', icon: <SiDocker className="w-5 h-5" /> },
    { name: 'VS Code', icon: <SiVisualstudiocode className="w-5 h-5" /> },
    { name: 'Cursor', icon: <CursorIcon /> },
    { name: 'Trae', icon: <TraeIcon /> },
    { name: 'Claude Code', icon: <ClaudeCodeIcon /> },
  ]

  return (
    <section id="skills" className="section-padding bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden scroll-mt-28">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5"></div>
      
      {/* AI-themed floating elements */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full blur-xl"
      />
      <motion.div
        animate={{ 
          y: [0, 15, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute bottom-32 left-16 w-12 h-12 bg-gradient-to-r from-purple-500/20 to-orange-500/20 rounded-full blur-lg"
      />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="gradient-text">Skills & Technologies</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            I leverage cutting-edge AI tools and modern technologies to build innovative digital solutions with enhanced productivity and creativity.
          </p>
        </motion.div>
 <div className="my-16 overflow-hidden">
        <div className="flex w-[200%] animate-marquee">
          {[...marquee, ...marquee].map((m, i) => (
            <div key={i} className="flex items-center gap-2 mx-4 px-4 py-2 glass-effect rounded-full text-gray-200 whitespace-nowrap">
              <span>{m.icon}</span>
              <span className="text-sm">{m.name}</span>
            </div>
          ))}
        </div>
      </div>
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl hover:bg-white/20 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: skillIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color} text-white`}>
                          {skill.icon}
                        </div>
                        <span className="font-medium text-white">{skill.name}</span>
                      </div>
                      <span className="text-sm font-medium text-gray-400">{skill.level}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: 0.5 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl font-bold text-white mb-8">
            <span className="gradient-text">Soft Skills & Methodologies</span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-xl hover:bg-white/20 transition-all duration-300 card-hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg text-white">
                    {skill.icon}
                  </div>
                  <span className="font-semibold text-white">{skill.name}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, delay: 0.8 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8">
            Additional Expertise
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Performance Optimization', 'Database Design', 'API Documentation', 'Testing',
              'CI/CD', 'Cloud Deployment', 'Security Best Practices', 'Code Review',
              'Machine Learning', 'Data Analysis', 'NLP', 'OpenCV', 'scikit-learn'
            ].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="px-4 py-2 glass-effect rounded-full text-gray-300 hover:text-white hover:bg-white/20 transition-all duration-300"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="my-16 overflow-hidden">
        <div className="flex w-[200%] animate-marquee">
          {[...marquee, ...marquee].map((m, i) => (
            <div key={i} className="flex items-center gap-2 mx-4 px-4 py-2 glass-effect rounded-full text-gray-200 whitespace-nowrap">
              <span>{m.icon}</span>
              <span className="text-sm">{m.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
