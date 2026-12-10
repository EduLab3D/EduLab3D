import { describe, expect, it } from 'vitest'
import {
  ABSOLUTE_ZERO_C,
  charlesConstantMlPerK,
  charlesVolumeMl,
  kelvinFromCelsius,
  solveCharles,
} from './charles'

describe("Charles's law", () => {
  it('shows 300 mL at 0 °C', () => {
    expect(charlesVolumeMl(0)).toBeCloseTo(300, 9)
  })

  it('expands by the ratio of absolute temperatures', () => {
    expect(charlesVolumeMl(100) / charlesVolumeMl(0)).toBeCloseTo(
      kelvinFromCelsius(100) / kelvinFromCelsius(0),
      9,
    )
  })

  it('gives about 410 mL at 100 °C', () => {
    expect(charlesVolumeMl(100)).toBeCloseTo(409.83, 1)
  })

  it('keeps V/T constant across the slider range', () => {
    const constant = charlesConstantMlPerK()
    for (const temperatureC of [-50, -20, 0, 25, 80, 150]) {
      expect(charlesVolumeMl(temperatureC) / kelvinFromCelsius(temperatureC)).toBeCloseTo(
        constant,
        12,
      )
    }
  })

  it('reaches zero volume at absolute zero', () => {
    expect(charlesVolumeMl(ABSOLUTE_ZERO_C)).toBeCloseTo(0, 9)
  })

  it('returns a coherent state', () => {
    const state = solveCharles(27)
    expect(state.temperatureK).toBeCloseTo(300.15, 6)
    expect(state.volumeMl).toBeGreaterThan(300)
  })
})
