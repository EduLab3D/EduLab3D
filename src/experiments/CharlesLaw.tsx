import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useTranslation } from 'react-i18next'
import CanvasFallback from '../components/CanvasFallback'
import { solveCharles } from '../physics/charles'
import '../App.css'

const MIN_TEMPERATURE_C = -50
const MAX_TEMPERATURE_C = 150
const CHAMBER_RADIUS = 0.7
const BASE_BOTTOM = -1.5
const LENGTH_PER_ML = 0.006
const MOLECULE_COUNT = 30
const MOLECULE_RADIUS = 0.05

const heightForVolume = (volumeMl: number) => volumeMl * LENGTH_PER_ML

const temperatureColor = (temperatureC: number) => {
  const share =
    (temperatureC - MIN_TEMPERATURE_C) /
    (MAX_TEMPERATURE_C - MIN_TEMPERATURE_C)
  return new THREE.Color('#38bdf8').lerp(new THREE.Color('#fb7185'), share)
}

type Molecule = {
  position: THREE.Vector3
  velocity: THREE.Vector3
}

function GasParticles({
  heightWorld,
  temperatureC,
}: {
  heightWorld: number
  temperatureC: number
}) {
  const molecules = useMemo<Molecule[]>(
    () =>
      Array.from({ length: MOLECULE_COUNT }, () => ({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * CHAMBER_RADIUS * 1.3,
          BASE_BOTTOM + 0.2 + Math.random() * 1.2,
          (Math.random() - 0.5) * CHAMBER_RADIUS * 1.3,
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
        ),
      })),
    [],
  )
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const speedFactor = Math.sqrt(Math.max(temperatureC + 273.15, 1) / 273.15)

  useFrame((_, delta) => {
    const radius = CHAMBER_RADIUS - MOLECULE_RADIUS
    const yMin = BASE_BOTTOM + 0.1
    const yMax = BASE_BOTTOM + Math.max(heightWorld - 0.1, 0.2)

    molecules.forEach((molecule, index) => {
      molecule.position.addScaledVector(molecule.velocity, delta * speedFactor)
      if (molecule.position.y > yMax) {
        molecule.position.y = yMax
        molecule.velocity.y = -Math.abs(molecule.velocity.y)
      }
      if (molecule.position.y < yMin) {
        molecule.position.y = yMin
        molecule.velocity.y = Math.abs(molecule.velocity.y)
      }
      const radial = Math.hypot(molecule.position.x, molecule.position.z)
      if (radial > radius) {
        const scale = radius / radial
        molecule.position.x *= scale
        molecule.position.z *= scale
        molecule.velocity.x *= -1
        molecule.velocity.z *= -1
      }
      const mesh = refs.current[index]
      if (mesh) mesh.position.copy(molecule.position)
    })
  })

  return (
    <>
      {molecules.map((_, index) => (
        <mesh
          key={`gas-${index}`}
          ref={(node) => {
            refs.current[index] = node
          }}
        >
          <sphereGeometry args={[MOLECULE_RADIUS, 10, 10]} />
          <meshBasicMaterial color="#fecdd3" />
        </mesh>
      ))}
    </>
  )
}

function CharlesScene({ temperatureC, volumeMl }: { temperatureC: number; volumeMl: number }) {
  const heightWorld = heightForVolume(volumeMl)
  const topY = BASE_BOTTOM + heightWorld
  const chamberCenter = BASE_BOTTOM + heightWorld / 2
  const heat =
    (temperatureC - MIN_TEMPERATURE_C) / (MAX_TEMPERATURE_C - MIN_TEMPERATURE_C)
  const gasColor = temperatureColor(temperatureC)

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 4]} intensity={1.3} castShadow />

      <mesh position={[0, chamberCenter, 0]} castShadow>
        <cylinderGeometry args={[CHAMBER_RADIUS, CHAMBER_RADIUS, heightWorld, 48, 1, true]} />
        <meshPhysicalMaterial
          color={gasColor}
          transparent
          opacity={0.22}
          roughness={0.1}
          metalness={0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, BASE_BOTTOM - 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[CHAMBER_RADIUS + 0.08, CHAMBER_RADIUS + 0.08, 0.16, 48]} />
        <meshStandardMaterial
          color="#1f2937"
          emissive="#fb7185"
          emissiveIntensity={0.05 + heat * 0.9}
          metalness={0.4}
          roughness={0.5}
        />
      </mesh>

      <mesh position={[0, topY, 0]} castShadow>
        <cylinderGeometry args={[CHAMBER_RADIUS, CHAMBER_RADIUS, 0.08, 48]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[0, topY + 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.84, 20]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.3} roughness={0.4} />
      </mesh>

      <GasParticles heightWorld={heightWorld} temperatureC={temperatureC} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, BASE_BOTTOM - 0.2, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#0b1120" roughness={0.9} />
      </mesh>

      <ContactShadows position={[0, BASE_BOTTOM - 0.17, 0]} opacity={0.35} blur={2} far={4} />
      <OrbitControls
        makeDefault
        target={[0, -0.2, 0]}
        minPolarAngle={0.5}
        maxPolarAngle={Math.PI / 1.9}
        enablePan={false}
        minDistance={3}
        maxDistance={10}
      />
    </>
  )
}

export default function CharlesLaw() {
  const { t } = useTranslation()
  const [temperatureC, setTemperatureC] = useState(0)
  const state = useMemo(() => solveCharles(temperatureC), [temperatureC])

  return (
    <div className="lab-page page-enter">
      <div
        className="lab-scene"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at top, #1b0f14 0%, #05030a 72%)',
          zIndex: 0,
        }}
      >
        <Canvas camera={{ position: [3.4, 1.4, 5] }} shadows fallback={<CanvasFallback />}>
          <CharlesScene temperatureC={temperatureC} volumeMl={state.volumeMl} />
        </Canvas>
        <div className="lab-hint">{t('charles_lab.drag_hint')}</div>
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
            {t('charles_lab.back_to_lab')}
          </Link>
          <h1>{t('charles_lab.title')}</h1>
          <p>{t('charles_lab.subtitle')}</p>
        </header>

        <div className="lab-panel">
          <div className="control-stack">
            <label htmlFor="charles-temperature">
              <span>
                {t('charles_lab.temperature_label')} ({t('charles_lab.temperature_value', { value: temperatureC.toFixed(0) })})
              </span>
              <input
                id="charles-temperature"
                type="range"
                min={MIN_TEMPERATURE_C}
                max={MAX_TEMPERATURE_C}
                step={1}
                value={temperatureC}
                onChange={(event) => setTemperatureC(Number(event.target.value))}
              />
            </label>
          </div>

          <div style={{ height: '1px', background: 'rgba(148, 163, 184, 0.2)' }} />

          <div className="metric-grid">
            <div className="metric-card">
              <p>{t('charles_lab.volume_label')}</p>
              <strong>{t('charles_lab.volume_value', { value: state.volumeMl.toFixed(0) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('charles_lab.kelvin_label')}</p>
              <strong>{t('charles_lab.kelvin_value', { value: state.temperatureK.toFixed(0) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('charles_lab.constant_label')}</p>
              <strong>{t('charles_lab.constant_value', { value: state.constantMlPerK.toFixed(2) })}</strong>
            </div>
          </div>

          <p className="panel-note">{t('charles_lab.note')}</p>
        </div>
      </div>
    </div>
  )
}
