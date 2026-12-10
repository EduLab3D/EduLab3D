import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { Line, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useTranslation } from 'react-i18next'
import CanvasFallback from '../components/CanvasFallback'
import { orbitalPeriodYears, solveOrbit } from '../physics/orbit'
import '../App.css'

const WORLD_PER_AU = 1.3
const MIN_RADIUS_AU = 0.4
const MAX_RADIUS_AU = 5
const REAL_SECONDS_PER_ORBIT_YEAR = 2.5
const ORBIT_SEGMENTS = 160

const clampRadiusAu = (value: number) =>
  THREE.MathUtils.clamp(value, MIN_RADIUS_AU, MAX_RADIUS_AU)

const orbitPoints = (radiusAu: number) => {
  const radius = radiusAu * WORLD_PER_AU
  return Array.from({ length: ORBIT_SEGMENTS + 1 }, (_, index) => {
    const angle = (index / ORBIT_SEGMENTS) * Math.PI * 2
    return new THREE.Vector3(
      Math.cos(angle) * radius,
      0,
      Math.sin(angle) * radius,
    )
  })
}

type OrbitSceneProps = {
  radiusAu: number
  onRadiusChange: (radiusAu: number) => void
  onInteractionChange: (active: boolean) => void
}

function OrbitSystem({
  radiusAu,
  onRadiusChange,
  onInteractionChange,
}: OrbitSceneProps) {
  const { camera, gl } = useThree()
  const planetRef = useRef<THREE.Mesh | null>(null)
  const draggingRef = useRef(false)
  const phaseRef = useRef(0)
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const pointer = useMemo(() => new THREE.Vector2(), [])
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), [])
  const hitPoint = useMemo(() => new THREE.Vector3(), [])
  const ring = useMemo(() => orbitPoints(radiusAu), [radiusAu])

  const radiusFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const rect = gl.domElement.getBoundingClientRect()
      pointer.set(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1,
      )
      raycaster.setFromCamera(pointer, camera)
      if (!raycaster.ray.intersectPlane(plane, hitPoint)) return null
      return clampRadiusAu(Math.hypot(hitPoint.x, hitPoint.z) / WORLD_PER_AU)
    },
    [camera, gl, hitPoint, plane, pointer, raycaster],
  )

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      if (!draggingRef.current) return
      const next = radiusFromPointer(event.clientX, event.clientY)
      if (next !== null) onRadiusChange(next)
    }
    const stop = () => {
      if (!draggingRef.current) return
      draggingRef.current = false
      onInteractionChange(false)
      document.body.style.cursor = ''
    }
    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
      document.body.style.cursor = ''
    }
  }, [onInteractionChange, onRadiusChange, radiusFromPointer])

  useFrame((_, delta) => {
    const periodSeconds =
      orbitalPeriodYears(radiusAu) * REAL_SECONDS_PER_ORBIT_YEAR
    phaseRef.current += (delta / Math.max(periodSeconds, 0.01)) * Math.PI * 2
    if (!planetRef.current) return
    const radius = radiusAu * WORLD_PER_AU
    planetRef.current.position.set(
      Math.cos(phaseRef.current) * radius,
      0,
      -Math.sin(phaseRef.current) * radius,
    )
  })

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    draggingRef.current = true
    onInteractionChange(true)
    document.body.style.cursor = 'ew-resize'
  }

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 0, 0]} intensity={2.2} color="#fde68a" distance={30} />

      <mesh>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.6} />
      </mesh>

      <Line points={ring} color="#64748b" lineWidth={1} transparent opacity={0.55} />

      <mesh
        ref={planetRef}
        onPointerDown={handlePointerDown}
        onPointerOver={() => {
          onInteractionChange(true)
          if (!draggingRef.current) document.body.style.cursor = 'ew-resize'
        }}
        onPointerOut={() => {
          if (!draggingRef.current) {
            onInteractionChange(false)
            document.body.style.cursor = ''
          }
        }}
      >
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.35} roughness={0.35} />
      </mesh>
    </>
  )
}

export default function PlanetOrbitSandbox() {
  const { t } = useTranslation()
  const [radiusAu, setRadiusAu] = useState(1)
  const [interacting, setInteracting] = useState(false)
  const orbit = useMemo(() => solveOrbit(radiusAu), [radiusAu])

  return (
    <div className="lab-page page-enter">
      <div
        className="lab-scene"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, #0b1026 0%, #03040a 75%)',
          zIndex: 0,
        }}
      >
        <Canvas camera={{ position: [0, 8, 10], fov: 45 }} fallback={<CanvasFallback />}>
          <Stars radius={90} depth={50} count={3500} factor={4} saturation={0} fade speed={0.5} />
          <OrbitSystem
            radiusAu={radiusAu}
            onRadiusChange={setRadiusAu}
            onInteractionChange={setInteracting}
          />
          <OrbitControls
            makeDefault
            enabled={!interacting}
            enablePan={false}
            minDistance={4}
            maxDistance={24}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>
        <div className="lab-hint">{t('orbit_lab.drag_hint')}</div>
      </div>

      <div
        className="lab-overlay"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 10, padding: '2rem' }}
      >
        <header className="lab-header" style={{ pointerEvents: 'auto', width: 'fit-content' }}>
          <Link to="/experiments" className="ghost-button lab-back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {t('orbit_lab.back_to_lab')}
          </Link>
          <h1>{t('orbit_lab.title')}</h1>
          <p>{t('orbit_lab.subtitle')}</p>
        </header>

        <div className="lab-panel">
          <div className="control-stack">
            <label htmlFor="orbit-radius">
              <span>
                {t('orbit_lab.radius_label')} ({t('orbit_lab.radius_value', { value: radiusAu.toFixed(1) })})
              </span>
              <input
                id="orbit-radius"
                type="range"
                min={MIN_RADIUS_AU}
                max={MAX_RADIUS_AU}
                step={0.1}
                value={radiusAu}
                onChange={(event) => setRadiusAu(Number(event.target.value))}
              />
            </label>
          </div>

          <div style={{ height: '1px', background: 'rgba(148, 163, 184, 0.2)' }} />

          <div className="metric-grid">
            <div className="metric-card">
              <p>{t('orbit_lab.period_label')}</p>
              <strong>{t('orbit_lab.period_value', { value: orbit.periodYears.toFixed(2) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('orbit_lab.speed_label')}</p>
              <strong>{t('orbit_lab.speed_value', { value: orbit.speedKms.toFixed(1) })}</strong>
            </div>
          </div>

          <p className="panel-note">{t('orbit_lab.drag_note')}</p>
        </div>
      </div>
    </div>
  )
}
