import { describe, expect, it } from 'vitest'
import { solveLens } from './lens'

describe('thin convex lens', () => {
  it('forms a real inverted half-size image at u = 3f', () => {
    const image = solveLens(10, 30)
    expect(image.imageDistanceCm).toBeCloseTo(15, 6)
    expect(image.magnification).toBeCloseTo(-0.5, 6)
    expect(image.isVirtual).toBe(false)
    expect(image.isInverted).toBe(true)
  })

  it('forms a same-size image at u = 2f', () => {
    const image = solveLens(10, 20)
    expect(image.imageDistanceCm).toBeCloseTo(20, 6)
    expect(Math.abs(image.magnification)).toBeCloseTo(1, 6)
  })

  it('forms a virtual upright enlarged image inside the focal point', () => {
    const image = solveLens(10, 5)
    expect(image.imageDistanceCm).toBeCloseTo(-10, 6)
    expect(image.magnification).toBeCloseTo(2, 6)
    expect(image.isVirtual).toBe(true)
    expect(image.isInverted).toBe(false)
  })

  it('reports no finite image at the focal point', () => {
    const image = solveLens(10, 10)
    expect(image.isAtFocalPoint).toBe(true)
    expect(Number.isFinite(image.imageDistanceCm)).toBe(false)
  })

  it('moves the image farther out as the object approaches the focal point', () => {
    const far = solveLens(10, 40)
    const near = solveLens(10, 15)
    expect(near.imageDistanceCm).toBeGreaterThan(far.imageDistanceCm)
  })

  it('magnifies more as the object approaches the focal point from inside f', () => {
    const nearFocus = solveLens(10, 9)
    const nearLens = solveLens(10, 5)
    expect(nearFocus.magnification).toBeGreaterThan(nearLens.magnification)
  })
})
