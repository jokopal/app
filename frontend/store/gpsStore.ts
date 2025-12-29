import { create } from 'zustand';
import { GpsPosition } from '../types';
import * as Location from 'expo-location';

interface GpsStore {
  position: GpsPosition | null;
  isTracking: boolean;
  hasPermission: boolean | null;
  error: string | null;
  subscription: Location.LocationSubscription | null;
  
  requestPermission: () => Promise<boolean>;
  startTracking: () => Promise<void>;
  stopTracking: () => void;
  getCurrentPosition: () => Promise<void>;
}

export const useGpsStore = create<GpsStore>((set, get) => ({
  position: null,
  isTracking: false,
  hasPermission: null,
  error: null,
  subscription: null,

  requestPermission: async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      const hasPermission = status === 'granted';
      set({ hasPermission, error: hasPermission ? null : 'Location permission denied' });
      return hasPermission;
    } catch (error) {
      set({ error: (error as Error).message, hasPermission: false });
      return false;
    }
  },

  startTracking: async () => {
    const { hasPermission } = get();
    if (hasPermission === false) {
      const granted = await get().requestPermission();
      if (!granted) return;
    }

    try {
      // Get initial position
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      
      set({
        position: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          altitude: location.coords.altitude,
          accuracy: location.coords.accuracy || 0,
          heading: location.coords.heading,
          speed: location.coords.speed,
          timestamp: location.timestamp,
        },
      });

      // Start watching position
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 1000,
          distanceInterval: 5,
        },
        (newLocation) => {
          set({
            position: {
              latitude: newLocation.coords.latitude,
              longitude: newLocation.coords.longitude,
              altitude: newLocation.coords.altitude,
              accuracy: newLocation.coords.accuracy || 0,
              heading: newLocation.coords.heading,
              speed: newLocation.coords.speed,
              timestamp: newLocation.timestamp,
            },
          });
        }
      );

      set({ subscription, isTracking: true, error: null });
    } catch (error) {
      set({ error: (error as Error).message, isTracking: false });
    }
  },

  stopTracking: () => {
    const { subscription } = get();
    if (subscription) {
      subscription.remove();
      set({ subscription: null, isTracking: false });
    }
  },

  getCurrentPosition: async () => {
    const { hasPermission } = get();
    if (hasPermission === false) {
      const granted = await get().requestPermission();
      if (!granted) return;
    }

    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      set({
        position: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          altitude: location.coords.altitude,
          accuracy: location.coords.accuracy || 0,
          heading: location.coords.heading,
          speed: location.coords.speed,
          timestamp: location.timestamp,
        },
        error: null,
      });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },
}));