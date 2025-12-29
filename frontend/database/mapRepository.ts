import { getDatabase } from './db';
import { MapItem } from '../types';

export const getAllMaps = async (): Promise<MapItem[]> => {
  const db = getDatabase();
  const result = await db.getAllAsync<any>(
    'SELECT * FROM maps ORDER BY last_opened DESC, date_added DESC'
  );
  
  return result.map(row => ({
    id: row.id,
    name: row.name,
    filePath: row.file_path,
    thumbnailPath: row.thumbnail_path,
    coordinateSystem: row.coordinate_system,
    bounds: {
      north: row.bounds_north,
      south: row.bounds_south,
      east: row.bounds_east,
      west: row.bounds_west,
    },
    center: {
      lat: row.center_lat,
      lon: row.center_lon,
    },
    fileSize: row.file_size,
    dateAdded: row.date_added,
    lastOpened: row.last_opened,
  }));
};

export const getMapById = async (id: string): Promise<MapItem | null> => {
  const db = getDatabase();
  const result = await db.getFirstAsync<any>(
    'SELECT * FROM maps WHERE id = ?',
    [id]
  );
  
  if (!result) return null;
  
  return {
    id: result.id,
    name: result.name,
    filePath: result.file_path,
    thumbnailPath: result.thumbnail_path,
    coordinateSystem: result.coordinate_system,
    bounds: {
      north: result.bounds_north,
      south: result.bounds_south,
      east: result.bounds_east,
      west: result.bounds_west,
    },
    center: {
      lat: result.center_lat,
      lon: result.center_lon,
    },
    fileSize: result.file_size,
    dateAdded: result.date_added,
    lastOpened: result.last_opened,
  };
};

export const addMap = async (map: Omit<MapItem, 'id'>): Promise<string> => {
  const db = getDatabase();
  const id = `map_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  await db.runAsync(
    `INSERT INTO maps (id, name, file_path, thumbnail_path, coordinate_system, 
     bounds_north, bounds_south, bounds_east, bounds_west, center_lat, center_lon, 
     file_size, date_added, last_opened) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      map.name,
      map.filePath,
      map.thumbnailPath || null,
      map.coordinateSystem,
      map.bounds.north,
      map.bounds.south,
      map.bounds.east,
      map.bounds.west,
      map.center.lat,
      map.center.lon,
      map.fileSize,
      map.dateAdded,
      map.lastOpened || null,
    ]
  );
  
  return id;
};

export const updateMapLastOpened = async (id: string): Promise<void> => {
  const db = getDatabase();
  const now = Date.now();
  await db.runAsync(
    'UPDATE maps SET last_opened = ? WHERE id = ?',
    [now, id]
  );
};

export const deleteMap = async (id: string): Promise<void> => {
  const db = getDatabase();
  await db.runAsync('DELETE FROM maps WHERE id = ?', [id]);
};