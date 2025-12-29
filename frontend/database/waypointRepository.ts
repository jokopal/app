import { getStorageData, setStorageData, STORAGE } from './db';
import { Waypoint } from '../types';

export const getWaypointsByMapId = async (mapId: string): Promise<Waypoint[]> => {
  const waypoints = await getStorageData(STORAGE.WAYPOINTS);
  return waypoints
    .filter((wp: Waypoint) => wp.mapId === mapId)
    .sort((a: Waypoint, b: Waypoint) => b.timestamp - a.timestamp);
};

export const addWaypoint = async (waypoint: Omit<Waypoint, 'id'>): Promise<string> => {
  const waypoints = await getStorageData(STORAGE.WAYPOINTS);
  const id = `wp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  const newWaypoint: Waypoint = {
    id,
    ...waypoint,
  };
  
  waypoints.push(newWaypoint);
  await setStorageData(STORAGE.WAYPOINTS, waypoints);
  
  return id;
};

export const deleteWaypoint = async (id: string): Promise<void> => {
  const waypoints = await getStorageData(STORAGE.WAYPOINTS);
  const filteredWaypoints = waypoints.filter((wp: Waypoint) => wp.id !== id);
  await setStorageData(STORAGE.WAYPOINTS, filteredWaypoints);
};