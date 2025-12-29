import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface GpsStatusIndicatorProps {
  isTracking: boolean;
  hasPermission: boolean | null;
}

export const GpsStatusIndicator: React.FC<GpsStatusIndicatorProps> = ({
  isTracking,
  hasPermission,
}) => {
  const theme = useTheme();

  const getStatusColor = () => {
    if (!hasPermission) return theme.colors.error;
    if (isTracking) return '#4CAF50'; // Green
    return theme.colors.onSurfaceVariant; // Gray
  };

  const getStatusIcon = () => {
    if (!hasPermission) return 'map-marker-off';
    if (isTracking) return 'map-marker-check';
    return 'map-marker';
  };

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name={getStatusIcon()}
        size={24}
        color={getStatusColor()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
});