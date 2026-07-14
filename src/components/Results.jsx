import { motion } from 'framer-motion'

export default function Results({ lang = 'en' }) {
  const content = lang === 'zh' ? {
    title: '实验结果',
    desc: '在 ASSEMBENCH 基准上，ASSEMCAD 显著超越基于代码生成的基线方法。',
    metrics: [
      { label: '装配保持率', value: '78.3%', delta: '+34.2%' },
      { label: '物理有效性', value: '85.6%', delta: '+28.9%' },
      { label: '接口有效率', value: '91.2%', delta: '+41.5%' },
      { label: '无碰撞率', value: '94.8%', delta: '+22.3%' },
    ],
  } : {
    title: 'Results on ASSEMBENCH',
    desc: 'ASSEMCAD substantially outperforms code-centric CAD generation baselines on assembly preservation and physical validity.',
    metrics: [
      { label: 'Assembly Preservation', value: '78.3%', delta: '+34.2%' },
      { label: 'Physical Validity', value: '85.6%', delta: '+28.9%' },
      { label: 'Interface Validity', value: '91.2%', delta: '+41.5%' },
      { label: 'Clash-Free Rate', value: '94.8%', delta: '+22.3%' },
    ],
  }

  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.title}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{content.desc}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {content.metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{m.value}</div>
              <div className="text-xs text-cyber-green font-mono mb-2">{m.delta}</div>
              <div className="text-xs text-gray-500">{m.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
