export interface MapItem {
  id: string;
  name: string;
  filePath: string;
  thumbnailPath: string | null;
  coordinateSystem: string;
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  center: {
    lat: number;
    lon: number;
  };
  fileSize: number;
  dateAdded: number;
  lastOpened: number | null;
}

export interface Waypoint {
  id: string;
  mapId: string;
  name: string;
  description: string | null;
  latitude: number;
  longitude: number;
  altitude: number | null;
  iconType: string;
  timestamp: number;
}

export interface GpsPosition {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number;
  heading: number | null;
  speed: number | null;
  timestamp: number;
}