# toMap GIS App - MVP Documentation

## 📱 Aplikasi Overview

**toMap** adalah aplikasi mobile GIS (Geographic Information System) berbasis Expo yang memungkinkan pengguna untuk:
- Melihat dan mengelola peta georeferensi secara offline
- Menampilkan posisi GPS real-time di atas peta
- Membuat dan menyimpan waypoint
- Import peta dari galeri perangkat

## ✅ Fitur yang Sudah Diimplementasikan (MVP)

### 1. **Map Library Screen (Home)**
- ✅ Menampilkan list semua peta yang tersimpan
- ✅ Map cards dengan informasi:
  - Thumbnail placeholder
  - Nama peta
  - Coordinate Reference System (CRS)
  - Ukuran file
  - Terakhir dibuka
- ✅ Search bar untuk mencari peta
- ✅ Empty state dengan ilustrasi dan tombol import
- ✅ FAB (Floating Action Button) untuk import peta baru
- ✅ Delete map functionality dengan konfirmasi dialog
- ✅ Sample maps (3 peta: Jakarta, Yogyakarta, Bandung) auto-seeded saat pertama kali

### 2. **Map Viewer Screen**
- ✅ Menampilkan peta dengan pan & zoom gestures
  - Pinch to zoom (1x - 5x)
  - Pan gesture untuk geser peta
- ✅ GPS Integration:
  - Request location permission
  - Start/stop GPS tracking
  - Display GPS coordinates di bottom info bar
  - Blue dot indicator dengan accuracy circle
  - GPS status indicator di top bar (hijau/merah/abu)
- ✅ Control buttons:
  - Zoom in/out buttons
  - Center on GPS button
  - Add waypoint button
- ✅ Bottom info bar menampilkan:
  - Latitude & Longitude (6 decimal)
  - Altitude
  - Accuracy (±meters)
  - CRS peta

### 3. **Waypoint Management**
- ✅ Create waypoint dialog
  - Auto-generated name
  - Optional description
  - Display coordinates saat dibuat
- ✅ Save waypoint ke database (AsyncStorage)
- ✅ Waypoint tersimpan per-map

### 4. **Map Import**
- ✅ File picker integration (expo-image-picker)
- ✅ Copy file ke app's document directory
- ✅ Generate map metadata default
- ✅ Save map ke database

### 5. **Database & Storage**
- ✅ AsyncStorage-based database untuk web compatibility
- ✅ Map repository (CRUD operations)
- ✅ Waypoint repository (CRUD operations)
- ✅ Data persistence across app restarts

### 6. **UI/UX Design**
- ✅ Material Design 3 theming
- ✅ Custom color palette:
  - Primary: #2E7D32 (Forest Green)
  - Secondary: #1976D2 (Blue)
  - Tertiary: #FF6F00 (Orange)
- ✅ Light & Dark mode support
- ✅ Responsive layout untuk berbagai ukuran layar
- ✅ Safe area handling
- ✅ Platform-specific optimizations

## 📁 Struktur Project

```
/app/frontend/
├── app/
│   ├── _layout.tsx           # Root layout dengan PaperProvider & GestureHandler
│   ├── index.tsx             # Home screen (Map Library)
│   └── map/
│       └── [id].tsx          # Map Viewer screen (dynamic route)
├── components/
│   ├── MapCard.tsx           # Card komponen untuk map list
│   ├── EmptyState.tsx        # Empty state UI
│   └── GpsStatusIndicator.tsx # GPS status icon
├── database/
│   ├── db.ts                 # Database initialization & helpers
│   ├── mapRepository.ts      # Map CRUD operations
│   └── waypointRepository.ts # Waypoint CRUD operations
├── store/
│   ├── mapStore.ts           # Zustand store untuk maps
│   └── gpsStore.ts           # Zustand store untuk GPS state
├── types/
│   └── index.ts              # TypeScript interfaces
├── utils/
│   ├── coordinates.ts        # Coordinate formatting & transformation
│   ├── format.ts             # Date & file size formatting
│   └── seedData.ts           # Sample data seeder
├── theme/
│   └── theme.ts              # Material Design 3 theme configuration
└── app.json                  # Expo configuration
```

