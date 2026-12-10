export type LensImage = {
  objectDistanceCm: number
  focalLengthCm: number
  /** Image distance in cm. Positive = real image behind the lens. */
  imageDistanceCm: number
  /** Negative = inverted image. */
  magnification: number
  isVirtual: boolean
  isInverted: boolean
  /** True when the object sits exactly at the focal point. */
  isAtFocalPoint: boolean
}

/**
 * Thin-lens equation with the real-is-positive convention:
 * 1/f = 1/v + 1/u, m = -v/u.
 * An object at the focal point produces no finite image.
 */
export const solveLens = (
  focalLengthCm: number,
  objectDistanceCm: number,
): LensImage => {
  const atFocalPoint =
    Math.abs(objectDistanceCm - focalLengthCm) < 1e-9

  if (atFocalPoint) {
    return {
      objectDistanceCm,
      focalLengthCm,
      imageDistanceCm: Number.POSITIVE_INFINITY,
      magnification: Number.NEGATIVE_INFINITY,
      isVirtual: false,
      isInverted: false,
      isAtFocalPoint: true,
    }
  }

  const imageDistanceCm =
    1 / (1 / focalLengthCm - 1 / objectDistanceCm)
  const magnification = -imageDistanceCm / objectDistanceCm

  return {
    objectDistanceCm,
    focalLengthCm,
    imageDistanceCm,
    magnification,
    isVirtual: imageDistanceCm < 0,
    isInverted: magnification < 0,
    isAtFocalPoint: false,
  }
}
