'use client'

import { motion } from 'framer-motion'
import { HiAcademicCap, HiLocationMarker, HiCalendar } from 'react-icons/hi'

const Education = () => {
  const schools = [
    {
      name: 'Meerut Institute of Engineering and Technology',
      place: 'Meerut, Uttar Pradesh',
      degree: 'Bachelor of Technology (CSE)',
      score: '61.5%',
      years: '2020 – 2024',
      highlights: ['Computer Science & Engineering with focus on software development, algorithms, and system design.', 'Data Structures & Algorithms', 'Database Management', 'Web Technologies', 'Software Engineering'],
    },
    {
      name: 'RRK School',
      place: 'Chandausi, Uttar Pradesh',
      degree: 'Higher Secondary (CBSE)',
      score: '82.4%',
      years: '2020',
      highlights: ['Mathematics', 'Physics', 'Computer Science', 'English'],
    },
    {
      name: 'RRK School',
      place: 'Chandausi, Uttar Pradesh',
      degree: 'Secondary School (CBSE)',
      score: '77.6%',
      years: '2018',
      highlights: ['Mathematics', 'Science', 'Social Studies', 'Languages'],
    },
  ]

  const metrics = [
    { label: 'Years of Study', value: '4+' },
    { label: 'Average Score', value: '73.8%' },
    { label: 'Core Subjects', value: '15+' },
  ]

  return (
    <section id="education" className="section-padding scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
      <div className="container-custom relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-4"><span className="gradient-text">Education</span></h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          {schools.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="glass-effect p-6 rounded-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{s.name}</h3>
                  <div className="flex items-center gap-2 text-gray-300 text-sm mt-1">
                    <HiLocationMarker /> <span>{s.place}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 text-sm mt-1">
                    <HiAcademicCap /> <span>{s.degree}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-blue-300 font-semibold">{s.score}</div>
                  <div className="flex items-center gap-1 text-gray-400 text-sm justify-end"><HiCalendar /> {s.years}</div>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-300 mt-4 space-y-1">
                {s.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {metrics.map((m, i) => (
            <div key={i} className="glass-effect p-6 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text">{m.value}</div>
              <div className="text-gray-300 mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
