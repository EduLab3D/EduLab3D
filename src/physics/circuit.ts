/** Resistance of one identical bulb in the series demo, ohms. */
export const BULB_RESISTANCE_OHM = 6

export const MIN_BULBS = 1
export const MAX_BULBS = 3

/** Brightness reference: one bulb at 12 V (24 W) renders at full glow. */
export const REFERENCE_BULB_POWER_W =
  (12 / BULB_RESISTANCE_OHM) ** 2 * BULB_RESISTANCE_OHM

export type SeriesCircuit = {
  voltageV: number
  bulbCount: number
  switchClosed: boolean
  resistanceOhm: number
  currentA: number
  bulbPowerW: number
  totalPowerW: number
  /** 0–1, used for the emissive intensity of each bulb. */
  brightness: number
}

/**
 * Series circuit with identical bulbs: the same current flows through every
 * element, resistance adds, and each bulb dissipates I²R.
 *
 * Brightness uses a square-root mapping so the visual difference between
 * 1.5 W and 6 W is still readable after tone mapping; the underlying power is
 * linear and is what the panel reports.
 */
export const solveSeriesCircuit = (
  voltageV: number,
  bulbCount: number,
  switchClosed = true,
): SeriesCircuit => {
  const resistanceOhm = Math.max(bulbCount, 1) * BULB_RESISTANCE_OHM
  const currentA = switchClosed ? Math.max(voltageV, 0) / resistanceOhm : 0
  const bulbPowerW = currentA ** 2 * BULB_RESISTANCE_OHM
  return {
    voltageV,
    bulbCount,
    switchClosed,
    resistanceOhm,
    currentA,
    bulbPowerW,
    totalPowerW: currentA ** 2 * resistanceOhm,
    brightness: Math.min(1, Math.sqrt(bulbPowerW / REFERENCE_BULB_POWER_W)),
  }
}
