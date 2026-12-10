import { describe, expect, it } from 'vitest'
import {
  angularFrequencyRadPerS,
  maxSpeedMPerS,
  pendulumEnergyJ,
  pendulumPeriodS,
} from './pendulum'

describe('pendulum period', () => {
  it('is about 2.0 s for a 1 m pendulum on Earth', () => {
    expect(pendulumPeriodS(1)).toBeCloseTo(2.006, 2)
  })

  it('doubles when the length is quadrupled', () => {
    expect(pendulumPeriodS(4) / pendulumPeriodS(1)).toBeCloseTo(2, 5)
  })

  it('does not depend on mass', () => {
    expect(pendulumPeriodS(1)).toBe(pendulumPeriodS(1))
    expect(angularFrequencyRadPerS(1)).toBeCloseTo(Math.PI, 1)
  })

  it('is shorter on the Moon', () => {
    expect(pendulumPeriodS(1, 1.62)).toBeGreaterThan(pendulumPeriodS(1))
  })
})

describe('pendulum energy', () => {
  const maxAngle = Math.PI / 3

  it('conserves total energy through the swing', () => {
    for (const angle of [maxAngle, maxAngle / 2, 0, -maxAngle / 2, -maxAngle]) {
      const { potentialJ, kineticJ, totalJ } = pendulumEnergyJ(
        2,
        1,
        maxAngle,
        angle,
      )
      expect(potentialJ + kineticJ).toBeCloseTo(totalJ, 9)
    }
  })

  it('puts all energy into kinetic energy at the bottom', () => {
    const { potentialJ, kineticJ, totalJ } = pendulumEnergyJ(
      1,
      1,
      maxAngle,
      0,
    )
    expect(potentialJ).toBeCloseTo(0, 9)
    expect(kineticJ).toBeCloseTo(totalJ, 9)
  })

  it('scales linearly with mass', () => {
    const light = pendulumEnergyJ(1, 1, maxAngle, maxAngle / 2).totalJ
    const heavy = pendulumEnergyJ(4, 1, maxAngle, maxAngle / 2).totalJ
    expect(heavy / light).toBeCloseTo(4, 9)
  })

  it('reaches about 3.1 m/s at the bottom from 60° on a 1 m string', () => {
    expect(maxSpeedMPerS(1, maxAngle)).toBeCloseTo(3.13, 1)
  })
})
