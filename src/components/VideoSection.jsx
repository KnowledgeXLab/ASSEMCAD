import { motion } from 'framer-motion'

export default function VideoSection({ lang = 'en' }) {
  const content = lang === 'zh' ? {
    title: '演示视频',
    desc: '观看 ASSEMCAD 如何从自然语言描述端到端生成可生产的机械装配体。',
  } : {
    title: 'Demo Video',
    desc: 'Watch ASSEMCAD generate production-ready mechanical assemblies end-to-end from natural language descriptions.',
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
          <iframe
            className="w-full aspect-video bg-dark-800"
            src="//player.bilibili.com/player.html?bvid=BV1mSK36FEfQ&autoplay=0&high_quality=1"
            allowFullScreen
            sandbox="allow-top-navigation allow-same-origin allow-forms allow-scripts"
          />
          <div className="flowing-border h-px" />
        </motion.div>
      </div>
    </section>
  )
}
