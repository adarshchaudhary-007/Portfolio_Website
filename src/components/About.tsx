'use client'

import { motion } from 'framer-motion'
import { HiCode, HiLightBulb, HiHeart, HiStar, HiCog, HiUsers } from 'react-icons/hi'
import { FaRocket } from 'react-icons/fa'

const About = () => {
  const features = [
    {
      icon: <HiCode className="w-8 h-8" />,
      title: 'Technical Expertise',
      description: 'Full-stack development with React.js, Laravel, and modern web technologies. Focus on performance, security, and scalable architecture.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <HiLightBulb className="w-8 h-8" />,
      title: 'Intelligent Problem Solving',
      description: 'Combining machine learning expertise with AI-assisted debugging to solve complex challenges faster and implement innovative solutions.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <HiUsers className="w-8 h-8" />,
      title: 'Collaborative Innovation',
      description: 'Driving team productivity through AI-powered code reviews, automated testing, and intelligent workflow optimization.',
      gradient: 'from-green-500 to-emerald-500'
    }
  ]

  return (
    <section id="about" className="section-padding section-bg relative overflow-hidden scroll-mt-28">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 via-blue-900/30 to-slate-800/50"></div>
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            I'm a Full Stack Developer with a year of proven experience designing and delivering web applications using React.js and Laravel.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
              
              {/* Main image container */}
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-700 p-1 rounded-3xl">
                <div className="bg-slate-900 rounded-3xl p-12">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 2, 0]
                    }}
                    transition={{ 
                      duration: 6, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                    className="w-72 h-72 mx-auto bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-full flex items-center justify-center border border-blue-500/30"
                  >
                    <FaRocket className="text-8xl text-blue-400" />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold text-white mb-8">
              Building <span className="gradient-text">AI-Powered Solutions</span>
            </h3>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I architect and develop intelligent applications by combining cutting-edge AI tools with proven development practices. 
              Using Cursor IDE with Claude 3.5 Sonnet, I achieve 3x faster development cycles while maintaining enterprise-grade code quality. 
              My workflow integrates GitHub Copilot for intelligent code completion and Claude Code for complex architectural decisions.
            </p>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed">
              From implementing machine learning algorithms for predictive analytics to leveraging AI-assisted debugging for rapid problem-solving, 
              I transform complex requirements into scalable, intelligent solutions. Each project showcases how AI enhancement drives innovation 
              while maintaining the human creativity essential for exceptional user experiences.
            </p>

            {/* What drives me */}
            <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-6 rounded-2xl border border-blue-500/20">
              <h4 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                <HiStar className="text-yellow-400" />
                What drives me
              </h4>
              <p className="text-gray-300 leading-relaxed">
                I'm motivated by the opportunity to create technology that makes a difference. Whether it's building intuitive user interfaces, 
                optimizing backend performance, or implementing innovative solutions, I thrive on turning ideas into reality.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="glass-effect p-8 rounded-2xl h-full hover:bg-white/20 transition-all duration-300 card-hover">
                <div className={`mb-6 flex justify-center p-4 rounded-2xl bg-gradient-to-r ${feature.gradient} text-white group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold text-white mb-4 text-center">
                  {feature.title}
                </h4>
                <p className="text-gray-300 leading-relaxed text-center">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* AI Development Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              <span className="gradient-text">AI-Powered Development</span> Workflow
            </h3>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Leveraging state-of-the-art AI tools to accelerate development, enhance code quality, and deliver innovative solutions faster than ever before.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="glass-effect p-6 rounded-xl text-center border border-blue-500/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">3x</span>
              </div>
              <h4 className="text-white font-semibold mb-2">Faster Development</h4>
              <p className="text-gray-400 text-sm">AI-assisted coding with Cursor IDE and Claude 3.5 Sonnet</p>
            </div>

            <div className="glass-effect p-6 rounded-xl text-center border border-purple-500/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">90%</span>
              </div>
              <h4 className="text-white font-semibold mb-2">Code Quality</h4>
              <p className="text-gray-400 text-sm">AI-powered reviews and automated testing integration</p>
            </div>

            <div className="glass-effect p-6 rounded-xl text-center border border-green-500/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">75%</span>
              </div>
              <h4 className="text-white font-semibold mb-2">Less Debugging</h4>
              <p className="text-gray-400 text-sm">Intelligent error detection and proactive issue resolution</p>
            </div>

            <div className="glass-effect p-6 rounded-xl text-center border border-orange-500/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">24/7</span>
              </div>
              <h4 className="text-white font-semibold mb-2">AI Assistant</h4>
              <p className="text-gray-400 text-sm">Claude Code for complex architectural decisions and optimization</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
