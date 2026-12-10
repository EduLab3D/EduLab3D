import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useTranslation } from 'react-i18next'
import CanvasFallback from '../components/CanvasFallback'
import {
  plateMotionKm,
  seafloorAgeMyr,
  spreadingHalfRateCmPerYear,
  type BoundaryType,
} from '../physics/tectonics'
import '../App.css'

const WORLD_PER_KM = 1 / 400
const PLATE_WIDTH = 3
const PLATE_DEPTH = 2.4
const PLATE_HEIGHT = 0.4
const BOUNDARY_TYPES: BoundaryType[] = ['divergent', 'convergent', 'transform']
const MIN_RATE = 1
const MAX_RATE = 10
const MAX_TIME_MYR = 20

type SceneProps = {
  boundary: BoundaryType
  rateCmPerYear: number
  elapsedMyr: number
}

function QuakeMarkers({ active }: { active: boolean }) {
  const refs = useRef<(THREE.MeshStandardMaterial | null)[]>([])
  useFrame(({ clock }) => {
    if (!active) return
    const pulse = 0.4 + 0.6 * Math.abs(Math.sin(clock.elapsedTime * 3))
    refs.current.forEach((material) => {
      if (material) material.emissiveIntensity = pulse
    })
  })

  return (
    <>
      {[-0.9, -0.45, 0, 0.45, 0.9].map((z, index) => (
        <mesh key={z} position={[0, 0.35, z]} visible={active}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial
            ref={(node) => {
              refs.current[index] = node
            }}
            color="#fb923c"
            emissive="#f97316"
            emissiveIntensity={0.6}
          />
        </mesh>
      ))}
    </>
  )
}

function TectonicScene({ boundary, rateCmPerYear, elapsedMyr }: SceneProps) {
  const motionKm = plateMotionKm(boundary, rateCmPerYear, elapsedMyr)
  const travel = motionKm * WORLD_PER_KM

  const leftX =
    boundary === 'divergent'
      ? -(PLATE_WIDTH / 2 + travel)
      : boundary === 'convergent'
        ? -PLATE_WIDTH / 2 + Math.min(0.8, travel * 0.25)
        : -PLATE_WIDTH / 2
  const rightX =
    boundary === 'divergent'
      ? PLATE_WIDTH / 2 + travel
      : boundary === 'convergent'
        ? PLATE_WIDTH / 2 - Math.min(0.8, travel * 0.25)
        : PLATE_WIDTH / 2

  const plateOffsetZ = boundary === 'transform' ? Math.min(2.2, travel) : 0
  const ridgeHeight =
    boundary === 'divergent' ? Math.min(1.1, travel * 0.7) : 0
  const mountainHeight =
    boundary === 'convergent' ? Math.min(1.4, travel * 0.5) : 0

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 8, 6]} intensity={1.3} castShadow />

      <gridHelper args={[26, 26, '#1e293b', '#0f172a']} position={[0, -PLATE_HEIGHT / 2 - 0.01, 0]} />

      <mesh position={[leftX, 0, plateOffsetZ]} castShadow receiveShadow>
        <boxGeometry args={[PLATE_WIDTH, PLATE_HEIGHT, PLATE_DEPTH]} />
        <meshStandardMaterial color="#475569" roughness={0.85} />
      </mesh>
      <mesh position={[leftX, PLATE_HEIGHT / 2 + 0.02, plateOffsetZ]}>
        <boxGeometry args={[PLATE_WIDTH - 0.1, 0.06, PLATE_DEPTH - 0.1]} />
        <meshStandardMaterial color="#64748b" roughness={0.7} />
      </mesh>

      <mesh
        position={[
          rightX,
          boundary === 'convergent' ? -0.16 * Math.min(1, travel) : 0,
          -plateOffsetZ,
        ]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[PLATE_WIDTH, PLATE_HEIGHT, PLATE_DEPTH]} />
        <meshStandardMaterial color="#334155" roughness={0.9} />
      </mesh>
      <mesh
        position={[
          rightX,
          (boundary === 'convergent' ? -0.16 * Math.min(1, travel) : 0) +
            PLATE_HEIGHT / 2 +
            0.02,
          -plateOffsetZ,
        ]}
      >
        <boxGeometry args={[PLATE_WIDTH - 0.1, 0.06, PLATE_DEPTH - 0.1]} />
        <meshStandardMaterial color="#1e40af" roughness={0.6} metalness={0.1} />
      </mesh>

      {boundary === 'divergent' && (
        <mesh position={[0, ridgeHeight / 2, 0]}>
          <boxGeometry args={[0.5, 0.2 + ridgeHeight, PLATE_DEPTH * 0.9]} />
          <meshStandardMaterial color="#f97316" emissive="#ea580c" emissiveIntensity={0.7} />
        </mesh>
      )}

      {boundary === 'convergent' && (
        <mesh position={[0, PLATE_HEIGHT / 2, 0]} castShadow>
          <coneGeometry args={[0.55, Math.max(0.2, mountainHeight), 4]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.75} />
        </mesh>
      )}

      {boundary === 'transform' && (
        <mesh position={[0, PLATE_HEIGHT / 2 + 0.05, 0]}>
          <boxGeometry args={[0.07, 0.07, PLATE_DEPTH * 2.2]} />
          <meshStandardMaterial color="#f97316" emissive="#ea580c" emissiveIntensity={0.8} />
        </mesh>
      )}

      <QuakeMarkers active={boundary !== 'divergent'} />
    </>
  )
}

