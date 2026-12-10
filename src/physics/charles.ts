/** Absolute zero in degrees Celsius. */
export const ABSOLUTE_ZERO_C = -273.15

/** Reference state for the demo: 0 °C and 300 mL at constant pressure. */
export const REFERENCE_TEMPERATURE_C = 0
export const REFERENCE_VOLUME_ML = 300

export const kelvinFromCelsius = (temperatureC: number): number =>
  temperatureC - ABSOLUTE_ZERO_C

export const celsiusFromKelvin = (temperatureK: number): number =>
  temperatureK + ABSOLUTE_ZERO_C

/**
 * Charles's law at constant pressure: V / T is constant.
 * Returns 0 at absolute zero; the lab slider stops 50 °C above it.
 */
export const charlesVolumeMl = (
  temperatureC: number,
  referenceVolumeMl = REFERENCE_VOLUME_ML,
): number =>
  (referenceVolumeMl * kelvinFromCelsius(temperatureC)) /
  kelvinFromCelsius(REFERENCE_TEMPERATURE_C)

/** V / T in mL/K, the quantity the experiment keeps constant. */
export const charlesConstantMlPerK = (
  referenceVolumeMl = REFERENCE_VOLUME_ML,
): number =>
  referenceVolumeMl / kelvinFromCelsius(REFERENCE_TEMPERATURE_C)

export type CharlesState = {
  temperatureC: number
  temperatureK: number
  volumeMl: number
  constantMlPerK: number
}

export const solveCharles = (temperatureC: number): CharlesState => ({
  temperatureC,
  temperatureK: kelvinFromCelsius(temperatureC),
  volumeMl: charlesVolumeMl(temperatureC),
  constantMlPerK: charlesConstantMlPerK(),
})
