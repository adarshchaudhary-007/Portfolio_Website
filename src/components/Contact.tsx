'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log('Form submitted:', formData)
    setShowSuccess(true)
    setIsSubmitting(false)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setShowSuccess(false)
    }, 3000)
  }

  const contactInfo = [
    { icon: <HiPhone className="w-6 h-6" />, title: 'Phone', value: '+91 8218467220', link: 'tel:+918218467220' },
    { icon: <HiMail className="w-6 h-6" />, title: 'Email', value: 'adarshchaudhary303@gmail.com', link: 'mailto:adarshchaudhary303@gmail.com' },
    { icon: <HiLocationMarker className="w-6 h-6" />, title: 'Location', value: 'Khudaganj, Bilsi, Badaun, Uttar Pradesh, India', link: '#' },
  ]

  const socialLinks = [
    { icon: <FaGithub size={22} />, href: 'https://github.com/adarshchaudhary-007', label: 'GitHub' },
    { icon: <FaLinkedin size={22} />, href: 'https://www.linkedin.com/in/adarshchaudhary303', label: 'LinkedIn' },
    // { icon: <FaTwitter size={22} />, href: '#', label: 'Twitter' },
  ]

  return (
    <section id="contact" className="section-padding scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Let's talk</span>
          </h2>
          <p className="text-gray-300">Open to full-time roles.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="glass-effect p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">Send a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-gray-300 mb-2">Your name</label>
                <input name="name" value={formData.name} onChange={handleChange} required disabled={isSubmitting} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Your email</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} required disabled={isSubmitting} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Your message</label>
                <textarea name="message" rows={5} value={formData.message} onChange={handleChange} required disabled={isSubmitting} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none disabled:opacity-50" placeholder="Tell me about your project..." />
              </div>
              
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300 text-center"
                >
                  ✓ Message sent successfully to Adarsh Chaudhary!
                </motion.div>
              )}
              
              <button type="submit" disabled={isSubmitting} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <HiPaperAirplane size={18} /> Send message
                  </>
                )}
              </button>
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="glass-effect p-5 rounded-xl">
                  <div className="flex items-start gap-3 text-white">
                    <div className="p-3 bg-white/10 rounded-lg shrink-0">{info.icon}</div>
                    <div className="min-w-0">
                      <div className="text-sm text-gray-300">{info.title}</div>
                      <a href={info.link} className="font-medium hover:underline break-words">{info.value}</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-effect p-6 rounded-xl">
              <h4 className="text-lg font-semibold text-white mb-3">Contact Information</h4>
              <p className="text-gray-300">Vill. Khudaganj, Bilsi, (Badaun), Uttar Pradesh, India</p>
              <p className="text-gray-400 mt-2 text-sm">© 2025 Adarsh. All rights reserved.</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} className="glass-effect p-3 rounded-lg text-gray-300 hover:text-white transition-colors" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
