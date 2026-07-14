import { Link } from 'react-router-dom'

export default function Footer({ lang = 'en' }) {
  const content = lang === 'zh' ? {
    lab: '上海人工智能实验室',
    rights: '版权所有',
    paper: '论文',
    code: '代码',
    demo: '演示',
  } : {
    lab: 'Shanghai AI Laboratory',
    rights: 'All rights reserved',
    paper: 'Paper',
    code: 'Code',
    demo: 'Demo',
  }

  return (
    <footer className="border-t border-gray-800/50 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <div className="text-left">
            <p className="text-white font-medium text-sm">ASSEMCAD</p>
            <p className="text-xs text-gray-500">{content.lab}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-gray-500">
          <a href="https://arxiv.org/abs/2607.05123" target="_blank" rel="noopener" className="hover:text-cyber-blue transition-colors">
            {content.paper}
          </a>
          <span className="text-gray-600 cursor-not-allowed">
            {content.code} (Coming Soon)
          </span>
          <Link to="/viewer" className="hover:text-cyber-blue transition-colors">
            {content.demo}
          </Link>
        </div>

        <p className="text-xs text-gray-600">
          &copy; 2026 {content.lab}. {content.rights}.
        </p>
      </div>
    </footer>
  )
}
