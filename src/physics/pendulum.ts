export const GRAVITY_MPER_S2 = 9.81

/**
 * Period of a simple pendulum, in seconds.
 * Valid for small amplitudes (the small-angle approximation, ≲15°). The lab
 * releases the bob at 60°, so the on-screen period is the small-angle value and
 * the copy states that it is an approximation.
 */
export const pendulumPeriodS = (
  lengthM: number,
  gravity = GRAVITY_MPER_S2,
): number => 2 * Math.PI * Math.sqrt(Math.max(lengthM, 1e-6) / gravity)

export const angularFrequencyRadPerS = (
  lengthM: number,
  gravity = GRAVITY_MPER_S2,
): number => Math.sqrt(gravity / Math.max(lengthM, 1e-6))

export type PendulumEnergy = {
  potentialJ: number
  kineticJ: number
  totalJ: number
}

/**
 * Energy of the bob at a given angle. The total is fixed by the release angle;
 * potential falls and kinetic rises as the bob swings through the bottom.
 */
export const pendulumEnergyJ = (
  massKg: number,
  lengthM: number,
  maxAngleRad: number,
  angleRad: number,
  gravity = GRAVITY_MPER_S2,
): PendulumEnergy => {
  const totalJ = massKg * gravity * lengthM * (1 - Math.cos(maxAngleRad))
  const potentialJ = massKg * gravity * lengthM * (1 - Math.cos(angleRad))
  return {
    potentialJ,
    kineticJ: Math.max(0, totalJ - potentialJ),
    totalJ,
  }
}

/** Speed at the bottom of the swing, in m/s. */
export const maxSpeedMPerS = (
  lengthM: number,
  maxAngleRad: number,
  gravity = GRAVITY_MPER_S2,
): number => Math.sqrt(2 * gravity * lengthM * (1 - Math.cos(maxAngleRad)))
