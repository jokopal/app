/**
 * Utility functions for formatting coordinates
 */

export const formatCoordinate = (value: number, decimals: number = 6): string => {
  return value.toFixed(decimals);
};

export const formatLatitude = (lat: number): string => {
  const direction = lat >= 0 ? 'N' : 'S';
  return `${formatCoordinate(Math.abs(lat))}° ${direction}`;
};

export const formatLongitude = (lon: number): string => {
  const direction = lon >= 0 ? 'E' : 'W';
  return `${formatCoordinate(Math.abs(lon))}° ${direction}`;
};

export const formatCoordinatePair = (lat: number, lon: number): string => {
  return `${formatCoordinate(lat)}, ${formatCoordinate(lon)}`;
};

export const formatAltitude = (altitude: number | null): string => {
  if (altitude === null) return 'N/A';
  return `${Math.round(altitude)}m`;
};

export const formatAccuracy = (accuracy: number): string => {
  return `±${Math.round(accuracy)}m`;
};

/**
 * TODO: Implement PROJ coordinate transformation
 * For MVP, this is a pass-through function (WGS84 only)
 */
export const transformCoordinate = (
  lat: number,
  lon: number,
  fromCrs: string,
  toCrs: string
): { lat: number; lon: number } => {
  // STUB: Real implementation would use PROJ library
  console.log(`TODO: Transform from ${fromCrs} to ${toCrs}`);
  return { lat, lon };
};