import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useTranslation } from 'react-i18next'
import CanvasFallback from '../components/CanvasFallback'
import {
  FLUID_DENSITIES,
  FLUID_IDS,
  solveBuoyancy,
  type FluidId,
} from '../physics/buoyancy'
import '../App.css'

const MIN_DENSITY = 0.2
const MAX_DENSITY = 3
const BEAKER_RADIUS = 1.3
const FLUID_RADIUS = 1.26
const BEAKER_BOTTOM = -1.6
const FLUID_SURFACE_Y = 0.6
const FLUID_HEIGHT = FLUID_SURFACE_Y - BEAKER_BOTTOM
const BLOCK_SIZE = 0.8

const FLUID_COLORS: Record<FluidId, string> = {
  water: '#38bdf8',
  seawater: '#22d3ee',
  oil: '#fbbf24',
  alcohol: '#a78bfa',
}

function blockColor(density: number) {
  return new THREE.Color('#f59e0b').lerp(
    new THREE.Color('#94a3b8'),
    density / MAX_DENSITY,
  )
}

function BuoyancyScene({
  density,
  fluid,
  state,
}: {
  density: number
  fluid: FluidId
  state: ReturnType<typeof solveBuoyancy>
}) {
  const fluidColor = FLUID_COLORS[fluid]

  let blockCenterY = -0.3
  if (state.state === 'float') {
    blockCenterY =
      FLUID_SURFACE_Y - state.submergedFraction * BLOCK_SIZE + BLOCK_SIZE / 2
  } else if (state.state === 'sink') {
    blockCenterY = BEAKER_BOTTOM + BLOCK_SIZE / 2 + 0.01
  }

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 7, 5]} intensity={1.4} castShadow />
      <pointLight position={[-3, 2, 3]} intensity={0.4} color={fluidColor} />

      <mesh position={[0, BEAKER_BOTTOM + FLUID_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[FLUID_RADIUS, FLUID_RADIUS, FLUID_HEIGHT, 48]} />
        <meshPhysicalMaterial
          color={fluidColor}
          transparent
          opacity={0.35}
          roughness={0.1}
          metalness={0.05}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, BEAKER_BOTTOM + 1.25, 0]} castShadow>
        <cylinderGeometry args={[BEAKER_RADIUS, BEAKER_RADIUS, 2.5, 48, 1, true]} />
        <meshPhysicalMaterial
          color="#cbd5e1"
          transparent
          opacity={0.16}
          roughness={0.05}
          metalness={0.1}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, FLUID_SURFACE_Y, 0]}>
        <torusGeometry args={[FLUID_RADIUS, 0.012, 8, 64]} />
        <meshBasicMaterial color={fluidColor} transparent opacity={0.8} />
      </mesh>

      <mesh position={[0, blockCenterY, 0]} castShadow receiveShadow>
        <boxGeometry args={[BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE]} />
        <meshStandardMaterial
          color={blockColor(density)}
          metalness={density > 1.5 ? 0.5 : 0.1}
          roughness={0.55}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, BEAKER_BOTTOM - 0.01, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#0b1120" roughness={0.9} />
      </mesh>

      <OrbitControls
        makeDefault
        target={[0, -0.3, 0]}
        minPolarAngle={0.6}
        maxPolarAngle={Math.PI / 1.9}
        enablePan={false}
        minDistance={3}
        maxDistance={9}
      />
    </>
  )
}

export default function BuoyancyLab() {
  const { t } = useTranslation()
  const [density, setDensity] = useState(0.6)
  const [fluid, setFluid] = useState<FluidId>('water')
  const state = useMemo(
    () => solveBuoyancy(density, FLUID_DENSITIES[fluid]),
    [density, fluid],
  )

  return (
    <div className="lab-page page-enter">
      <div
        className="lab-scene"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at top, #0a1622 0%, #04070c 72%)',
          zIndex: 0,
        }}
      >
        <Canvas camera={{ position: [3.2, 1.6, 5] }} shadows fallback={<CanvasFallback />}>
          <BuoyancyScene density={density} fluid={fluid} state={state} />
        </Canvas>
        <div className="lab-hint">{t('buoyancy_lab.drag_hint')}</div>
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
            {t('buoyancy_lab.back_to_lab')}
          </Link>
          <h1>{t('buoyancy_lab.title')}</h1>
          <p>{t('buoyancy_lab.subtitle')}</p>
        </header>

        <div className="lab-panel">
          <div className="control-stack">
            <label htmlFor="buoyancy-density">
              <span>
                {t('buoyancy_lab.density_label')} ({t('buoyancy_lab.density_value', { value: density.toFixed(2) })})
              </span>
              <input
                id="buoyancy-density"
                type="range"
                min={MIN_DENSITY}
                max={MAX_DENSITY}
                step={0.05}
                value={density}
                onChange={(event) => setDensity(Number(event.target.value))}
              />
            </label>
          </div>

          <div>
            <p className="control-heading">{t('buoyancy_lab.fluid_label')}</p>
            <div className="segmented" role="group" aria-label={t('buoyancy_lab.fluid_label')}>
              {FLUID_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={fluid === id}
                  onClick={() => setFluid(id)}
                >
                  {t(`buoyancy_lab.fluids.${id}`)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ height: '1px', background: 'rgba(148, 163, 184, 0.2)' }} />

          <div className="metric-grid">
            <div className="metric-card">
              <p>{t('buoyancy_lab.weight_label')}</p>
              <strong>{t('buoyancy_lab.force_value', { value: state.weightN.toFixed(2) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('buoyancy_lab.buoyant_label')}</p>
              <strong>{t('buoyancy_lab.force_value', { value: state.buoyantForceN.toFixed(2) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('buoyancy_lab.apparent_label')}</p>
              <strong>{t('buoyancy_lab.force_value', { value: state.apparentWeightN.toFixed(2) })}</strong>
            </div>
            <div className="metric-card">
              <p>{t('buoyancy_lab.state_label')}</p>
              <strong>{t(`buoyancy_lab.state_${state.state}`)}</strong>
            </div>
          </div>

          <p className="panel-note">{t('buoyancy_lab.note')}</p>
        </div>
      </div>
    </div>
  )
}
