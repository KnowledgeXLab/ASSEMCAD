import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Home from './pages/Home'
import HomeZh from './pages/HomeZh'

const Viewer = lazy(() => import('./pages/Viewer'))

function LoadingScreen() {
  return (
    <div className="h-screen w-screen bg-dark-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-cyber-blue border-t-transparent rounded-full animate-spin" />
        <span className="text-sm text-gray-400">Loading 3D Viewer...</span>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/zh" element={<HomeZh />} />
      <Route path="/viewer" element={
        <Suspense fallback={<LoadingScreen />}>
          <Viewer />
        </Suspense>
      } />
    </Routes>
  )
}

export default App
