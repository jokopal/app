import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Alert,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Appbar, FAB, Portal, Text, useTheme, Dialog, Button, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { useMapStore } from '../../store/mapStore';
import { useGpsStore } from '../../store/gpsStore';
import { GpsStatusIndicator } from '../../components/GpsStatusIndicator';
import { formatCoordinate, formatAltitude, formatAccuracy } from '../../utils/coordinates';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { addWaypoint } from '../../database/waypointRepository';

const { width, height } = Dimensions.get('window');

export default function MapViewer() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { currentMap, fetchMapById } = useMapStore();
  const { position, isTracking, hasPermission, startTracking, stopTracking, requestPermission } = useGpsStore();
  
  const [waypointDialogVisible, setWaypointDialogVisible] = useState(false);
  const [waypointName, setWaypointName] = useState('');
  const [waypointDescription, setWaypointDescription] = useState('');

  // Pan and zoom state
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedScale = useSharedValue(1);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  useEffect(() => {
    if (id) {
      loadMap();
    }
  }, [id]);

  const loadMap = async () => {
    await fetchMapById(id);
  };

  const handleGpsToggle = async () => {
    if (!hasPermission) {
      const granted = await requestPermission();
      if (!granted) {
        Alert.alert(
          'Permission Required',
          'Location permission is required to show your position on the map.'
        );
        return;
      }
    }

    if (isTracking) {
      stopTracking();
    } else {
      await startTracking();
    }
  };

  const handleCenterOnGps = () => {
    if (!position) {
      Alert.alert('No GPS Signal', 'Waiting for GPS position...');
      return;
    }
    // Reset to center
    translateX.value = withTiming(0);
    translateY.value = withTiming(0);
    scale.value = withTiming(1);
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
    savedScale.value = 1;
  };

  const handleAddWaypoint = () => {
    if (!position) {
      Alert.alert('No GPS Position', 'Cannot create waypoint without GPS position.');
      return;
    }
    setWaypointName(`Waypoint ${Date.now().toString().slice(-4)}`);
    setWaypointDescription('');
    setWaypointDialogVisible(true);
  };

  const handleSaveWaypoint = async () => {
    if (!position || !currentMap) return;

    try {
      await addWaypoint({
        mapId: currentMap.id,
        name: waypointName,
        description: waypointDescription || null,
        latitude: position.latitude,
        longitude: position.longitude,
        altitude: position.altitude,
        iconType: 'pin',
        timestamp: Date.now(),
      });

      Alert.alert('Success', 'Waypoint created successfully!');
      setWaypointDialogVisible(false);
    } catch (error) {
      console.error('Error saving waypoint:', error);
      Alert.alert('Error', 'Failed to save waypoint.');
    }
  };

  // Gesture handlers
  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = savedScale.value * event.scale;
      // Limit zoom between 1x and 5x
      if (scale.value < 1) scale.value = 1;
      if (scale.value > 5) scale.value = 5;
    })
    .onEnd(() => {
      savedScale.value = scale.value;
    });

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = savedTranslateX.value + event.translationX;
      translateY.value = savedTranslateY.value + event.translationY;
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  const composedGesture = Gesture.Simultaneous(pinchGesture, panGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  if (!currentMap) {
    return (
      <SafeAreaView style={styles.container}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => router.back()} />
          <Appbar.Content title="Loading..." />
        </Appbar.Header>
        <View style={styles.centerContent}>
          <Text>Loading map...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title={currentMap.name} titleStyle={styles.mapTitle} />
        <TouchableOpacity onPress={handleGpsToggle}>
          <GpsStatusIndicator isTracking={isTracking} hasPermission={hasPermission} />
        </TouchableOpacity>
      </Appbar.Header>

      {/* Map Canvas */}
      <View style={styles.mapContainer}>
        <GestureDetector gesture={composedGesture}>
          <Animated.View style={[styles.imageContainer, animatedStyle]}>
            {currentMap.filePath !== 'placeholder' ? (
              <Image
                source={{ uri: currentMap.filePath }}
                style={styles.mapImage}
                contentFit="contain"
              />
            ) : (
              <View style={[styles.placeholderMap, { backgroundColor: theme.colors.surfaceVariant }]}>
                <Text style={styles.placeholderText}>🗺️</Text>
                <Text variant="titleMedium" style={styles.placeholderTitle}>
                  {currentMap.name}
                </Text>
                <Text variant="bodySmall" style={{ marginTop: 8, opacity: 0.7 }}>
                  Sample map placeholder
                </Text>
                <Text variant="bodySmall" style={{ opacity: 0.7 }}>
                  Import a real map to see it here
                </Text>
              </View>
            )}
            
            {/* GPS Blue Dot (center of screen for MVP) */}
            {position && isTracking && (
              <View style={styles.gpsIndicator}>
                <View style={[styles.accuracyCircle, { borderColor: theme.colors.secondary }]} />
                <View style={[styles.blueDot, { backgroundColor: theme.colors.secondary }]} />
              </View>
            )}
          </Animated.View>
        </GestureDetector>
      </View>

      {/* Control Buttons */}
      <View style={styles.controlsLeft}>
        <FAB
          icon="minus"
          size="small"
          style={styles.controlButton}
          onPress={() => {
            scale.value = withTiming(Math.max(1, scale.value - 0.5));
            savedScale.value = scale.value;
          }}
        />
        <FAB
          icon="plus"
          size="small"
          style={styles.controlButton}
          onPress={() => {
            scale.value = withTiming(Math.min(5, scale.value + 0.5));
            savedScale.value = scale.value;
          }}
        />
      </View>

      <View style={styles.controlsRight}>
        <FAB
          icon="crosshairs-gps"
          size="small"
          style={[styles.controlButton, { backgroundColor: isTracking ? theme.colors.secondary : theme.colors.surface }]}
          onPress={handleCenterOnGps}
          disabled={!isTracking}
        />
        <FAB
          icon="map-marker-plus"
          size="small"
          style={styles.controlButton}
          onPress={handleAddWaypoint}
          disabled={!isTracking}
        />
      </View>

      {/* Bottom Info Bar */}
      {position && (
        <View style={[styles.infoBar, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.infoRow}>
            <Text variant="bodySmall" style={styles.infoLabel}>Lat:</Text>
            <Text variant="bodySmall" style={styles.coordText}>{formatCoordinate(position.latitude)}</Text>
            <Text variant="bodySmall" style={styles.infoLabel}>  Lon:</Text>
            <Text variant="bodySmall" style={styles.coordText}>{formatCoordinate(position.longitude)}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text variant="bodySmall" style={styles.infoLabel}>Alt:</Text>
            <Text variant="bodySmall" style={styles.infoText}>{formatAltitude(position.altitude)}</Text>
            <Text variant="bodySmall" style={styles.infoLabel}>  Acc:</Text>
            <Text variant="bodySmall" style={styles.infoText}>{formatAccuracy(position.accuracy)}</Text>
            <Text variant="bodySmall" style={styles.infoLabel}>  CRS:</Text>
            <Text variant="bodySmall" style={styles.infoText}>{currentMap.coordinateSystem}</Text>
          </View>
        </View>
      )}

      {/* Waypoint Dialog */}
      <Portal>
        <Dialog visible={waypointDialogVisible} onDismiss={() => setWaypointDialogVisible(false)}>
          <Dialog.Title>New Waypoint</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Name"
              value={waypointName}
              onChangeText={setWaypointName}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Description (optional)"
              value={waypointDescription}
              onChangeText={setWaypointDescription}
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.input}
            />
            {position && (
              <View style={styles.locationInfo}>
                <Text variant="bodySmall">Location:</Text>
                <Text variant="bodySmall" style={styles.coordText}>
                  Lat: {formatCoordinate(position.latitude)}
                </Text>
                <Text variant="bodySmall" style={styles.coordText}>
                  Lon: {formatCoordinate(position.longitude)}
                </Text>
                {position.altitude && (
                  <Text variant="bodySmall" style={styles.coordText}>
                    Alt: {formatAltitude(position.altitude)}
                  </Text>
                )}
              </View>
            )}
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setWaypointDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleSaveWaypoint}>Save</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapTitle: {
    fontSize: 16,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  imageContainer: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  placeholderMap: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  placeholderText: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderTitle: {
    fontWeight: '600',
    textAlign: 'center',
  },
  gpsIndicator: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  accuracyCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    opacity: 0.3,
    position: 'absolute',
  },
  blueDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  controlsLeft: {
    position: 'absolute',
    left: 16,
    top: '40%',
    gap: 8,
  },
  controlsRight: {
    position: 'absolute',
    right: 16,
    top: '40%',
    gap: 8,
  },
  controlButton: {
    elevation: 4,
  },
  infoBar: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  infoLabel: {
    fontWeight: '600',
    opacity: 0.7,
  },
  coordText: {
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: 12,
  },
  infoText: {
    fontSize: 12,
  },
  input: {
    marginBottom: 12,
  },
  locationInfo: {
    marginTop: 8,
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 4,
  },
});