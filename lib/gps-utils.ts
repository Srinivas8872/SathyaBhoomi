export interface Coordinate {
  lat: number
  lng: number
  accuracy: number
  timestamp: number
}

// Calculate distance between two coordinates using Haversine formula
export function calculateDistance(coord1: Coordinate, coord2: Coordinate): number {
  const R = 6371000 // Earth's radius in meters
  const dLat = ((coord2.lat - coord1.lat) * Math.PI) / 180
  const dLng = ((coord2.lng - coord1.lng) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((coord1.lat * Math.PI) / 180) *
      Math.cos((coord2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Calculate area using Shoelace formula (for polygon)
export function calculatePolygonArea(coordinates: Coordinate[]): number {
  if (coordinates.length < 3) return 0

  let area = 0
  for (let i = 0; i < coordinates.length; i++) {
    const j = (i + 1) % coordinates.length
    area += coordinates[i].lng * coordinates[j].lat
    area -= coordinates[j].lng * coordinates[i].lat
  }

  area = Math.abs(area) / 2
  return area
}

// Convert square meters to different units
export function convertArea(squareMeters: number): {
  acres: number
  hectares: number
  guntas: number
  sqMeters: number
} {
  return {
    acres: squareMeters / 4046.86,
    hectares: squareMeters / 10000,
    guntas: squareMeters / 1011.71,
    sqMeters: squareMeters,
  }
}

// Format coordinates for display
export function formatCoordinate(coord: Coordinate): string {
  return `${coord.lat.toFixed(6)}, ${coord.lng.toFixed(6)}`
}

// Calculate bearing between two points
export function calculateBearing(coord1: Coordinate, coord2: Coordinate): number {
  const dLng = ((coord2.lng - coord1.lng) * Math.PI) / 180
  const y = Math.sin(dLng) * Math.cos((coord2.lat * Math.PI) / 180)
  const x =
    Math.cos((coord1.lat * Math.PI) / 180) * Math.sin((coord2.lat * Math.PI) / 180) -
    Math.sin((coord1.lat * Math.PI) / 180) * Math.cos((coord2.lat * Math.PI) / 180) * Math.cos(dLng)
  return (Math.atan2(y, x) * 180) / Math.PI
}
