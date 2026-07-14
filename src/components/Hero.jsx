import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ParticleCanvas from './ParticleCanvas'

export default function Hero({ lang = 'en' }) {
  const content = lang === 'zh' ? {
    badge: '2026 arXiv',
    title: 'ASSEMCAD',
    subtitle: '从自然语言生成可生产的 CAD 装配体',
    desc: '首个基于公理的框架，结合大语言模型语义推理与确定性几何执行，从自然语言描述生成可验证的机械装配体。',
    btnPaper: '阅读论文',
    btnDemo: '在线演示',
    btnCode: '查看代码',
  } : {
    badge: '2026 arXiv',
    title: 'ASSEMCAD',
    subtitle: 'Production-Ready CAD Assembly Generation from Natural Language',
    desc: 'The first axiom-grounded framework that combines LLM semantic reasoning with deterministic geometric execution to generate verifiable mechanical assemblies from natural language.',
    btnPaper: 'Read Paper',
    btnDemo: 'Live Demo',
    btnCode: 'View Code',
  }

  const authors = [
    { name: 'Yurui Dong', aff: '1,2' },
    { name: 'Shu Zou', aff: '1,4' },
    { name: 'Siqi Li', aff: '1,5' },
    { name: 'Nianchen Deng', aff: '1' },
    { name: 'Hongbin Zhou', aff: '1' },
    { name: 'Xuemeng Yang', aff: '1' },
    { name: 'Pinlong Cai', aff: '1' },
    { name: 'Licheng Wen', aff: '1,3' },
    { name: 'Xinyu Cai', aff: '1' },
    { name: 'Botian Shi', aff: '1,3' },
  ]

  const affiliations = [
    'Shanghai AI Laboratory',
    'Fudan University',
    'Shanghai Innovation Institute',
    'Australian National University',
    'Zhejiang University',
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      <ParticleCanvas />
      <div className="hero-glow absolute inset-0" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 text-center px-6 max-w-5xl"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse-glow" />
          <span className="text-xs text-cyber-blue font-medium tracking-wider">{content.badge}</span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-4">
          <span className="gradient-text">{content.title}</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300 font-light max-w-3xl mx-auto mb-3">
          {content.subtitle}
        </p>

        <p className="text-sm text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
          {content.desc}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-4 text-xs text-gray-400">
          {authors.map((a, i) => (
            <span key={i}>
              {a.name}<sup className="text-cyber-blue">{a.aff}</sup>
              {i < authors.length - 1 && <span className="mx-1 text-gray-600">,</span>}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mb-10 text-xs text-gray-500">
          {affiliations.map((a, i) => (
            <span key={i}><sup className="text-cyber-purple">{i + 1}</sup>{a}</span>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://arxiv.org/abs/2607.05123"
            target="_blank"
            rel="noopener"
            className="glow-btn px-6 py-3 rounded-xl text-cyber-blue font-medium text-sm flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            {content.btnPaper}
          </a>
          <Link
            to="/viewer"
            className="glow-btn px-6 py-3 rounded-xl text-cyber-purple font-medium text-sm flex items-center gap-2"
            style={{ borderColor: 'rgba(123, 47, 247, 0.3)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
            </svg>
            {content.btnDemo}
          </Link>
          <a
            href="https://github.com/Shanghai-AI-Lab/ASSEMCAD"
            target="_blank"
            rel="noopener"
            className="px-6 py-3 rounded-xl border border-gray-700 text-gray-400 font-medium text-sm hover:border-gray-500 hover:text-gray-200 transition-all flex items-center gap-2 cursor-not-allowed opacity-60"
            onClick={e => e.preventDefault()}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            {content.btnCode} (Coming Soon)
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 rounded-full bg-cyber-blue"
          />
        </div>
      </motion.div>
    </section>
  )
}
