import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Card, Text, IconButton, useTheme } from 'react-native-paper';
import { MapItem } from '../types';
import { formatFileSize, formatRelativeTime } from '../utils/format';

interface MapCardProps {
  map: MapItem;
  onPress: () => void;
  onDelete: () => void;
}

export const MapCard: React.FC<MapCardProps> = ({ map, onPress, onDelete }) => {
  const theme = useTheme();

  return (
    <Card style={styles.card} onPress={onPress}>
      <View style={styles.container}>
        <View style={styles.thumbnailContainer}>
          {map.thumbnailPath ? (
            <Image
              source={{ uri: map.thumbnailPath }}
              style={styles.thumbnail}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.thumbnail, { backgroundColor: theme.colors.surfaceVariant }]}>
              <Text style={styles.placeholderText}>📍</Text>
            </View>
          )}
        </View>
        
        <View style={styles.content}>
          <Text variant="titleMedium" style={styles.title} numberOfLines={1}>
            {map.name}
          </Text>
          
          <View style={styles.metadata}>
            <Text variant="bodySmall" style={styles.metadataText}>
              {map.coordinateSystem}
            </Text>
            <Text variant="bodySmall" style={styles.metadataText}>
              • {formatFileSize(map.fileSize)}
            </Text>
          </View>
          
          {map.lastOpened && (
            <Text variant="bodySmall" style={[styles.lastOpened, { color: theme.colors.onSurfaceVariant }]}>
              Last opened: {formatRelativeTime(map.lastOpened)}
            </Text>
          )}
        </View>
        
        <IconButton
          icon="delete"
          size={20}
          onPress={onDelete}
          iconColor={theme.colors.error}
        />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
  },
  container: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  thumbnailContainer: {
    marginRight: 12,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 32,
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: '600',
    marginBottom: 4,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  metadataText: {
    opacity: 0.7,
    marginRight: 4,
  },
  lastOpened: {
    marginTop: 4,
    fontSize: 11,
  },
});