import { create } from 'zustand';
import { MapItem } from '../types';
import { getAllMaps, getMapById, addMap, deleteMap, updateMapLastOpened } from '../database/mapRepository';

interface MapStore {
  maps: MapItem[];
  currentMap: MapItem | null;
  loading: boolean;
  error: string | null;
  
  fetchMaps: () => Promise<void>;
  fetchMapById: (id: string) => Promise<void>;
  createMap: (map: Omit<MapItem, 'id'>) => Promise<string>;
  removeMap: (id: string) => Promise<void>;
  updateLastOpened: (id: string) => Promise<void>;
}

export const useMapStore = create<MapStore>((set) => ({
  maps: [],
  currentMap: null,
  loading: false,
  error: null,

  fetchMaps: async () => {
    set({ loading: true, error: null });
    try {
      const maps = await getAllMaps();
      set({ maps, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  fetchMapById: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const map = await getMapById(id);
      set({ currentMap: map, loading: false });
      if (map) {
        await updateMapLastOpened(id);
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  createMap: async (map: Omit<MapItem, 'id'>) => {
    set({ loading: true, error: null });
    try {
      const id = await addMap(map);
      await getAllMaps().then(maps => set({ maps, loading: false }));
      return id;
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
      throw error;
    }
  },

  removeMap: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await deleteMap(id);
      await getAllMaps().then(maps => set({ maps, loading: false }));
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  updateLastOpened: async (id: string) => {
    try {
      await updateMapLastOpened(id);
    } catch (error) {
      console.error('Error updating last opened:', error);
    }
  },
}));