import { describe, expect, it } from 'vitest'
import { criticalAngleDeg, traceRefraction } from './refraction'

describe('critical angle', () => {
  it('is 41.8° for glass into air', () => {
    expect(criticalAngleDeg(1.5, 1)).toBeCloseTo(41.81, 2)
  })

  it('does not exist when entering a denser medium', () => {
    expect(criticalAngleDeg(1, 1.33)).toBeNull()
  })
})

describe('traceRefraction', () => {
  it('bends towards the normal going into water', () => {
    const result = traceRefraction(1, 1.33, 45)
    expect(result.isTIR).toBe(false)
    expect(result.refractedAngleDeg).toBeCloseTo(32.12, 1)
  })

  it('totally reflects past the critical angle', () => {
    const result = traceRefraction(1.5, 1, 45)
    expect(result.isTIR).toBe(true)
    expect(result.reflectance).toBe(1)
  })

  it('keeps the 4% air-to-glass reflection at normal incidence', () => {
    const result = traceRefraction(1, 1.5, 0)
    expect(result.refractedAngleDeg).toBeCloseTo(0, 5)
    expect(result.reflectance).toBeCloseTo(0.04, 3)
  })

  it('does not change direction when indices match', () => {
    const result = traceRefraction(1.33, 1.33, 30)
    expect(result.refractedAngleDeg).toBeCloseTo(30, 5)
    expect(result.reflectance).toBeCloseTo(0, 5)
  })
})