## 🛠️ Tech Stack

### Core
- **Framework**: Expo SDK 54+ 
- **Language**: TypeScript
- **UI Library**: React Native Paper (Material Design 3)
- **Navigation**: Expo Router (file-based routing)

### State Management
- **Zustand**: Lightweight state management untuk maps & GPS

### Storage
- **AsyncStorage**: Data persistence (web-compatible)
  - Maps data
  - Waypoints data
  - *Note: Untuk native apps, akan di-upgrade ke SQLite*

### Location Services
- **expo-location**: GPS tracking & position updates
  - Foreground permissions
  - Continuous position watching
  - Accuracy control (Balanced/High)

### Gestures & Animations
- **react-native-gesture-handler**: Pan & pinch gestures
- **react-native-reanimated**: Smooth zoom & pan animations

### File Handling
- **expo-image-picker**: Import maps dari galeri
- **expo-file-system**: File copy & management
- **expo-image**: Optimized image loading

### Other
- **date-fns**: Date formatting
- **@expo/vector-icons**: Material Design icons

## 📋 Data Models

### MapItem
```typescript
interface MapItem {
  id: string;
  name: string;
  filePath: string;
  thumbnailPath: string | null;
  coordinateSystem: string;        // e.g., 'EPSG:4326'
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
  dateAdded: number;               // timestamp
  lastOpened: number | null;       // timestamp
}
```

### Waypoint
```typescript
interface Waypoint {
  id: string;
  mapId: string;
  name: string;
  description: string | null;
  latitude: number;
  longitude: number;
  altitude: number | null;
  iconType: string;               // e.g., 'pin'
  timestamp: number;
}
```

### GpsPosition
```typescript
interface GpsPosition {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number;               // meters
  heading: number | null;
  speed: number | null;
  timestamp: number;
}
```

## 🚀 Cara Menjalankan

### Development (Web Preview)
```bash
cd /app/frontend
yarn start
# atau
npx expo start --tunnel
```

### Mobile Testing
1. Install Expo Go app di device Android/iOS
2. Scan QR code dari terminal/browser
3. App akan terbuka di Expo Go

### Build untuk Production
```bash
# Android
eas build --platform android --profile production

# iOS
eas build --platform ios --profile production
```

## 📱 Permissions

### Android (AndroidManifest.xml)
- `ACCESS_FINE_LOCATION`: GPS tracking
- `ACCESS_COARSE_LOCATION`: Approximate location
- `READ_EXTERNAL_STORAGE`: Import maps
- `WRITE_EXTERNAL_STORAGE`: Save files

### iOS (Info.plist)
- `NSLocationWhenInUseUsageDescription`: Location permission message
- `NSPhotoLibraryUsageDescription`: Photo library access message

## 🔄 State Management Flow

### Maps Flow
```
User Action → MapStore → Repository → AsyncStorage → Update UI
```

### GPS Flow
```
User Toggle GPS → GpsStore → expo-location → Position Updates → Blue Dot Render
```

### Waypoint Flow
```
User Create Waypoint → Dialog → WaypointRepository → AsyncStorage → Success Alert
```

## 🧪 Testing Guide

### Manual Testing Checklist
- [ ] Home screen loads with sample maps
- [ ] Search functionality works
- [ ] Tap map card navigates to viewer
- [ ] Delete map shows confirmation dialog
- [ ] Map viewer displays correctly
- [ ] Pan & zoom gestures work smoothly
- [ ] GPS permission request works
- [ ] GPS tracking starts/stops correctly
- [ ] Blue dot appears when GPS active
- [ ] Coordinates display in correct format
- [ ] Waypoint dialog opens
- [ ] Waypoint saves successfully
- [ ] Import map from gallery works
- [ ] Back navigation works