export default function PlateTectonics() {
  const { t } = useTranslation()
  const [boundary, setBoundary] = useState<BoundaryType>('divergent')
  const [rateCmPerYear, setRateCmPerYear] = useState(5)
  const [elapsedMyr, setElapsedMyr] = useState(5)

  const motionKm = useMemo(
    () => plateMotionKm(boundary, rateCmPerYear, elapsedMyr),
    [boundary, elapsedMyr, rateCmPerYear],
  )
  const newCrustAgeMyr = useMemo(
    () => seafloorAgeMyr(motionKm, spreadingHalfRateCmPerYear(rateCmPerYear)),
    [motionKm, rateCmPerYear],
  )

  return (
    <div className="lab-page page-enter">
      <div
        className="lab-scene"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at top, #1a1208 0%, #050403 75%)',
          zIndex: 0,
        }}
      >
        <Canvas camera={{ position: [8, 6, 11], fov: 45 }} shadows fallback={<CanvasFallback />}>
          <TectonicScene
            boundary={boundary}
            rateCmPerYear={rateCmPerYear}
            elapsedMyr={elapsedMyr}
          />
          <OrbitControls
            makeDefault
            enablePan={false}
            minDistance={7}
            maxDistance={24}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>
        <div className="lab-hint">{t('tectonics_lab.drag_hint')}</div>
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
            {t('tectonics_lab.back_to_lab')}
          </Link>
          <h1>{t('tectonics_lab.title')}</h1>
          <p>{t('tectonics_lab.subtitle')}</p>
        </header>

        <div className="lab-panel">
          <div>
            <p className="control-heading">{t('tectonics_lab.boundary_label')}</p>
            <div className="segmented" role="group" aria-label={t('tectonics_lab.boundary_label')}>
              {BOUNDARY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={boundary === type}
                  onClick={() => setBoundary(type)}
                >
                  {t(`tectonics_lab.${type}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="control-stack">
            <label htmlFor="tectonics-rate">
              <span>
                {t('tectonics_lab.rate_label')} ({t('tectonics_lab.rate_value', { value: rateCmPerYear.toFixed(1) })})
              </span>
              <input
                id="tectonics-rate"
                type="range"
                min={MIN_RATE}
                max={MAX_RATE}
                step={0.5}
                value={rateCmPerYear}
                onChange={(event) => setRateCmPerYear(Number(event.target.value))}
              />
            </label>

            <label htmlFor="tectonics-time">
              <span>
                {t('tectonics_lab.time_label')} ({t('tectonics_lab.time_value', { value: elapsedMyr.toFixed(1) })})
              </span>
              <input
                id="tectonics-time"
                type="range"
                min={0}
                max={MAX_TIME_MYR}
                step={0.5}
                value={elapsedMyr}
                onChange={(event) => setElapsedMyr(Number(event.target.value))}
              />
            </label>
          </div>

          <div style={{ height: '1px', background: 'rgba(148, 163, 184, 0.2)' }} />

          <div className="metric-grid">
            <div className="metric-card">
              <p>{t('tectonics_lab.displacement_label')}</p>
              <strong>{t('tectonics_lab.displacement_value', { value: motionKm.toFixed(0) })}</strong>
            </div>
            {boundary === 'divergent' && (
              <div className="metric-card">
                <p>{t('tectonics_lab.crust_age_label')}</p>
                <strong>{t('tectonics_lab.age_value', { value: newCrustAgeMyr.toFixed(1) })}</strong>
              </div>
            )}
          </div>

          <p className="panel-note">{t(`tectonics_lab.${boundary}_desc`)}</p>
          <p className="panel-note">{t('tectonics_lab.scale_note')}</p>
        </div>
      </div>
    </div>
  )
}
