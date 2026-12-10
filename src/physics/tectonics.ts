export type BoundaryType = 'divergent' | 'convergent' | 'transform'

/** 1 cm/yr of relative motion equals 10 km per million years. */
export const KM_PER_CM_PER_YEAR_PER_MYR = 10

/** Distance a plate edge travels over a span of geological time. */
export const plateDisplacementKm = (
  rateCmPerYear: number,
  elapsedMyr: number,
): number => rateCmPerYear * KM_PER_CM_PER_YEAR_PER_MYR * elapsedMyr

/** Age of new seafloor at a given distance from a spreading ridge. */
export const seafloorAgeMyr = (
  distanceKm: number,
  rateCmPerYear: number,
): number =>
  rateCmPerYear > 0 ? distanceKm / (rateCmPerYear * KM_PER_CM_PER_YEAR_PER_MYR) : 0

/** Each plate moves at half the spreading rate. */
export const spreadingHalfRateCmPerYear = (rateCmPerYear: number): number =>
  rateCmPerYear / 2

/** How far each individual plate moves for the selected boundary type. */
export const plateMotionKm = (
  boundary: BoundaryType,
  rateCmPerYear: number,
  elapsedMyr: number,
): number => {
  const total = plateDisplacementKm(rateCmPerYear, elapsedMyr)
  return boundary === 'divergent' ? total / 2 : total
}
