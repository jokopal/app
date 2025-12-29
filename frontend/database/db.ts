import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export const initDatabase = async () => {
  try {
    db = await SQLite.openDatabaseAsync('tomap.db');
    
    // Create maps table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS maps (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        file_path TEXT NOT NULL,
        thumbnail_path TEXT,
        coordinate_system TEXT DEFAULT 'EPSG:4326',
        bounds_north REAL,
        bounds_south REAL,
        bounds_east REAL,
        bounds_west REAL,
        center_lat REAL,
        center_lon REAL,
        file_size INTEGER,
        date_added INTEGER NOT NULL,
        last_opened INTEGER
      );
    `);

    // Create waypoints table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS waypoints (
        id TEXT PRIMARY KEY,
        map_id TEXT NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        altitude REAL,
        icon_type TEXT DEFAULT 'pin',
        timestamp INTEGER NOT NULL,
        FOREIGN KEY (map_id) REFERENCES maps(id) ON DELETE CASCADE
      );
    `);

    console.log('Database initialized successfully');
    return db;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

export const getDatabase = (): SQLite.SQLiteDatabase => {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase first.');
  }
  return db;
};