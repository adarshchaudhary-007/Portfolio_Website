'use client'

import { motion } from 'framer-motion'
import { HiBadgeCheck } from 'react-icons/hi'

const Certifications = () => {
  const certs = [
    {
      title: 'Microsoft Certified: Power Platform Fundamentals',
      issuer: 'Microsoft',
      cert: 'Cert #: 1779-6863',
      skills: ['Power BI', 'Power Apps', 'Power Automate', 'Data Visualization', 'Business Process Automation'],
      year: 'Verified by Microsoft',
      iconColor: 'from-yellow-400 to-orange-500',
    },
    {
      title: 'Microsoft Certified: Azure Fundamentals',
      issuer: 'Microsoft',
      cert: 'Cert #: 1748-6566',
      skills: ['Cloud Computing', 'Azure Services', 'Virtual Machines', 'Storage Solutions', 'Cloud Security'],
      year: 'Verified by Microsoft',
      iconColor: 'from-sky-400 to-blue-600',
    },
    {
      title: 'Microsoft Certified: Azure AI Fundamentals',
      issuer: 'Microsoft',
      cert: 'Cert #: 1741-9772',
      skills: ['Machine Learning', 'Azure AI', 'Cognitive Services', 'AI Ethics', 'Azure Machine Learning'],
      year: 'Verified by Microsoft',
      iconColor: 'from-purple-400 to-fuchsia-600',
    },
  ]

  const metrics = [
    { label: 'Microsoft Certifications', value: '3' },
    { label: 'Pass Rate', value: '100%' },
    { label: 'Skills Validated', value: '15+' },
  ]

  return (
    <section id="certifications" className="section-padding scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
      <div className="container-custom relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-4"><span className="gradient-text">Certifications</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {certs.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="glass-effect p-6 rounded-2xl">
              <div className="flex items-start gap-3">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${c.iconColor} text-white`}>
                  <HiBadgeCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{c.title}</h3>
                  <div className="text-gray-300 text-sm">{c.issuer}</div>
                  <div className="text-gray-400 text-xs mt-1">{c.cert}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {c.skills.map((s, idx) => (
                  <span key={idx} className="px-2 py-1 text-xs glass-effect rounded-full text-gray-200">{s}</span>
                ))}
              </div>
              <div className="text-gray-400 text-xs mt-3">{c.year}</div>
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

export default Certifications
