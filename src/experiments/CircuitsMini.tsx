import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useTranslation } from 'react-i18next'
import CanvasFallback from '../components/CanvasFallback'
import {
  MAX_BULBS,
  MIN_BULBS,
  solveSeriesCircuit,
  type SeriesCircuit,
} from '../physics/circuit'
import '../App.css'

const LOOP_HALF_WIDTH = 2.1
const LOOP_HALF_HEIGHT = 1.2
const ELECTRON_COUNT = 26
const MIN_VOLTAGE_V = 1.5
const MAX_VOLTAGE_V = 12
const BULB_SPACING = 0.7

const loopPerimeter = 4 * (LOOP_HALF_WIDTH + LOOP_HALF_HEIGHT)

/** Position along the rectangular loop, parameter t in [0, 1). */
const pointOnLoop = (t: number): THREE.Vector3 => {
  const wrapped = ((t % 1) + 1) % 1
  let distance = wrapped * loopPerimeter
  const width = LOOP_HALF_WIDTH * 2
  const height = LOOP_HALF_HEIGHT * 2

  if (distance < width) {
    return new THREE.Vector3(-LOOP_HALF_WIDTH + distance, LOOP_HALF_HEIGHT, 0)
  }
  distance -= width
  if (distance < height) {
    return new THREE.Vector3(LOOP_HALF_WIDTH, LOOP_HALF_HEIGHT - distance, 0)
  }
  distance -= height
  if (distance < width) {
    return new THREE.Vector3(LOOP_HALF_WIDTH - distance, -LOOP_HALF_HEIGHT, 0)
  }
  distance -= width
  return new THREE.Vector3(-LOOP_HALF_WIDTH, -LOOP_HALF_HEIGHT + distance, 0)
}

const LOOP_POINTS = (() => {
  const corners = [
    new THREE.Vector3(-LOOP_HALF_WIDTH, LOOP_HALF_HEIGHT, 0),
    new THREE.Vector3(LOOP_HALF_WIDTH, LOOP_HALF_HEIGHT, 0),
    new THREE.Vector3(LOOP_HALF_WIDTH, -LOOP_HALF_HEIGHT, 0),
    new THREE.Vector3(-LOOP_HALF_WIDTH, -LOOP_HALF_HEIGHT, 0),
  ]
  return [...corners, corners[0]]
})()

const bulbPositions = (count: number) =>
  Array.from({ length: count }, (_, index) => {
    const y = (index - (count - 1) / 2) * BULB_SPACING
    return new THREE.Vector3(LOOP_HALF_WIDTH, y, 0)
  })

function Electrons({ circuit }: { circuit: SeriesCircuit }) {
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const offsetRef = useRef(0)
  const drift = Math.min(0.9, circuit.currentA * 0.09)

  useFrame((_, delta) => {
    offsetRef.current += delta * drift
    refs.current.forEach((mesh, index) => {
      if (!mesh) return
      const base = index / ELECTRON_COUNT
      mesh.position.copy(pointOnLoop(base + offsetRef.current))
      mesh.visible = circuit.currentA > 0
    })
  })

  return (
    <>
      {Array.from({ length: ELECTRON_COUNT }, (_, index) => (
        <mesh
          key={`electron-${index}`}
          ref={(node) => {
            refs.current[index] = node
          }}
        >
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color="#fde68a" />
        </mesh>
      ))}
    </>
  )
}