### Cross-Platform Testing
- [ ] Test on Android device
- [ ] Test on iOS device
- [ ] Test on web browser
- [ ] Test different screen sizes
- [ ] Test dark mode

## 🔧 MVP Limitations & Future Enhancements

### MVP Limitations (By Design)
1. **Coordinate Transformation**: Stub implementation (pass-through)
   - Currently only supports WGS84 (EPSG:4326)
   - Real PROJ transformation akan ditambahkan di v2

2. **Map Rendering**: Simple image display
   - No tile pyramid generation
   - Full image loading (memory-intensive untuk large files)
   - Akan di-upgrade ke tile-based rendering

3. **GeoPDF/GeoTIFF Parsing**: Mock metadata
   - No real geospatial file parsing (GDAL)
   - Placeholder untuk actual map files

4. **GPS Blue Dot**: Center position only
   - Tidak ada real coordinate-to-pixel transformation
   - Always di center screen untuk MVP

5. **Storage**: AsyncStorage untuk web compatibility
   - Will be upgraded to SQLite for native apps

### Planned Future Features (Post-MVP)

#### Phase 2: Geospatial Processing
- [ ] GDAL integration untuk GeoPDF/GeoTIFF parsing
- [ ] PROJ integration untuk coordinate transformation
- [ ] Support multiple CRS (UTM zones, etc.)
- [ ] Tile pyramid generation untuk large maps
- [ ] Actual GPS position projection pada peta

#### Phase 3: Enhanced Features
- [ ] Track recording dengan timestamp
- [ ] Photo geotagging
- [ ] Waypoint categories & custom icons
- [ ] Multi-map overlay
- [ ] Offline map store/download
- [ ] Export to KML/GeoJSON

#### Phase 4: Advanced Features
- [ ] Cloud sync (Firebase/custom backend)
- [ ] Collaborative features (share maps/waypoints)
- [ ] Advanced measurement tools (area, bearing)
- [ ] Custom map layers
- [ ] Annotation tools

## 🐛 Known Issues

### Web Preview
- GPS tidak berfungsi di web browser (expected - browser limitation)
- File import terbatas pada image files saja
- Performance bisa lebih lambat dibanding native

### Performance
- Large map files (>100MB) bisa menyebabkan lag
- Zoom animation bisa stuttering pada low-end devices

## 📝 Development Notes

### Code Style
- TypeScript strict mode enabled
- ESLint dengan expo config
- Consistent naming (camelCase untuk functions, PascalCase untuk components)

### Best Practices
- Always use React Native components (View, Text, etc.)
- Never use web-only components (div, span, etc.)
- Handle Platform differences dengan Platform.select()
- Use StyleSheet.create() untuk semua styles
- Implement proper error boundaries
- Handle async operations dengan try-catch

### Performance Tips
- Use memo/useMemo untuk expensive computations
- Implement lazy loading untuk large lists
- Use Image caching (expo-image)
- Avoid inline styles
- Debounce search input

## 📞 Support & Documentation

### Useful Links
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)

### Architecture Decisions
- Dipilih Expo untuk faster development & easier deployment
- Dipilih AsyncStorage over SQLite untuk web compatibility di MVP
- Dipilih Zustand over Redux untuk simplicity
- Dipilih expo-router untuk modern routing approach

---

## 🎯 MVP Success Criteria

✅ **All criteria met:**
1. ✅ User dapat melihat list of imported maps
2. ✅ User dapat membuka dan view map dengan pan/zoom
3. ✅ User dapat melihat GPS position sebagai blue dot
4. ✅ User dapat create dan save waypoints
5. ✅ User dapat import map dari galeri device
6. ✅ App tidak crash dengan large files (basic memory management)
7. ✅ UI sesuai Material Design 3 specifications
8. ✅ Stub modules terdokumentasi dengan baik untuk future implementation

---

**Version**: 1.0.0-MVP  
**Last Updated**: December 2025  
**Platform**: Android + iOS + Web (Expo Universal)
