import { useState, useCallback, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'
import URDFLoader from 'urdf-loader'

const MODELS = [
  {
    id: 'tablet_stand_fixed_v2',
    label: 'Tablet Stand',
    desc: 'Adjustable tablet stand with rail lift mechanism, arm pivot, and tray pivot.',
    dof: 3,
    joints: '1 prismatic + 2 revolute',
    category: 'Consumer',
  },
  {
    id: 'desktop_storage_box',
    label: 'Desktop Storage Box',
    desc: 'Desktop organizer with 6 individually sliding drawers using prismatic joints.',
    dof: 6,
    joints: '6 prismatic',
    category: 'Furniture',
  },
]

function JointSlider({ name, joint, value, onChange }) {
  const isPrismatic = joint.type === 'prismatic'
  const unit = isPrismatic ? 'm' : 'rad'
  const step = isPrismatic ? Math.max(0.001, (joint.upper - joint.lower) / 200) : 0.01
  const pct = ((value - joint.lower) / (joint.upper - joint.lower)) * 100

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-gray-400 font-mono truncate max-w-[200px]">{name}</span>
        <span className="text-xs text-cyber-blue font-mono">
          {isPrismatic ? value.toFixed(3) : value.toFixed(2)} {unit}
        </span>
      </div>
      <div className="relative h-6 flex items-center">
        <div className="absolute inset-x-0 h-1 rounded-full bg-dark-700">
          <div
            className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={joint.lower}
          max={joint.upper}
          step={step}
          value={value}
          onChange={e => onChange(name, parseFloat(e.target.value))}
          className="absolute inset-x-0 w-full h-6 opacity-0 cursor-pointer"
        />
        <div
          className="absolute w-3 h-3 rounded-full bg-cyber-blue shadow-lg shadow-cyber-blue/30 pointer-events-none transition-all duration-75"
          style={{ left: `calc(${pct}% - 6px)` }}
        />
      </div>
    </div>
  )
}

function URDFViewerCanvas({ modelId, onJointsReady, jointValues }) {
  const containerRef = useRef(null)
  const sceneRef = useRef({})

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x080810)
    scene.fog = new THREE.FogExp2(0x080810, 0.6)

    const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 100)
    camera.position.set(1.2, 1.0, 0.9)
    camera.up.set(0, 0, 1)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(0, 0, 0.3)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.update()

    const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.0)
    scene.add(hemi)
    const dir1 = new THREE.DirectionalLight(0xffffff, 0.8)
    dir1.position.set(5, 5, 8)
    scene.add(dir1)
    const dir2 = new THREE.DirectionalLight(0xffffff, 0.5)
    dir2.position.set(-4, -3, 5)
    scene.add(dir2)
    const dir3 = new THREE.DirectionalLight(0xffffff, 0.3)
    dir3.position.set(0, 0, -5)
    scene.add(dir3)

    const grid = new THREE.GridHelper(2, 30, 0x1a3a5a, 0x0a1a2a)
    grid.rotation.x = Math.PI / 2
    scene.add(grid)

    sceneRef.current = { scene, camera, controls, renderer, robot: null }

    const resize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', resize)
    resize()

    let animId
    const tick = () => {
      animId = requestAnimationFrame(tick)
      controls.update()
      renderer.render(scene, camera)
    }
    tick()

    container.__setJoint = (name, value) => {
      if (sceneRef.current.robot) sceneRef.current.robot.setJointValue(name, value)
    }

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  useEffect(() => {
    if (!modelId) return
    const { scene, camera, controls } = sceneRef.current
    if (!scene) return

    if (sceneRef.current.robot) {
      scene.remove(sceneRef.current.robot)
      sceneRef.current.robot.traverse(obj => {
        if (obj.isMesh) {
          obj.geometry?.dispose()
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose())
          else obj.material?.dispose()
        }
      })
      sceneRef.current.robot = null
    }

    const base = import.meta.env.BASE_URL
    const urdfUrl = `${base}models/${modelId}/${modelId}.urdf`
    const assetBase = `${base}models/${modelId}/`
    const loader = new URDFLoader()
    loader.packages = { '': assetBase }
    loader.workingPath = assetBase
    loader.loadMeshCb = (path, manager, _material, onComplete) => {
      new STLLoader(manager).load(path, geom => {
        const mat = new THREE.MeshPhysicalMaterial({
          color: 0xd0d4d8,
          metalness: 0.3,
          roughness: 0.4,
          clearcoat: 0.2,
          clearcoatRoughness: 0.3,
        })
        onComplete(new THREE.Mesh(geom, mat))
      }, undefined, err => onComplete(null, err))
    }

    loader.load(urdfUrl, loaded => {
      sceneRef.current.robot = loaded
      scene.add(loaded)

      const box = new THREE.Box3().setFromObject(loaded)
      if (isFinite(box.min.x)) {
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        const radius = Math.max(size.x, size.y, size.z) * 0.9 + 0.2
        controls.target.copy(center)
        camera.position.set(center.x + radius * 1.0, center.y + radius * 1.2, center.z + radius * 0.8)
        camera.near = Math.max(0.001, radius / 1000)
        camera.far = Math.max(50, radius * 50)
        camera.updateProjectionMatrix()
        controls.update()
      }

      const joints = {}
      const robotJoints = loaded.joints || {}
      for (const name of Object.keys(robotJoints)) {
        const joint = robotJoints[name]
        const jtype = joint.jointType || joint._jointType || joint.type
        if (jtype === 'fixed' || jtype === undefined) continue
        const limit = joint.limit || {}
        let lo = Number(limit.lower ?? joint.lowerLimit ?? -Math.PI)
        let hi = Number(limit.upper ?? joint.upperLimit ?? Math.PI)
        if (!isFinite(lo) || !isFinite(hi) || lo >= hi) { lo = -Math.PI; hi = Math.PI }
        joints[name] = { type: jtype, lower: lo, upper: hi, value: 0 }
      }
      if (onJointsReady) onJointsReady(joints)
    })
  }, [modelId, onJointsReady])

  useEffect(() => {
    const container = containerRef.current
    if (!container || !container.__setJoint) return
    Object.entries(jointValues || {}).forEach(([name, val]) => {
      container.__setJoint(name, val)
    })
  }, [jointValues])

  return <div ref={containerRef} className="w-full h-full" />
}

