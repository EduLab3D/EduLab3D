export const GRAVITY_MPER_S2 = 9.81

/** Volume of the demo block, cm³. */
export const OBJECT_VOLUME_CM3 = 100

export type FluidId = 'water' | 'seawater' | 'oil' | 'alcohol'

/** Densities in g/cm³. */
export const FLUID_DENSITIES: Record<FluidId, number> = {
  water: 1.0,
  seawater: 1.03,
  oil: 0.92,
  alcohol: 0.79,
}

export const FLUID_IDS: FluidId[] = ['water', 'seawater', 'oil', 'alcohol']

export type FloatState = 'float' | 'sink' | 'neutral'

const massKg = (densityGcm3: number, volumeCm3: number) =>
  (densityGcm3 * volumeCm3) / 1000

/** Weight of the block in newtons. */
export const weightN = (
  densityGcm3: number,
  volumeCm3 = OBJECT_VOLUME_CM3,
): number => massKg(densityGcm3, volumeCm3) * GRAVITY_MPER_S2

/** Buoyant force with the whole block submerged. */
export const maxBuoyantForceN = (
  fluidDensityGcm3: number,
  volumeCm3 = OBJECT_VOLUME_CM3,
): number => massKg(fluidDensityGcm3, volumeCm3) * GRAVITY_MPER_S2

/** Fraction of the block below the surface at equilibrium, 0–1. */
export const submergedFraction = (
  objectDensityGcm3: number,
  fluidDensityGcm3: number,
): number => {
  if (fluidDensityGcm3 <= 0) return 0
  return Math.min(1, Math.max(0, objectDensityGcm3 / fluidDensityGcm3))
}

export type BuoyancyState = {
  objectDensityGcm3: number
  fluidDensityGcm3: number
  volumeCm3: number
  weightN: number
  buoyantForceN: number
  apparentWeightN: number
  submergedFraction: number
  state: FloatState
}

export const solveBuoyancy = (
  objectDensityGcm3: number,
  fluidDensityGcm3: number,
  volumeCm3 = OBJECT_VOLUME_CM3,
): BuoyancyState => {
  const fraction = submergedFraction(objectDensityGcm3, fluidDensityGcm3)
  const weight = weightN(objectDensityGcm3, volumeCm3)
  const buoyant = maxBuoyantForceN(fluidDensityGcm3, volumeCm3) * fraction
  const apparent = Math.max(0, weight - buoyant)
  const state: FloatState =
    Math.abs(objectDensityGcm3 - fluidDensityGcm3) < 1e-9
      ? 'neutral'
      : objectDensityGcm3 < fluidDensityGcm3
        ? 'float'
        : 'sink'

  return {
    objectDensityGcm3,
    fluidDensityGcm3,
    volumeCm3,
    weightN: weight,
    buoyantForceN: buoyant,
    apparentWeightN: apparent,
    submergedFraction: fraction,
    state,
  }
}
