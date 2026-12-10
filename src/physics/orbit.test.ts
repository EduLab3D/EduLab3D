import { describe, expect, it } from 'vitest'
import { orbitalPeriodYears, orbitalSpeedKms, solveOrbit } from './orbit'

describe('circular orbits around the Sun', () => {
  it('gives Earth 1 year and 29.8 km/s at 1 AU', () => {
    expect(orbitalPeriodYears(1)).toBeCloseTo(1, 2)
    expect(orbitalSpeedKms(1)).toBeCloseTo(29.78, 1)
  })

  it('puts Mars at about 1.88 years', () => {
    expect(orbitalPeriodYears(1.524)).toBeCloseTo(1.88, 1)
  })

  it('follows Kepler’s third law', () => {
    const inner = orbitalPeriodYears(1)
    const outer = orbitalPeriodYears(4)
    expect(outer / inner).toBeCloseTo(8, 3)
  })

  it('slows down with distance', () => {
    expect(orbitalSpeedKms(4)).toBeLessThan(orbitalSpeedKms(1))
    expect(orbitalSpeedKms(1) / orbitalSpeedKms(4)).toBeCloseTo(2, 3)
  })

  it('returns a coherent state object', () => {
    const state = solveOrbit(1.524)
    expect(state.radiusAu).toBe(1.524)
    expect(state.periodYears).toBeGreaterThan(1)
    expect(state.speedKms).toBeGreaterThan(20)
  })
})
