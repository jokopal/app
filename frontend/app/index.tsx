import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Appbar, FAB, Searchbar, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useMapStore } from '../store/mapStore';
import { MapCard } from '../components/MapCard';
import { EmptyState } from '../components/EmptyState';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { seedSampleMaps } from '../utils/seedData';

export default function Index() {
  const theme = useTheme();
  const router = useRouter();
  const { maps, fetchMaps, removeMap, createMap } = useMapStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSeeded, setIsSeeded] = useState(false);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    await fetchMaps();
    
    // Seed sample maps if database is empty (only once)
    if (maps.length === 0 && !isSeeded) {
      try {
        await seedSampleMaps(createMap);
        await fetchMaps();
        setIsSeeded(true);
      } catch (error) {
        console.error('Error seeding sample maps:', error);
      }
    }
  };

  const handleMapPress = (mapId: string) => {
    router.push(`/map/${mapId}`);
  };

  const handleDeleteMap = (mapId: string, mapName: string) => {
    Alert.alert(
      'Delete Map',
      `Are you sure you want to delete "${mapName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await removeMap(mapId);
            await fetchMaps();
          },
        },
      ]
    );
  };

  const handleImportMap = async () => {
    try {
      // Request permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant permission to access your photos.');
        return;
      }

      // Pick image
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        
        // Copy file to app's document directory
        const fileName = `map_${Date.now()}.jpg`;
        const destPath = `${FileSystem.documentDirectory}${fileName}`;
        await FileSystem.copyAsync({
          from: asset.uri,
          to: destPath,
        });

        // Get file info
        const fileInfo = await FileSystem.getInfoAsync(destPath);
        const fileSize = fileInfo.exists && 'size' in fileInfo ? fileInfo.size : 0;

        // Create map with default metadata
        const mapData = {
          name: `Imported Map ${Date.now()}`,
          filePath: destPath,
          thumbnailPath: destPath,
          coordinateSystem: 'EPSG:4326',
          bounds: {
            north: 0,
            south: 0,
            east: 0,
            west: 0,
          },
          center: {
            lat: 0,
            lon: 0,
          },
          fileSize,
          dateAdded: Date.now(),
          lastOpened: null,
        };

        await createMap(mapData);
        await fetchMaps();
        Alert.alert('Success', 'Map imported successfully!');
      }
    } catch (error) {
      console.error('Error importing map:', error);
      Alert.alert('Error', 'Failed to import map. Please try again.');
    }
  };

  const filteredMaps = maps.filter(map =>
    map.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Appbar.Header>
        <Appbar.Content title="toMap" titleStyle={styles.appTitle} />
        <Appbar.Action icon="magnify" onPress={() => {}} />
      </Appbar.Header>

      {maps.length > 0 && (
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Search maps"
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchbar}
          />
        </View>
      )}

      {filteredMaps.length === 0 ? (
        <EmptyState onImportPress={handleImportMap} />
      ) : (
        <FlatList
          data={filteredMaps}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MapCard
              map={item}
              onPress={() => handleMapPress(item.id)}
              onDelete={() => handleDeleteMap(item.id, item.name)}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={handleImportMap}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appTitle: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchbar: {
    elevation: 0,
  },
  listContent: {
    paddingVertical: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});