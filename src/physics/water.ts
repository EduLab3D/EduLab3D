export type WaterPhaseId = 'ice' | 'liquid' | 'vapor'

/** Pressure at the triple point of water, in atm. */
export const TRIPLE_POINT_PRESSURE_ATM = 0.00611

const MMHG_PER_ATM = 760

/**
 * Antoine equation for water: log10(P_mmHg) = A - B / (C + T)
 * with T in °C. Two coefficient sets cover 1-100 °C and 99-374 °C; joining
 * them keeps the curve monotonic across the 1 atm boiling point.
 */
const antoinePressureMmHg = (temperatureC: number) => {
  const [a, b, c] =
    temperatureC <= 99.9
      ? [8.07131, 1730.63, 233.426]
      : [8.14019, 1810.94, 244.485]
  return 10 ** (a - b / (c + temperatureC))
}

/** Saturation (vapour) pressure of liquid water at a given temperature. */
export const saturationPressureAtm = (temperatureC: number) =>
  antoinePressureMmHg(temperatureC) / MMHG_PER_ATM

const BOILING_SEARCH_MIN_C = 1
const BOILING_SEARCH_MAX_C = 200

/**
 * Temperature at which the saturation pressure equals the ambient pressure.
 * Solved by bisection because the Antoine curve has no simple closed inverse.
 * Clamped to [1, 200] °C; outside that range the lab's pressure slider never goes.
 */
export const boilingPointC = (pressureAtm: number): number => {
  let low = BOILING_SEARCH_MIN_C
  let high = BOILING_SEARCH_MAX_C
  for (let i = 0; i < 60; i += 1) {
    const mid = (low + high) / 2
    if (saturationPressureAtm(mid) < pressureAtm) {
      low = mid
    } else {
      high = mid
    }
  }
  return (low + high) / 2
}

/**
 * Phase of water in a chamber held at a fixed temperature and pressure.
 * Below 0 °C the solid lattice holds unless the pressure is under the triple
 * point, where ice sublimates. Above 0 °C, liquid turns to vapour once the
 * temperature reaches the pressure-dependent boiling point.
 */
export const resolveWaterPhase = (
  temperatureC: number,
  pressureAtm: number,
): WaterPhaseId => {
  if (temperatureC <= 0) {
    return pressureAtm < TRIPLE_POINT_PRESSURE_ATM ? 'vapor' : 'ice'
  }
  return temperatureC >= boilingPointC(pressureAtm) ? 'vapor' : 'liquid'
}
