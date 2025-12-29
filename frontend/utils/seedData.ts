/**
 * Sample map data seeder
 * Seeds the database with 3 sample maps for testing
 */

import { MapItem } from '../types';

interface CreateMapFn {
  (map: Omit<MapItem, 'id'>): Promise<string>;
}

// Sample map metadata (using placeholder coordinates for Indonesian cities)
const sampleMaps = [
  {
    name: 'Peta Yogyakarta',
    coordinateSystem: 'EPSG:4326',
    bounds: {
      north: -7.75,
      south: -7.85,
      east: 110.42,
      west: 110.32,
    },
    center: {
      lat: -7.797068,
      lon: 110.370529,
    },
  },
  {
    name: 'Peta Jakarta Pusat',
    coordinateSystem: 'EPSG:4326',
    bounds: {
      north: -6.15,
      south: -6.25,
      east: 106.88,
      west: 106.78,
    },
    center: {
      lat: -6.200000,
      lon: 106.816666,
    },
  },
  {
    name: 'Peta Bandung',
    coordinateSystem: 'EPSG:4326',
    bounds: {
      north: -6.85,
      south: -6.95,
      east: 107.65,
      west: 107.55,
    },
    center: {
      lat: -6.914744,
      lon: 107.609810,
    },
  },
];

export const seedSampleMaps = async (createMap: CreateMapFn) => {
  console.log('Seeding sample maps...');
  
  for (const mapData of sampleMaps) {
    try {
      // For MVP, we'll use placeholder data (no actual image files)
      // In production, you'd bundle actual map images in assets/
      const map = {
        ...mapData,
        filePath: 'placeholder', // Will be replaced with actual file path
        thumbnailPath: null,
        fileSize: Math.floor(Math.random() * 100000000) + 5000000, // Random size 5-100MB
        dateAdded: Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000), // Random date within last week
        lastOpened: null,
      };
      
      await createMap(map);
      console.log(`Seeded: ${mapData.name}`);
    } catch (error) {
      console.error(`Error seeding ${mapData.name}:`, error);
    }
  }
  
  console.log('Sample maps seeded successfully!');
};