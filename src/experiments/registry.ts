import { lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'

export type ExperimentLevel = 'Beginner' | 'Intermediate' | 'Advanced'
export type ExperimentStatus = 'live' | 'planned'

export type ExperimentMeta = {
  id: string
  title: string
  summary: string
  level: ExperimentLevel
  duration: string
  focus: string
  tags: string[]
  status: ExperimentStatus
  /** Lazy page for implemented experiments; null while still planned. */
  component: LazyExoticComponent<ComponentType> | null
}

const WaterStatePage = lazy(() => import('./WaterState'))
const BoylesLaw = lazy(() => import('./BoylesLaw'))
const RefractionLab = lazy(() => import('./RefractionLab'))
const PlanetOrbitSandbox = lazy(() => import('./PlanetOrbit'))
const PendulumPlayground = lazy(() => import('./PendulumPlayground'))
const CircuitsMini = lazy(() => import('./CircuitsMini'))
const PlateTectonics = lazy(() => import('./PlateTectonics'))
const CharlesLaw = lazy(() => import('./CharlesLaw'))
const BuoyancyLab = lazy(() => import('./BuoyancyLab'))
const LensLab = lazy(() => import('./LensLab'))

/**
 * Single source of truth for the catalogue and the routes. Add the metadata
 * here once; the card and the page appear together, so a card can never link
 * to a route that does not exist.
 */
export const EXPERIMENTS: ExperimentMeta[] = [
  {
    id: 'state-changes',
    title: 'Water State Changes',
    summary:
      'Dial temperature and pressure to observe water shifting between ice, liquid, and vapor in real time.',
    level: 'Beginner',
    duration: '7 min',
    focus: 'Thermodynamics',
    tags: ['Phase change', 'Latent heat'],
    status: 'live',
    component: WaterStatePage,
  },
  {
    id: 'boyles-law',
    title: "Boyle's Law Piston",
    summary:
      'Compress or expand a virtual syringe to see the inverse relationship between pressure and volume.',
    level: 'Beginner',
    duration: '6 min',
    focus: 'Physics',
    tags: ['Gas laws', 'Pressure'],
    status: 'live',
    component: BoylesLaw,
  },
  {
    id: 'planet-orbits',
    title: 'Planet Orbit Sandbox',
    summary:
      'Drag planets to adjust orbital radius and watch how period and velocity respond in real time.',
    level: 'Intermediate',
    duration: '8 min',
    focus: 'Astronomy',
    tags: ['Kepler', 'Gravity'],
    status: 'live',
    component: PlanetOrbitSandbox,
  },
  {
    id: 'pendulum-playground',
    title: 'Pendulum Playground',
    summary:
      'Set length and mass to explore how a pendulum’s period changes, then watch energy swap between potential and kinetic.',
    level: 'Beginner',
    duration: '5 min',
    focus: 'Physics',
    tags: ['Energy', 'Motion'],
    status: 'live',
    component: PendulumPlayground,
  },
  {
    id: 'refraction-lab',
    title: 'Light Refraction Tank',
    summary:
      'Swap materials in a shallow tank to visualize how indices of refraction bend a laser beam.',
    level: 'Intermediate',
    duration: '7 min',
    focus: 'Optics',
    tags: ['Snell’s law', 'Wave'],
    status: 'live',
    component: RefractionLab,
  },
  {
    id: 'circuits-mini',
    title: 'Mini Circuit Builder',
    summary:
      'Add batteries and bulbs in series, flip the switch, and watch current and brightness respond.',
    level: 'Beginner',
    duration: '6 min',
    focus: 'Electronics',
    tags: ['Current', 'Voltage'],
    status: 'live',
    component: CircuitsMini,
  },
  {
    id: 'plate-tectonics',
    title: 'Plate Tectonics Slider',
    summary:
      'Slide continental plates toward, past, or away from each other to see ridges, mountains, and quakes form.',
    level: 'Advanced',
    duration: '9 min',
    focus: 'Earth science',
    tags: ['Geology', 'Forces'],
    status: 'live',
    component: PlateTectonics,
  },
  {
    id: 'charles-law',
    title: "Charles's Law Piston",
    summary:
      "Heat and cool a sealed gas at constant pressure and watch the piston follow Charles's law.",
    level: 'Beginner',
    duration: '5 min',
    focus: 'Chemistry',
    tags: ['Gas laws', 'Temperature'],
    status: 'live',
    component: CharlesLaw,
  },
  {
    id: 'buoyancy-lab',
    title: 'Float or Sink: Buoyancy Lab',
    summary:
      "Change the block's density and the fluid to see why objects float, sink, or hang suspended.",
    level: 'Intermediate',
    duration: '6 min',
    focus: 'Physics',
    tags: ['Density', 'Buoyancy'],
    status: 'live',
    component: BuoyancyLab,
  },
  {
    id: 'lens-lab',
    title: 'Convex Lens Image Lab',
    summary:
      'Set the focal length and object distance, then read the image position, size, and type.',
    level: 'Intermediate',
    duration: '7 min',
    focus: 'Optics',
    tags: ['Lenses', 'Imaging'],
    status: 'live',
    component: LensLab,
  },
]

export const isPlayable = (
  experiment: ExperimentMeta,
): experiment is ExperimentMeta & {
  status: 'live'
  component: LazyExoticComponent<ComponentType>
} => experiment.status === 'live' && experiment.component !== null

export const PLAYABLE_EXPERIMENTS = EXPERIMENTS.filter(isPlayable)

export const experimentPath = (id: string) => `/experiments/${id}`
