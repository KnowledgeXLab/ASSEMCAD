import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Navbar({ lang = 'en' }) {
  const scrollLinks = lang === 'zh' ? [
    { id: 'method', label: '方法' },
    { id: 'features', label: '特性' },
    { id: 'video', label: '视频' },
  ] : [
    { id: 'method', label: 'Method' },
    { id: 'features', label: 'Features' },
    { id: 'video', label: 'Video' },
  ]

  const handleScroll = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-dark-900/80 border-b border-cyan-900/20"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to={lang === 'zh' ? '/zh' : '/'} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="font-semibold text-white tracking-wide">ASSEMCAD</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {scrollLinks.map(link => (
            <button
              key={link.id}
              onClick={() => handleScroll(link.id)}
              className="text-sm text-gray-400 hover:text-cyber-blue transition-colors"
            >
              {link.label}
            </button>
          ))}
          <Link to="/viewer" className="text-sm text-gray-400 hover:text-cyber-blue transition-colors">
            {lang === 'zh' ? '3D 演示' : '3D Demo'}
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={lang === 'zh' ? '/' : '/zh'}
            className="text-xs px-3 py-1.5 rounded-full border border-gray-700 text-gray-400 hover:border-cyber-blue hover:text-cyber-blue transition-all"
          >
            {lang === 'zh' ? 'EN' : '中文'}
          </Link>
          <a
            href="https://arxiv.org/abs/2607.05123"
            target="_blank"
            rel="noopener"
            className="text-xs px-3 py-1.5 rounded-full glow-btn text-cyber-blue font-medium"
          >
            Paper
          </a>
        </div>
      </div>
    </motion.nav>
  )
}
