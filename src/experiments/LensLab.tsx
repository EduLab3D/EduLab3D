import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import { useTranslation } from 'react-i18next'
import CanvasFallback from '../components/CanvasFallback'
import { solveLens } from '../physics/lens'
import '../App.css'

const WORLD_PER_CM = 0.1
const OBJECT_HEIGHT = 0.9
const X_MAX = 7
const MIN_FOCAL_CM = 5
const MAX_FOCAL_CM = 20
const MIN_OBJECT_CM = 5
const MAX_OBJECT_CM = 60
const LENS_HALF_HEIGHT = 1.7

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

function LensScene({
  focalLengthCm,
  objectDistanceCm,
}: {
  focalLengthCm: number
  objectDistanceCm: number
}) {
  const image = solveLens(focalLengthCm, objectDistanceCm)
  const xObject = -objectDistanceCm * WORLD_PER_CM
  const xFocal = focalLengthCm * WORLD_PER_CM
  const hasImage = Number.isFinite(image.imageDistanceCm)
  const xImage = hasImage ? image.imageDistanceCm * WORLD_PER_CM : 0
  const rawImageHeight = hasImage ? image.magnification * OBJECT_HEIGHT : 0
  const imageVisible = hasImage && Math.abs(xImage) <= X_MAX
  const imageHeight = clamp(rawImageHeight, -2.4, 2.4)

  const parallelRayOut = new THREE.Vector3(
    X_MAX,
    OBJECT_HEIGHT * (1 - X_MAX / xFocal),
    0,
  )
  const centralRayOut = new THREE.Vector3(
    X_MAX,
    (OBJECT_HEIGHT * X_MAX) / xObject,
    0,
  )

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[0, 2, 6]} intensity={0.8} />

      <Line
        points={[
          new THREE.Vector3(-X_MAX - 0.4, 0, 0),
          new THREE.Vector3(X_MAX + 0.4, 0, 0),
        ]}
        color="#64748b"
        lineWidth={1}
        transparent
        opacity={0.6}
      />

      <mesh scale={[0.09, LENS_HALF_HEIGHT, 0.09]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshPhysicalMaterial
          color="#a3e635"
          transparent
          opacity={0.32}
          roughness={0.1}
          metalness={0.1}
          depthWrite={false}
        />
      </mesh>

      {[-xFocal, xFocal].map((x) => (
        <mesh key={`focus-${x}`} position={[x, 0, 0]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color="#fbbf24" />
        </mesh>
      ))}

      {/* Object arrow */}
      <Line
        points={[
          new THREE.Vector3(xObject, 0, 0),
          new THREE.Vector3(xObject, OBJECT_HEIGHT, 0),
        ]}
        color="#fb923c"
        lineWidth={4}
      />
      <mesh position={[xObject, OBJECT_HEIGHT, 0]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color="#fb923c" />
      </mesh>

      {/* Parallel incident ray, refracted through the far focal point */}
      <Line
        points={[
          new THREE.Vector3(xObject, OBJECT_HEIGHT, 0),
          new THREE.Vector3(0, OBJECT_HEIGHT, 0),
        ]}
        color="#f472b6"
        lineWidth={2}
      />
      <Line
        points={[new THREE.Vector3(0, OBJECT_HEIGHT, 0), parallelRayOut]}
        color="#f472b6"
        lineWidth={2}
      />

      {/* Ray through the lens centre continues straight */}
      <Line
        points={[
          new THREE.Vector3(xObject, OBJECT_HEIGHT, 0),
          new THREE.Vector3(0, 0, 0),
        ]}
        color="#38bdf8"
        lineWidth={2}
      />
      <Line
        points={[new THREE.Vector3(0, 0, 0), centralRayOut]}
        color="#38bdf8"
        lineWidth={2}
      />

      {imageVisible && (
        <>
          <Line
            points={[
              new THREE.Vector3(xImage, 0, 0),
              new THREE.Vector3(xImage, imageHeight, 0),
            ]}
            color="#a3e635"
            lineWidth={4}
            dashed={image.isVirtual}
            dashScale={4}
          />
          <mesh position={[xImage, imageHeight, 0]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshBasicMaterial color="#a3e635" />
          </mesh>

          {image.isVirtual && (
            <>
              <Line
                points={[
                  new THREE.Vector3(0, OBJECT_HEIGHT, 0),
                  new THREE.Vector3(xImage, imageHeight, 0),
                ]}
                color="#f472b6"
                lineWidth={1.5}
                dashed
                dashScale={4}
                transparent
                opacity={0.6}
              />
              <Line
                points={[
                  new THREE.Vector3(0, 0, 0),
                  new THREE.Vector3(xImage, imageHeight, 0),
                ]}
                color="#38bdf8"
                lineWidth={1.5}
                dashed
                dashScale={4}
                transparent
                opacity={0.6}
              />
            </>
          )}
        </>
      )}
    </>
  )
}

export default function LensLab() {
  const { t } = useTranslation()
  const [focalLengthCm, setFocalLengthCm] = useState(10)
  const [objectDistanceCm, setObjectDistanceCm] = useState(30)
  const image = useMemo(
    () => solveLens(focalLengthCm, objectDistanceCm),
    [focalLengthCm, objectDistanceCm],
  )
  const hasImage = Number.isFinite(image.imageDistanceCm)
  const typeKey = !hasImage
    ? 'type_none'
    : image.isVirtual
      ? 'type_virtual'
      : 'type_real'

  return (
    <div className="lab-page page-enter">
      <div
        className="lab-scene"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, #111a10 0%, #05070a 75%)',
          zIndex: 0,
        }}
      >
        <Canvas camera={{ position: [0, 0, 9], fov: 45 }} fallback={<CanvasFallback />}>
          <LensScene
            focalLengthCm={focalLengthCm}
            objectDistanceCm={objectDistanceCm}
          />
        </Canvas>
        <div className="lab-hint">{t('lens_lab.drag_hint')}</div>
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
            {t('lens_lab.back_to_lab')}
          </Link>
          <h1>{t('lens_lab.title')}</h1>
          <p>{t('lens_lab.subtitle')}</p>
        </header>

        <div className="lab-panel">
          <div className="control-stack">
            <label htmlFor="lens-focal">
              <span>
                {t('lens_lab.focal_label')} ({t('lens_lab.focal_value', { value: focalLengthCm.toFixed(0) })})
              </span>
              <input
                id="lens-focal"
                type="range"
                min={MIN_FOCAL_CM}
                max={MAX_FOCAL_CM}
                step={1}
                value={focalLengthCm}
                onChange={(event) => setFocalLengthCm(Number(event.target.value))}
              />
            </label>

            <label htmlFor="lens-object">
              <span>
                {t('lens_lab.object_label')} ({t('lens_lab.object_value', { value: objectDistanceCm.toFixed(0) })})
              </span>
              <input
                id="lens-object"
                type="range"
                min={MIN_OBJECT_CM}
                max={MAX_OBJECT_CM}
                step={1}
                value={objectDistanceCm}
                onChange={(event) => setObjectDistanceCm(Number(event.target.value))}
              />
            </label>
          </div>

          <div style={{ height: '1px', background: 'rgba(148, 163, 184, 0.2)' }} />

          <div className="metric-grid">
            <div className="metric-card">
              <p>{t('lens_lab.image_distance_label')}</p>
              <strong>
                {hasImage
                  ? t('lens_lab.image_distance_value', {
                      value: Math.abs(image.imageDistanceCm).toFixed(1),
                    })
                  : '—'}
              </strong>
            </div>
            <div className="metric-card">
              <p>{t('lens_lab.magnification_label')}</p>
              <strong>
                {hasImage
                  ? t('lens_lab.magnification_value', {
                      value: Math.abs(image.magnification).toFixed(2),
                    })
                  : '—'}
              </strong>
            </div>
            <div className="metric-card">
              <p>{t('lens_lab.type_label')}</p>
              <strong>{t(`lens_lab.${typeKey}`)}</strong>
            </div>
          </div>

          <p className="panel-note">{t('lens_lab.note')}</p>
        </div>
      </div>
    </div>
  )
}
