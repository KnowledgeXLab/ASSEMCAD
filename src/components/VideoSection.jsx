import { motion } from 'framer-motion'

export default function VideoSection({ lang = 'en' }) {
  const content = lang === 'zh' ? {
    title: '演示视频',
    desc: '观看 ASSEMCAD 如何从自然语言描述端到端生成可生产的机械装配体。',
    placeholder: '视频即将发布',
    note: '敬请期待完整演示视频',
  } : {
    title: 'Demo Video',
    desc: 'Watch ASSEMCAD generate production-ready mechanical assemblies end-to-end from natural language descriptions.',
    placeholder: 'Video Coming Soon',
    note: 'Full demonstration video will be available soon',
  }

  return (
    <section id="video" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.title}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{content.desc}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="flowing-border h-px" />
          <div className="aspect-video bg-dark-800 flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full border-2 border-cyber-blue/30 flex items-center justify-center mb-6 animate-pulse-glow">
                <svg className="w-8 h-8 text-cyber-blue ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-xl font-semibold text-white mb-2">{content.placeholder}</p>
              <p className="text-sm text-gray-500">{content.note}</p>
            </div>
          </div>
          <div className="flowing-border h-px" />
        </motion.div>
      </div>
    </section>
  )
}
