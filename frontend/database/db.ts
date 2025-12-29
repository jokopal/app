import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// For web MVP, use AsyncStorage. For native, this will be upgraded to SQLite
const STORAGE_KEYS = {
  MAPS: '@tomap:maps',
  WAYPOINTS: '@tomap:waypoints',
};

export const initDatabase = async () => {
  try {
    console.log(`Initializing database for ${Platform.OS}...`);
    
    // For web, just ensure AsyncStorage is working
    // For native apps, SQLite would be initialized here
    const maps = await AsyncStorage.getItem(STORAGE_KEYS.MAPS);
    if (!maps) {
      await AsyncStorage.setItem(STORAGE_KEYS.MAPS, JSON.stringify([]));
    }
    
    const waypoints = await AsyncStorage.getItem(STORAGE_KEYS.WAYPOINTS);
    if (!waypoints) {
      await AsyncStorage.setItem(STORAGE_KEYS.WAYPOINTS, JSON.stringify([]));
    }
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

// Helper functions for AsyncStorage-based database
export const getStorageData = async (key: string) => {
  try {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Error getting ${key}:`, error);
    return [];
  }
};

export const setStorageData = async (key: string, data: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error setting ${key}:`, error);
    throw error;
  }
};

export const STORAGE = STORAGE_KEYS;