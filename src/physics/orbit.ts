/** Standard gravitational parameter of the Sun, m³/s². */
export const GRAVITATIONAL_PARAMETER_SUN = 1.32712440018e20

/** Astronomical unit, metres. */
export const ASTRONOMICAL_UNIT_M = 1.495978707e11

/** Julian year, seconds. */
export const SECONDS_PER_YEAR = 3.15576e7

/** Circular orbital speed at a given radius, m/s. */
export const orbitalSpeedMPerS = (radiusAu: number): number =>
  Math.sqrt(
    GRAVITATIONAL_PARAMETER_SUN / (Math.max(radiusAu, 1e-6) * ASTRONOMICAL_UNIT_M),
  )

export const orbitalSpeedKms = (radiusAu: number): number =>
  orbitalSpeedMPerS(radiusAu) / 1000

/** Orbital period in seconds (circular orbit, Kepler's third law). */
export const orbitalPeriodS = (radiusAu: number): number =>
  2 *
  Math.PI *
  Math.sqrt(
    (Math.max(radiusAu, 1e-6) * ASTRONOMICAL_UNIT_M) ** 3 /
      GRAVITATIONAL_PARAMETER_SUN,
  )

export const orbitalPeriodYears = (radiusAu: number): number =>
  orbitalPeriodS(radiusAu) / SECONDS_PER_YEAR

export type OrbitState = {
  radiusAu: number
  periodYears: number
  speedKms: number
}

export const solveOrbit = (radiusAu: number): OrbitState => ({
  radiusAu,
  periodYears: orbitalPeriodYears(radiusAu),
  speedKms: orbitalSpeedKms(radiusAu),
})
