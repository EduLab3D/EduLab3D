import { describe, expect, it } from 'vitest'
import {
  boilingPointC,
  TRIPLE_POINT_PRESSURE_ATM,
  resolveWaterPhase,
  saturationPressureAtm,
} from './water'

describe('saturation curve', () => {
  it('reaches atmospheric pressure at the normal boiling point', () => {
    expect(saturationPressureAtm(100)).toBeCloseTo(1, 1)
  })

  it('boils at 100 °C at 1 atm', () => {
    expect(boilingPointC(1)).toBeCloseTo(100, 0)
  })

  it('boils near 81.7 °C at 0.5 atm', () => {
    expect(boilingPointC(0.5)).toBeCloseTo(81.7, 0)
  })

  it('boils near 134 °C at 3 atm', () => {
    expect(boilingPointC(3)).toBeCloseTo(134, 0)
  })

  it('climbs monotonically with pressure', () => {
    const pressures = [0.5, 1, 1.5, 2, 2.5, 3]
    const points = pressures.map(boilingPointC)
    for (let i = 1; i < points.length; i += 1) {
      expect(points[i]).toBeGreaterThan(points[i - 1])
    }
  })
})

describe('resolveWaterPhase', () => {
  it('freezes below 0 °C at ordinary pressure', () => {
    expect(resolveWaterPhase(-5, 1)).toBe('ice')
  })

  it('stays liquid between freezing and boiling', () => {
    expect(resolveWaterPhase(50, 1)).toBe('liquid')
  })

  it('boils below 100 °C when the pressure is low', () => {
    expect(resolveWaterPhase(90, 0.5)).toBe('vapor')
  })

  it('boils above 100 °C when the pressure is high', () => {
    expect(resolveWaterPhase(140, 3)).toBe('vapor')
    expect(resolveWaterPhase(140, 2.4)).toBe('vapor')
  })

  it('remains liquid just under the pressure-dependent boiling point', () => {
    expect(resolveWaterPhase(130, 3)).toBe('liquid')
  })

  it('sublimates under the triple-point pressure', () => {
    expect(resolveWaterPhase(-5, TRIPLE_POINT_PRESSURE_ATM / 2)).toBe('vapor')
  })
})