export default function Viewer() {
  const [selectedModel, setSelectedModel] = useState(MODELS[0])
  const [joints, setJoints] = useState({})
  const [jointValues, setJointValues] = useState({})
  const [isPlaying, setIsPlaying] = useState(false)
  const animRef = useRef(null)

  const handleJointsReady = useCallback((j) => {
    setJoints(j)
    const vals = {}
    Object.keys(j).forEach(name => { vals[name] = 0 })
    setJointValues(vals)
  }, [])

  const handleSliderChange = (name, value) => {
    setJointValues(prev => ({ ...prev, [name]: value }))
  }

  const resetAll = () => {
    const newVals = {}
    Object.keys(joints).forEach(name => { newVals[name] = 0 })
    setJointValues(newVals)
  }

  useEffect(() => {
    if (!isPlaying) {
      if (animRef.current) cancelAnimationFrame(animRef.current)
      return
    }

    let t = 0
    const jointNames = Object.keys(joints)
    const animate = () => {
      t += 0.02
      const newVals = {}
      jointNames.forEach((name, i) => {
        const j = joints[name]
        const mid = (j.lower + j.upper) / 2
        const amp = (j.upper - j.lower) / 2 * 0.6
        const val = mid + Math.sin(t + i * 0.8) * amp
        newVals[name] = val
      })
      setJointValues(newVals)
      animRef.current = requestAnimationFrame(animate)
    }
    animate()
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current) }
  }, [isPlaying, joints])

  return (
    <div className="h-screen w-screen bg-dark-900 flex overflow-hidden">
      <div className="flex-1 relative">
        <URDFViewerCanvas
          modelId={selectedModel.id}
          onJointsReady={handleJointsReady}
          jointValues={jointValues}
        />

        <div className="absolute top-0 left-0 right-0 h-14 flex items-center justify-between px-6 bg-gradient-to-b from-dark-900/90 to-transparent pointer-events-none">
          <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors pointer-events-auto">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 font-mono">ASSEMCAD</span>
            <span className="text-xs text-cyber-blue font-medium">Interactive Viewer</span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-10 flex items-center justify-between px-6 bg-gradient-to-t from-dark-900/90 to-transparent pointer-events-none">
          <div className="flex items-center gap-4 text-xs text-gray-500 font-mono">
            <span>DOF: <span className="text-cyber-blue">{selectedModel.dof}</span></span>
            <span>Joints: <span className="text-cyber-green">{Object.keys(joints).length}</span></span>
          </div>
          <span className="text-xs text-gray-600">Drag to orbit | Scroll to zoom | Right-click to pan</span>
        </div>
      </div>

      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-[380px] h-full border-l border-cyan-900/20 bg-dark-800/80 backdrop-blur-xl flex flex-col overflow-hidden"
      >
        <div className="p-5 border-b border-gray-800/50">
          <h2 className="text-sm font-semibold text-white mb-3 tracking-wide flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
            Assembly Models
          </h2>
          <div className="flex flex-col gap-2">
            {MODELS.map(model => (
              <button
                key={model.id}
                onClick={() => setSelectedModel(model)}
                className={`text-left px-4 py-3 rounded-xl transition-all ${
                  selectedModel.id === model.id
                    ? 'bg-cyber-blue/10 border border-cyber-blue/30 shadow-lg shadow-cyber-blue/5'
                    : 'border border-transparent hover:bg-dark-700/50 hover:border-gray-700/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium ${selectedModel.id === model.id ? 'text-cyber-blue' : 'text-gray-300'}`}>
                    {model.label}
                  </span>
                  <span className="text-xs text-gray-600 font-mono">{model.dof} DOF</span>
                </div>
                <span className="text-xs text-gray-500 mt-0.5 block">{model.category}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 py-4 border-b border-gray-800/50">
          <div className="glass-card rounded-xl p-4">
            <h3 className="text-xs font-semibold text-cyber-purple uppercase tracking-wider mb-2">Model Info</h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">{selectedModel.desc}</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-dark-900/50 rounded-lg p-2">
                <span className="text-gray-600 block">Type</span>
                <span className="text-white font-mono text-[10px]">{selectedModel.joints}</span>
              </div>
              <div className="bg-dark-900/50 rounded-lg p-2">
                <span className="text-gray-600 block">DOF</span>
                <span className="text-cyber-blue font-mono">{selectedModel.dof}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Joint Controls</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  isPlaying
                    ? 'bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/30'
                    : 'bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30'
                }`}
              >
                {isPlaying ? 'Stop' : 'Animate'}
              </button>
              <button
                onClick={resetAll}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-dark-700 text-gray-400 hover:text-white transition-colors border border-gray-700"
              >
                Reset
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedModel.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-3"
            >
              {Object.entries(joints).map(([name, joint]) => (
                <JointSlider
                  key={name}
                  name={name}
                  joint={joint}
                  value={jointValues[name] || 0}
                  onChange={handleSliderChange}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {Object.keys(joints).length === 0 && (
            <div className="text-center py-8">
              <p className="text-xs text-gray-600">Loading joints...</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
