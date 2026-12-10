import { describe, expect, it } from 'vitest'
import {
  chamberVolumeMl,
  MAX_LENGTH_CM,
  MIN_LENGTH_CM,
  pressureAtm,
  PV_CONSTANT_ATM_M3,
  solveBoyleState,
} from './boyle'

describe('Boyle piston', () => {
  it('starts at 1 atm and about 754 mL', () => {
    const state = solveBoyleState(15)
    expect(state.pressureAtm).toBeCloseTo(1, 5)
    expect(state.volumeMl).toBeCloseTo(754, 0)
  })

  it('doubles pressure when the length is halved', () => {
    expect(pressureAtm(12) / pressureAtm(24)).toBeCloseTo(2, 5)
  })

  it('keeps P·V constant across the whole slider range', () => {
    for (let length = MIN_LENGTH_CM; length <= MAX_LENGTH_CM; length += 0.5) {
      const state = solveBoyleState(length)
      expect(state.pressureAtm * state.volumeM3).toBeCloseTo(
        PV_CONSTANT_ATM_M3,
        12,
      )
    }
  })

  it('maps volume linearly to the piston length', () => {
    expect(chamberVolumeMl(24) / chamberVolumeMl(12)).toBeCloseTo(2, 5)
  })
})