function SwitchLever({ closed }: { closed: boolean }) {
  return (
    <group position={[-0.35, LOOP_HALF_HEIGHT, 0]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.16, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.7, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.16, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
      </mesh>
      <group rotation={[0, 0, closed ? 0 : 0.9]}>
        <mesh position={[0.35, 0, 0]}>
          <boxGeometry args={[0.72, 0.06, 0.08]} />
          <meshStandardMaterial color={closed ? '#fbbf24' : '#64748b'} emissive={closed ? '#f59e0b' : '#000000'} emissiveIntensity={0.4} metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

function CircuitScene({ circuit }: { circuit: SeriesCircuit }) {
  const bulbs = useMemo(
    () => bulbPositions(circuit.bulbCount),
    [circuit.bulbCount],
  )
  const glow = 0.06 + circuit.brightness * 2.6

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[2, 3, 5]} intensity={1} />
      <pointLight position={[0, 0, 4]} intensity={0.6} />

      <Line points={LOOP_POINTS} color="#94a3b8" lineWidth={2.5} />

      {/* Battery on the bottom edge */}
      <group position={[0, -LOOP_HALF_HEIGHT, 0]}>
        <mesh>
          <boxGeometry args={[0.7, 0.38, 0.28]} />
          <meshStandardMaterial color="#475569" metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.18, 12]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

      <SwitchLever closed={circuit.switchClosed} />

      {bulbs.map((position, index) => (
        <group key={`bulb-${index}`} position={position}>
          <mesh>
            <sphereGeometry args={[0.17, 24, 24]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={glow}
              roughness={0.2}
            />
          </mesh>
          {circuit.brightness > 0.02 && (
            <pointLight intensity={circuit.brightness * 1.4} distance={2.4} color="#fde68a" />
          )}
        </group>
      ))}

      <Electrons circuit={circuit} />
    </>
  )
}

export default function CircuitsMini() {
  const { t } = useTranslation()
  const [voltageV, setVoltageV] = useState(6)
  const [bulbCount, setBulbCount] = useState(2)
  const [switchClosed, setSwitchClosed] = useState(true)

  const circuit = useMemo(
    () => solveSeriesCircuit(voltageV, bulbCount, switchClosed),
    [bulbCount, switchClosed, voltageV],
  )

  return (
    <div className="lab-page page-enter">
      <div
        className="lab-scene"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, #101a2e 0%, #04050a 75%)',
          zIndex: 0,
        }}
      >
        <Canvas camera={{ position: [0, 0, 6.4], fov: 45 }} fallback={<CanvasFallback />}>
          <CircuitScene circuit={circuit} />
          <OrbitControls
            makeDefault
            enablePan={false}
            minPolarAngle={Math.PI / 2 - 0.35}
            maxPolarAngle={Math.PI / 2 + 0.35}
            minAzimuthAngle={-0.4}
            maxAzimuthAngle={0.4}
            minDistance={5}
            maxDistance={10}
          />
        </Canvas>
        <div className="lab-hint">{t('circuits_lab.drag_hint')}</div>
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
            {t('circuits_lab.back_to_lab')}
          </Link>
          <h1>{t('circuits_lab.title')}</h1>
          <p>{t('circuits_lab.subtitle')}</p>
        </header>

        <div className="lab-panel">
          <div className="control-stack">
            <label htmlFor="circuit-voltage">
              <span>
                {t('circuits_lab.voltage_label')} ({t('circuits_lab.voltage_value', { value: voltageV.toFixed(1) })})
              </span>
              <input
                id="circuit-voltage"
                type="range"
                min={MIN_VOLTAGE_V}
                max={MAX_VOLTAGE_V}
                step={0.5}
                value={voltageV}
                onChange={(event) => setVoltageV(Number(event.target.value))}
              />
            </label>
          </div>

          <div>
            <p className="control-heading">{t('circuits_lab.bulbs_label')}</p>
            <div className="segmented" role="group" aria-label={t('circuits_lab.bulbs_label')}>
              {Array.from({ length: MAX_BULBS - MIN_BULBS + 1 }, (_, index) => MIN_BULBS + index).map((count) => (
                <button
                  key={count}
                  type="button"
                  aria-pressed={bulbCount === count}
                  onClick={() => setBulbCount(count)}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="control-heading">{t('circuits_lab.switch_label')}</p>
            <div className="segmented" role="group" aria-label={t('circuits_lab.switch_label')}>
              <button type="button" aria-pressed={switchClosed} onClick={() => setSwitchClosed(true)}>
                {t('circuits_lab.switch_on')}
              </button>
              <button type="button" aria-pressed={!switchClosed} onClick={() => setSwitchClosed(false)}>
                {t('circuits_lab.switch_off')}
              </button>
            </div>
          </div>

          <div style={{ height: '1px', background: 'rgba(148, 163, 184, 0.2)' }} />

          <div className="metric-grid">
            <div className="metric-card">
              <p>{t('circuits_lab.current_label')}</p>
              <strong>{t('circuits_lab.current_value', { value: circuit.currentA.toFixed(2) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('circuits_lab.power_label')}</p>
              <strong>{t('circuits_lab.power_value', { value: circuit.bulbPowerW.toFixed(1) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('circuits_lab.total_power_label')}</p>
              <strong>{t('circuits_lab.power_value', { value: circuit.totalPowerW.toFixed(1) })}</strong>
            </div>
          </div>

          <p className="panel-note">{t('circuits_lab.series_note')}</p>
        </div>
      </div>
    </div>
  )
}
