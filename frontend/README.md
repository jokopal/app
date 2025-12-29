# toMap - Offline GIS Mobile App

![toMap Logo](https://via.placeholder.com/150?text=toMap)

## 📱 Overview

**toMap** adalah aplikasi mobile GIS (Geographic Information System) yang memungkinkan pengguna untuk melihat dan berinteraksi dengan peta georeferensi secara offline, dengan fitur GPS positioning dan waypoint management.

### Key Features
- 🗺️ Offline map viewing dengan pan & zoom
- 📍 Real-time GPS tracking & blue dot overlay
- 📌 Create dan manage waypoints
- 📂 Import maps dari device gallery
- 🌓 Dark mode support
- 📱 Cross-platform (Android, iOS, Web)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ & Yarn
- Expo CLI
- Android Studio / Xcode (untuk native development)

### Installation

```bash
# Install dependencies
cd frontend
yarn install

# Start development server
yarn start

# atau menggunakan tunnel untuk mobile testing
npx expo start --tunnel
```

### Mobile Testing
1. Install **Expo Go** app dari Play Store/App Store
2. Scan QR code dari terminal
3. App akan terbuka di Expo Go

## 📸 Screenshots

### Home Screen (Map Library)
- List of all imported maps
- Search functionality
- Material Design 3 UI

### Map Viewer
- Interactive map with pan/zoom
- GPS position overlay (blue dot)
- Waypoint creation
- Control buttons (zoom, GPS center, add waypoint)

## 🛠️ Tech Stack

- **Framework**: Expo SDK 54+
- **Language**: TypeScript
- **UI**: React Native Paper (Material Design 3)
- **Navigation**: Expo Router
- **State**: Zustand
- **Storage**: AsyncStorage (upgradeable to SQLite)
- **GPS**: expo-location
- **Gestures**: react-native-gesture-handler + reanimated

## 📁 Project Structure

```
frontend/
├── app/                    # Screens (expo-router)
│   ├── index.tsx          # Home/Map Library
│   └── map/[id].tsx       # Map Viewer
├── components/            # Reusable components
├── database/              # Data repositories
├── store/                 # Zustand stores
├── types/                 # TypeScript interfaces
├── utils/                 # Helper functions
└── theme/                 # Material Design theme
```

## 🔧 MVP Features

### ✅ Implemented
- Map library screen dengan sample data
- Map viewer dengan pan/zoom gestures
- GPS tracking & position display
- Waypoint creation & storage
- Map import dari gallery
- Material Design 3 theming
- AsyncStorage-based persistence

### 🚧 Future Enhancements (Post-MVP)
- GDAL integration untuk GeoPDF/GeoTIFF parsing
- PROJ coordinate transformation
- Tile pyramid generation
- Track recording
- Photo geotagging
- Export to KML/GeoJSON
- Cloud sync

## 📋 Documentation

Dokumentasi lengkap tersedia di:
- [MVP Documentation](../TOMAP_MVP_DOCUMENTATION.md)
- [Architecture Decisions](./docs/ARCHITECTURE.md) (coming soon)
- [API Reference](./docs/API.md) (coming soon)

## 🧪 Testing

```bash
# Run linter
yarn lint

# Type checking
yarn tsc --noEmit
```

### Manual Testing Checklist
- [ ] Map library loads correctly
- [ ] Map viewer navigation works
- [ ] GPS tracking funktioniert
- [ ] Waypoint creation succeeds
- [ ] Map import works
- [ ] Dark mode toggles properly

## 🐛 Known Issues

### Web Preview
- GPS tidak berfungsi di browser (browser limitation)
- Performance lebih lambat dibanding native

### Performance
- Large map files (>100MB) dapat menyebabkan lag
- Zoom animation bisa stuttering pada low-end devices

## 📱 Permissions

### Android
- `ACCESS_FINE_LOCATION`
- `ACCESS_COARSE_LOCATION`
- `READ_EXTERNAL_STORAGE`

### iOS
- `NSLocationWhenInUseUsageDescription`
- `NSPhotoLibraryUsageDescription`

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines first.

## 📄 License

This project is licensed under the MIT License.

## 👥 Team

Developed with ❤️ for offline GIS enthusiasts

## 📞 Support

For issues and questions:
- GitHub Issues: [Link to repo]
- Email: support@tomap.app

---

**Version**: 1.0.0-MVP  
**Last Updated**: December 2025
