import { getStorageData, setStorageData, STORAGE } from './db';
import { MapItem } from '../types';

export const getAllMaps = async (): Promise<MapItem[]> => {
  const maps = await getStorageData(STORAGE.MAPS);
  // Sort by last opened, then date added
  return maps.sort((a: MapItem, b: MapItem) => {
    if (a.lastOpened && b.lastOpened) {
      return b.lastOpened - a.lastOpened;
    }
    if (a.lastOpened) return -1;
    if (b.lastOpened) return 1;
    return b.dateAdded - a.dateAdded;
  });
};

export const getMapById = async (id: string): Promise<MapItem | null> => {
  const maps = await getStorageData(STORAGE.MAPS);
  const map = maps.find((m: MapItem) => m.id === id);
  return map || null;
};

export const addMap = async (map: Omit<MapItem, 'id'>): Promise<string> => {
  const maps = await getStorageData(STORAGE.MAPS);
  const id = `map_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  const newMap: MapItem = {
    id,
    ...map,
  };
  
  maps.push(newMap);
  await setStorageData(STORAGE.MAPS, maps);
  
  return id;
};

export const updateMapLastOpened = async (id: string): Promise<void> => {
  const maps = await getStorageData(STORAGE.MAPS);
  const mapIndex = maps.findIndex((m: MapItem) => m.id === id);
  
  if (mapIndex !== -1) {
    maps[mapIndex].lastOpened = Date.now();
    await setStorageData(STORAGE.MAPS, maps);
  }
};

export const deleteMap = async (id: string): Promise<void> => {
  const maps = await getStorageData(STORAGE.MAPS);
  const filteredMaps = maps.filter((m: MapItem) => m.id !== id);
  await setStorageData(STORAGE.MAPS, filteredMaps);
};