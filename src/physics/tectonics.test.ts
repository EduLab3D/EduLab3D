import { describe, expect, it } from 'vitest'
import {
  plateDisplacementKm,
  plateMotionKm,
  seafloorAgeMyr,
  spreadingHalfRateCmPerYear,
} from './tectonics'

describe('plate motion', () => {
  it('moves 500 km at 5 cm/yr for 10 Myr', () => {
    expect(plateDisplacementKm(5, 10)).toBeCloseTo(500, 6)
  })

  it('moves 10 km at 1 cm/yr for 1 Myr', () => {
    expect(plateDisplacementKm(1, 1)).toBeCloseTo(10, 6)
  })

  it('halves the motion for each plate at a spreading ridge', () => {
    expect(spreadingHalfRateCmPerYear(6)).toBe(3)
    expect(plateMotionKm('divergent', 6, 10)).toBeCloseTo(300, 6)
  })

  it('moves the full displacement at convergent and transform boundaries', () => {
    expect(plateMotionKm('convergent', 5, 2)).toBe(100)
    expect(plateMotionKm('transform', 5, 2)).toBe(100)
  })

  it('ages seafloor at 1 Myr per 10 km at 1 cm/yr', () => {
    expect(seafloorAgeMyr(100, 1)).toBeCloseTo(10, 6)
    expect(seafloorAgeMyr(0, 0)).toBe(0)
  })

  it('reports no age when the rate is zero', () => {
    expect(seafloorAgeMyr(100, 0)).toBe(0)
  })
})
