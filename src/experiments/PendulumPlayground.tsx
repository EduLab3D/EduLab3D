import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import type { Group } from 'three'
import { useTranslation } from 'react-i18next'
import CanvasFallback from '../components/CanvasFallback'
import {
  angularFrequencyRadPerS,
  maxSpeedMPerS,
  pendulumEnergyJ,
  pendulumPeriodS,
} from '../physics/pendulum'
import '../App.css'

const PIVOT_Y = 2.2
const MAX_ANGLE_RAD = Math.PI / 3
const MIN_LENGTH_M = 0.5
const MAX_LENGTH_M = 2
const MIN_MASS_KG = 0.5
const MAX_MASS_KG = 5
const EMIT_INTERVAL_S = 0.1

type RigProps = {
  lengthM: number
  massKg: number
  onAngleChange: (angleRad: number) => void
}

function PendulumRig({ lengthM, massKg, onAngleChange }: RigProps) {
  const pivotRef = useRef<Group | null>(null)
  const phaseRef = useRef(0)
  const emitRef = useRef(0)
  const omega = angularFrequencyRadPerS(lengthM)
  const bobRadius = 0.1 + 0.03 * Math.sqrt(massKg)

  useFrame((_, delta) => {
    phaseRef.current += delta * omega
    const angle = MAX_ANGLE_RAD * Math.cos(phaseRef.current)
    if (pivotRef.current) {
      pivotRef.current.rotation.z = angle
    }
    emitRef.current += delta
    if (emitRef.current >= EMIT_INTERVAL_S) {
      emitRef.current = 0
      onAngleChange(angle)
    }
  })

  return (
    <group position={[0, PIVOT_Y, 0]} ref={pivotRef}>
      <mesh position={[0, -lengthM / 2, 0]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, lengthM, 12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[0, -lengthM, 0]} castShadow>
        <sphereGeometry args={[bobRadius, 32, 32]} />
        <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.35} metalness={0.35} roughness={0.25} />
      </mesh>
    </group>
  )
}

function PendulumScene(props: RigProps) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 6, 4]} intensity={1.4} castShadow />
      <pointLight position={[-3, 1, 2]} intensity={0.4} color="#7dd3fc" />

      <mesh position={[0, PIVOT_Y + 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.08, 0.5]} />
        <meshStandardMaterial color="#334155" metalness={0.4} roughness={0.5} />
      </mesh>

      <PendulumRig {...props} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#0b1120" roughness={0.9} />
      </mesh>

      <ContactShadows position={[0, 0, 0]} opacity={0.35} blur={2} far={5} />
      <OrbitControls
        makeDefault
        target={[0, 1.2, 0]}
        minPolarAngle={0.4}
        maxPolarAngle={Math.PI / 2.1}
        enablePan={false}
        minDistance={3}
        maxDistance={10}
      />
    </>
  )
}

export default function PendulumPlayground() {
  const { t } = useTranslation()
  const [lengthM, setLengthM] = useState(1)
  const [massKg, setMassKg] = useState(1)
  const [angleRad, setAngleRad] = useState(MAX_ANGLE_RAD)

  const period = useMemo(() => pendulumPeriodS(lengthM), [lengthM])
  const energy = useMemo(
    () => pendulumEnergyJ(massKg, lengthM, MAX_ANGLE_RAD, angleRad),
    [angleRad, lengthM, massKg],
  )
  const topSpeed = useMemo(
    () => maxSpeedMPerS(lengthM, MAX_ANGLE_RAD),
    [lengthM],
  )
  const total = Math.max(energy.totalJ, 1e-6)
  const potentialShare = (energy.potentialJ / total) * 100

  return (
    <div className="lab-page page-enter">
      <div
        className="lab-scene"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at top, #0f172a 0%, #020617 70%)',
          zIndex: 0,
        }}
      >
        <Canvas camera={{ position: [3.4, 2.4, 5], fov: 45 }} shadows fallback={<CanvasFallback />}>
          <PendulumScene
            lengthM={lengthM}
            massKg={massKg}
            onAngleChange={setAngleRad}
          />
        </Canvas>
        <div className="lab-hint">{t('pendulum_lab.drag_hint')}</div>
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
            {t('pendulum_lab.back_to_lab')}
          </Link>
          <h1>{t('pendulum_lab.title')}</h1>
          <p>{t('pendulum_lab.subtitle')}</p>
        </header>

        <div className="lab-panel">
          <div className="control-stack">
            <label htmlFor="pendulum-length">
              <span>
                {t('pendulum_lab.length_label')} ({t('pendulum_lab.length_value', { value: lengthM.toFixed(2) })})
              </span>
              <input
                id="pendulum-length"
                type="range"
                min={MIN_LENGTH_M}
                max={MAX_LENGTH_M}
                step={0.05}
                value={lengthM}
                onChange={(event) => setLengthM(Number(event.target.value))}
              />
            </label>

            <label htmlFor="pendulum-mass">
              <span>
                {t('pendulum_lab.mass_label')} ({t('pendulum_lab.mass_value', { value: massKg.toFixed(1) })})
              </span>
              <input
                id="pendulum-mass"
                type="range"
                min={MIN_MASS_KG}
                max={MAX_MASS_KG}
                step={0.1}
                value={massKg}
                onChange={(event) => setMassKg(Number(event.target.value))}
              />
            </label>
          </div>

          <div style={{ height: '1px', background: 'rgba(148, 163, 184, 0.2)' }} />

          <div className="metric-grid">
            <div className="metric-card">
              <p>{t('pendulum_lab.period_label')}</p>
              <strong>{t('pendulum_lab.period_value', { value: period.toFixed(2) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('pendulum_lab.total_energy_label')}</p>
              <strong>{t('pendulum_lab.energy_value', { value: energy.totalJ.toFixed(2) })}</strong>
            </div>
          </div>

          <div>
            <div className="energy-bar" aria-hidden="true">
              <span className="energy-bar__potential" style={{ width: `${potentialShare}%` }} />
              <span className="energy-bar__kinetic" style={{ width: `${100 - potentialShare}%` }} />
            </div>
            <div className="energy-legend" style={{ marginTop: '0.6rem' }}>
              <span>
                <i className="legend-dot legend-dot--potential" />
                {t('pendulum_lab.potential_label')} {t('pendulum_lab.energy_value', { value: energy.potentialJ.toFixed(2) })}
              </span>
              <span>
                <i className="legend-dot legend-dot--kinetic" />
                {t('pendulum_lab.kinetic_label')} {t('pendulum_lab.energy_value', { value: energy.kineticJ.toFixed(2) })}
              </span>
              <span>
                {t('pendulum_lab.speed_label')} {t('pendulum_lab.speed_value', { value: topSpeed.toFixed(2) })}
              </span>
            </div>
          </div>

          <p className="panel-note">{t('pendulum_lab.mass_note')}</p>
        </div>
      </div>
    </div>
  )
}
