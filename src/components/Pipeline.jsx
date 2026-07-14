import { motion } from 'framer-motion'

export default function Pipeline({ lang = 'en' }) {
  const content = lang === 'zh' ? {
    sectionTitle: '方法概览',
    sectionDesc: 'ASSEMCAD 将装配体生成分解为三个互补阶段，实现从语义推理到几何验证的全链路。',
    stages: [
      {
        num: '01',
        title: '装配规约',
        subtitle: '构建什么',
        desc: '大语言模型将自然语言分解为结构化的装配规约，包含类型化零件、几何端口、可执行配合关系与工程公理。',
        icon: '🧠',
      },
      {
        num: '02',
        title: '组件合成',
        subtitle: '如何构建',
        desc: '按需合成可复用参数化组件工厂，支持标准件和开放域几何体的自动生成。',
        icon: '⚙️',
      },
      {
        num: '03',
        title: '几何验证',
        subtitle: '如何验证',
        desc: '确定性验证管线检查接口有效性、干涉一致性、图连通性、自由度约束和工程规则合规性。',
        icon: '✓',
      },
    ],
  } : {
    sectionTitle: 'Method Overview',
    sectionDesc: 'ASSEMCAD decomposes assembly generation into three complementary stages, bridging semantic reasoning to geometric verification.',
    stages: [
      {
        num: '01',
        title: 'Assembly Specification',
        subtitle: 'What to Build',
        desc: 'An LLM decomposes natural language into a structured Assembly Specification with typed parts, geometry-backed ports, executable mates, and engineering axioms.',
        icon: '🧠',
      },
      {
        num: '02',
        title: 'Component Synthesis',
        subtitle: 'How to Build',
        desc: 'On-demand synthesis of reusable parametric component factories, supporting both standard and open-world geometries with three-layer validation.',
        icon: '⚙️',
      },
      {
        num: '03',
        title: 'Geometric Verification',
        subtitle: 'How to Verify',
        desc: 'A deterministic pipeline checks interface validity, clash consistency, graph connectivity, DOF constraints, and engineering-rule compliance.',
        icon: '✓',
      },
    ],
  }

  return (
    <section id="method" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.sectionTitle}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{content.sectionDesc}</p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue/30 to-transparent" />

          <div className="grid md:grid-cols-3 gap-8">
            {content.stages.map((stage, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-card rounded-2xl p-8 relative group"
              >
                <div className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-dark-900 border border-cyber-blue/30 text-cyber-blue text-xs font-mono">
                  {stage.num}
                </div>
                <div className="text-3xl mb-4 mt-2">{stage.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-1">{stage.title}</h3>
                <p className="text-xs text-cyber-purple font-medium mb-3 uppercase tracking-wider">{stage.subtitle}</p>
                <p className="text-sm text-gray-400 leading-relaxed">{stage.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
