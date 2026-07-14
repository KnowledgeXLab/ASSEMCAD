import { motion } from 'framer-motion'

export default function Features({ lang = 'en' }) {
  const content = lang === 'zh' ? {
    title: '核心特性',
    desc: '将 Text-to-CAD 从孤立零件生成推进到可生产的机械装配体设计。',
    features: [
      {
        title: '公理驱动推理',
        desc: '62条工程公理覆盖10个类别，为每个装配关系提供可解释的工程依据。',
        color: 'cyber-blue',
      },
      {
        title: '端口-配合抽象',
        desc: '12种端口类型、7种配合类型，将装配语义与几何实现解耦。',
        color: 'cyber-purple',
      },
      {
        title: '开放域组件',
        desc: '按需合成参数化工厂，支持标准件和任意自定义几何体。',
        color: 'cyber-pink',
      },
      {
        title: '确定性验证',
        desc: '多层级检查管线：接口有效性、碰撞检测、连通性、自由度与工程规则。',
        color: 'cyber-green',
      },
      {
        title: '模型无关',
        desc: '兼容不同基础模型后端（Claude, GPT, Gemini），架构通用。',
        color: 'cyber-blue',
      },
      {
        title: '可复用输出',
        desc: '生成可编辑、可参数化的 STEP/B-Rep 装配体，支持下游工程流程。',
        color: 'cyber-purple',
      },
    ],
  } : {
    title: 'Key Features',
    desc: 'Extending Text-to-CAD from isolated part generation toward production-ready mechanical assembly design.',
    features: [
      {
        title: 'Axiom-Grounded Reasoning',
        desc: '62 engineering axioms across 10 categories provide interpretable justification for every assembly relation.',
        color: 'cyber-blue',
      },
      {
        title: 'Port-Mate Abstraction',
        desc: '12 port types and 7 mate types decouple assembly semantics from geometric realization.',
        color: 'cyber-purple',
      },
      {
        title: 'Open-World Components',
        desc: 'On-demand parametric factory synthesis supporting both standard parts and custom geometries.',
        color: 'cyber-pink',
      },
      {
        title: 'Deterministic Verification',
        desc: 'Multi-layer pipeline: interface validity, clash detection, connectivity, DOF constraints, and engineering rules.',
        color: 'cyber-green',
      },
      {
        title: 'Model-Agnostic',
        desc: 'Compatible with different foundation model backends (Claude, GPT, Gemini) — architecture-general.',
        color: 'cyber-blue',
      },
      {
        title: 'Reusable Outputs',
        desc: 'Generates editable, parametric STEP/B-Rep assemblies ready for downstream engineering workflows.',
        color: 'cyber-purple',
      },
    ],
  }

  const colorMap = {
    'cyber-blue': 'from-cyber-blue/20 to-transparent border-cyber-blue/20 text-cyber-blue',
    'cyber-purple': 'from-cyber-purple/20 to-transparent border-cyber-purple/20 text-cyber-purple',
    'cyber-pink': 'from-cyber-pink/20 to-transparent border-cyber-pink/20 text-cyber-pink',
    'cyber-green': 'from-cyber-green/20 to-transparent border-cyber-green/20 text-cyber-green',
  }

  return (
    <section id="features" className="relative py-32 px-6">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 group"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorMap[f.color]} border flex items-center justify-center mb-4`}>
                <div className={`w-2 h-2 rounded-full bg-current ${colorMap[f.color].split(' ').pop()}`} />
              </div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
