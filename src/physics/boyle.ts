export const MIN_LENGTH_CM = 6
export const MAX_LENGTH_CM = 24
export const INITIAL_LENGTH_CM = 15

/** Chamber is a cylinder with a 4 cm radius. */
export const CHAMBER_RADIUS_M = 0.04
export const CHAMBER_AREA_M2 = Math.PI * CHAMBER_RADIUS_M ** 2

export const INITIAL_PRESSURE_ATM = 1

/** Boyle's law: at constant temperature P·V is a constant. */
export const PV_CONSTANT_ATM_M3 =
  INITIAL_PRESSURE_ATM * (INITIAL_LENGTH_CM / 100) * CHAMBER_AREA_M2

export const chamberVolumeM3 = (lengthCm: number) =>
  CHAMBER_AREA_M2 * (lengthCm / 100)

export const chamberVolumeMl = (lengthCm: number) =>
  chamberVolumeM3(lengthCm) * 1_000_000

export const pressureAtm = (lengthCm: number) =>
  PV_CONSTANT_ATM_M3 / chamberVolumeM3(lengthCm)

export type BoyleState = {
  lengthCm: number
  pressureAtm: number
  volumeMl: number
  volumeM3: number
}

export const solveBoyleState = (lengthCm: number): BoyleState => {
  const volumeM3 = chamberVolumeM3(lengthCm)
  return {
    lengthCm,
    pressureAtm: PV_CONSTANT_ATM_M3 / volumeM3,
    volumeMl: volumeM3 * 1_000_000,
    volumeM3,
  }
}
