import { describe, expect, it } from 'vitest'
import { solveSeriesCircuit } from './circuit'

describe('series circuit', () => {
  it('runs 1 A through two bulbs at 12 V', () => {
    const circuit = solveSeriesCircuit(12, 2)
    expect(circuit.currentA).toBeCloseTo(1, 6)
    expect(circuit.resistanceOhm).toBe(12)
  })

  it('adds resistance as bulbs are added', () => {
    const one = solveSeriesCircuit(12, 1)
    const three = solveSeriesCircuit(12, 3)
    expect(three.currentA).toBeCloseTo(one.currentA / 3, 6)
  })

  it('dims every bulb as more bulbs share the voltage', () => {
    const one = solveSeriesCircuit(12, 1)
    const three = solveSeriesCircuit(12, 3)
    expect(three.brightness).toBeLessThan(one.brightness)
  })

  it('uses the same current through the whole loop', () => {
    const circuit = solveSeriesCircuit(9, 3)
    expect(circuit.bulbPowerW).toBeCloseTo(
      circuit.currentA ** 2 * 6,
      9,
    )
    expect(circuit.totalPowerW).toBeCloseTo(9 * circuit.currentA, 9)
  })

  it('stops the current when the switch opens', () => {
    const circuit = solveSeriesCircuit(12, 2, false)
    expect(circuit.currentA).toBe(0)
    expect(circuit.brightness).toBe(0)
  })

  it('caps brightness at full glow', () => {
    expect(solveSeriesCircuit(12, 1).brightness).toBeCloseTo(1, 6)
  })

  it('maps half the reference power to half brightness', () => {
    // Two bulbs at 12 V share the voltage and each dissipates 6 W.
    expect(solveSeriesCircuit(12, 2).brightness).toBeCloseTo(0.5, 6)
  })
})
