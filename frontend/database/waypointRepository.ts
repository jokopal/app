import { getDatabase } from './db';
import { Waypoint } from '../types';

export const getWaypointsByMapId = async (mapId: string): Promise<Waypoint[]> => {
  const db = getDatabase();
  const result = await db.getAllAsync<any>(
    'SELECT * FROM waypoints WHERE map_id = ? ORDER BY timestamp DESC',
    [mapId]
  );
  
  return result.map(row => ({
    id: row.id,
    mapId: row.map_id,
    name: row.name,
    description: row.description,
    latitude: row.latitude,
    longitude: row.longitude,
    altitude: row.altitude,
    iconType: row.icon_type,
    timestamp: row.timestamp,
  }));
};

export const addWaypoint = async (waypoint: Omit<Waypoint, 'id'>): Promise<string> => {
  const db = getDatabase();
  const id = `wp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  await db.runAsync(
    `INSERT INTO waypoints (id, map_id, name, description, latitude, longitude, 
     altitude, icon_type, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      waypoint.mapId,
      waypoint.name,
      waypoint.description || null,
      waypoint.latitude,
      waypoint.longitude,
      waypoint.altitude || null,
      waypoint.iconType,
      waypoint.timestamp,
    ]
  );
  
  return id;
};

export const deleteWaypoint = async (id: string): Promise<void> => {
  const db = getDatabase();
  await db.runAsync('DELETE FROM waypoints WHERE id = ?', [id]);
};