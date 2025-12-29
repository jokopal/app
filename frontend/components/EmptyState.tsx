import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';

interface EmptyStateProps {
  onImportPress: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onImportPress }) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🗺️</Text>
      <Text variant="headlineSmall" style={styles.title}>
        No Maps Yet
      </Text>
      <Text variant="bodyMedium" style={[styles.description, { color: theme.colors.onSurfaceVariant }]}>
        Import your first georeferenced map to get started
      </Text>
      <Button
        mode="contained"
        onPress={onImportPress}
        style={styles.button}
        icon="plus"
      >
        Import Map
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  icon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    marginTop: 8,
  },
});