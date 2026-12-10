export type RefractionResult = {
  incidentAngleDeg: number
  refractedAngleDeg: number
  criticalAngleDeg: number | null
  isTIR: boolean
  reflectance: number
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180
const toDegrees = (radians: number) => (radians * 180) / Math.PI

/**
 * Critical angle only exists when light travels from the denser medium into
 * the rarer one. Returns null when every ray is transmitted.
 */
export const criticalAngleDeg = (n1: number, n2: number): number | null =>
  n1 <= n2 ? null : toDegrees(Math.asin(n2 / n1))

/**
 * Snell's law plus the unpolarised Fresnel reflectance. `isTIR` is true when
 * the refracted angle would be complex, i.e. total internal reflection.
 */
export const traceRefraction = (
  n1: number,
  n2: number,
  angleDeg: number,
): RefractionResult => {
  const theta1 = toRadians(angleDeg)
  const sinTheta2 = (n1 * Math.sin(theta1)) / n2
  const critical = criticalAngleDeg(n1, n2)

  if (Math.abs(sinTheta2) >= 1) {
    return {
      incidentAngleDeg: angleDeg,
      refractedAngleDeg: 0,
      criticalAngleDeg: critical,
      isTIR: true,
      reflectance: 1,
    }
  }

  const theta2 = Math.asin(sinTheta2)
  const cosTheta1 = Math.cos(theta1)
  const cosTheta2 = Math.cos(theta2)

  const rs =
    ((n1 * cosTheta1 - n2 * cosTheta2) / (n1 * cosTheta1 + n2 * cosTheta2)) ** 2
  const rp =
    ((n1 * cosTheta2 - n2 * cosTheta1) / (n1 * cosTheta2 + n2 * cosTheta1)) ** 2

  return {
    incidentAngleDeg: angleDeg,
    refractedAngleDeg: toDegrees(theta2),
    criticalAngleDeg: critical,
    isTIR: false,
    reflectance: (rs + rp) / 2,
  }
}
