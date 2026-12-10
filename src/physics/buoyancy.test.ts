import { describe, expect, it } from 'vitest'
import {
  FLUID_DENSITIES,
  maxBuoyantForceN,
  solveBuoyancy,
  submergedFraction,
  weightN,
} from './buoyancy'

describe('weight and buoyant force', () => {
  it('weighs 100 cm³ of water at about 0.98 N', () => {
    expect(weightN(1)).toBeCloseTo(0.981, 3)
  })

  it('displaces 100 cm³ of water with 0.98 N of buoyancy', () => {
    expect(maxBuoyantForceN(FLUID_DENSITIES.water)).toBeCloseTo(0.981, 3)
  })
})

describe('floating, sinking, suspension', () => {
  it('floats a 0.6 g/cm³ block with 60% submerged', () => {
    expect(submergedFraction(0.6, 1)).toBeCloseTo(0.6, 6)
    const state = solveBuoyancy(0.6, 1)
    expect(state.state).toBe('float')
    expect(state.buoyantForceN).toBeCloseTo(state.weightN, 9)
    expect(state.apparentWeightN).toBeCloseTo(0, 9)
  })

  it('sinks when denser than the fluid and keeps full buoyancy', () => {
    const state = solveBuoyancy(2, 1)
    expect(state.state).toBe('sink')
    expect(state.submergedFraction).toBe(1)
    expect(state.apparentWeightN).toBeCloseTo(
      state.weightN - state.buoyantForceN,
      9,
    )
  })

  it('hangs suspended at equal density', () => {
    const state = solveBuoyancy(1, 1)
    expect(state.state).toBe('neutral')
    expect(state.apparentWeightN).toBeCloseTo(0, 9)
  })

  it('floats higher in denser seawater', () => {
    const water = solveBuoyancy(0.9, FLUID_DENSITIES.water)
    const sea = solveBuoyancy(0.9, FLUID_DENSITIES.seawater)
    expect(sea.submergedFraction).toBeLessThan(water.submergedFraction)
  })

  it('sinks in alcohol but floats in water at 0.9 g/cm³', () => {
    expect(solveBuoyancy(0.9, FLUID_DENSITIES.alcohol).state).toBe('sink')
    expect(solveBuoyancy(0.9, FLUID_DENSITIES.water).state).toBe('float')
  })
})
