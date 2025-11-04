'use client'

import { motion } from 'framer-motion'
import { HiAcademicCap, HiUsers, HiLightBulb } from 'react-icons/hi'

const Interests = () => {
  const items = [
    {
      title: 'Cricket',
      desc: 'Team player mindset, strategic thinking, and leadership lessons from the field.',
      skills: ['Strategic planning', 'Team collaboration', 'Decision making', 'Leadership'],
    },
    {
      title: 'Exploring Physics Concepts',
      desc: 'Analytical curiosity that drives my problem-solving approach.',
      skills: ['Quantum mechanics', 'Modeling & analysis', 'Critical thinking', 'Innovation'],
    },
    {
      title: 'Tech Blogging & Open Source',
      desc: 'Writing tutorials and contributing to projects to sharpen communication and collaboration skills.',
      skills: ['Technical writing', 'Community building', 'Knowledge sharing', 'Open source'],
    },
  ]

  const helps = [
    { label: 'Strategic Thinking', value: 'From cricket strategy to project planning' },
    { label: 'Analytical Mindset', value: 'Physics concepts enhance problem-solving' },
    { label: 'Community Building', value: 'Blogging and open source collaboration' },
  ]

  return (
    <section id="interests" className="section-padding scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
      <div className="container-custom relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-4"><span className="gradient-text">Interests</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {items.map((it, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="glass-effect p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-2">{it.title}</h3>
              <p className="text-gray-300 mb-4">{it.desc}</p>
              <div className="flex flex-wrap gap-2">
                {it.skills.map((s, idx) => (
                  <span key={idx} className="px-2 py-1 text-xs glass-effect rounded-full text-gray-200">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {helps.map((h, i) => (
            <div key={i} className="glass-effect p-6 rounded-xl text-center">
              <div className="text-lg font-semibold text-white">{h.label}</div>
              <div className="text-gray-300 mt-1 text-sm">{h.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Interests
