'use client'

import { motion } from 'framer-motion'
import { HiArrowDown, HiDownload, HiCode, HiLightBulb, HiBriefcase } from 'react-icons/hi'

const Hero = () => {
  const scrollToSelector = (selector: string) => {
    const element = document.querySelector(selector)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleDownloadResume = async () => {
    const externalUrl = process.env.NEXT_PUBLIC_RESUME_URL
    if (externalUrl) {
      window.open(externalUrl, '_blank')
      return
    }
    const filePath = '/Adarsh-Chaudhary-Resume.pdf'
    try {
      const res = await fetch(filePath, { method: 'HEAD' })
      if (!res.ok) throw new Error('Resume not found')
      const link = document.createElement('a')
      link.href = filePath
      link.download = 'Adarsh-Chaudhary-Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (e) {
      alert('Resume file not found. Please add your resume to public/Adarsh-Chaudhary-Resume.pdf or set NEXT_PUBLIC_RESUME_URL')
    }
  }

  const scrollToAbout = () => {
    const element = document.querySelector('#about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden scroll-mt-28 pb-28 md:pb-32">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20"></div>
      
      {/* Floating Elements */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute bottom-28 right-20 w-40 h-40 bg-gradient-to-r from-pink-500/30 to-orange-500/30 rounded-full blur-3xl"
      />
      
      {/* AI-themed floating elements */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          duration: 7, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-32 right-32 w-20 h-20 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full blur-xl"
      />
      <motion.div
        animate={{ 
          y: [0, 15, 0],
          rotate: [0, 360]
        }}
        transition={{ 
          duration: 12, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="absolute top-40 left-40 w-8 h-8 bg-gradient-to-r from-purple-500/30 to-orange-500/30 rounded-full blur-lg"
      />

      <div className="container-custom text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto"
        >
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-6"
          >
            <motion.span 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-sm border border-green-400/30 text-green-300 text-sm font-medium"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <HiBriefcase className="w-4 h-4" />
              </motion.div>
              AI-Enhanced Developer Available 
            </motion.span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            <span className="gradient-text">Adarsh Chaudhary</span>
          </motion.h1>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-2xl md:text-4xl text-gray-300 mb-8 font-light"
          >
            Full Stack Developer with proven experience in React.js & Laravel
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Full-Stack Developer with 1 year building React & Laravel apps; leverages next-gen AI tools and intelligent automation to accelerate development, enhance code quality, and deliver innovative SPAs and APIs 3x faster. Successfully architected and built the Community Directory SPA (500+ member records) and the Creative Travel Partner Portal—implementing secure RESTful APIs with Laravel Sanctum, responsive React interfaces with Hooks & Context API, and real‑time email notifications via Mailgun. Passionate about leveraging cutting-edge AI platforms to optimize performance, drive end‑to‑end project delivery in Agile teams, and transform complex requirements into scalable, intelligent solutions. Eager to bring technical expertise and AI-enhanced development approach to a dynamic Full‑Stack role.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <button onClick={() => scrollToSelector('#projects')} className="btn-primary group">
              <span className="flex items-center gap-2">
                <HiLightBulb className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                View Projects
              </span>
            </button>
            <button onClick={handleDownloadResume} className="btn-secondary group">
              <span className="flex items-center gap-2">
                <HiDownload className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
                Download Resume
              </span>
            </button>
            <button onClick={() => scrollToSelector('#contact')} className="btn-secondary group">
              <span className="flex items-center gap-2">
                <HiCode className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                Get in touch
              </span>
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {[
              { number: '1+', label: 'Years Experience' },
              { number: '500+', label: 'Member Records' },
              { number: '3x', label: 'AI Productivity Boost' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
        >
          <button
            onClick={scrollToAbout}
            className="group p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-blue-300 group-hover:text-white transition-colors duration-300"
            >
              <HiArrowDown size={24} />
            </motion.div>
          </button>
        </motion.div> */}
      </div>
    </section>
  )
}

export default Hero
