import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { Platform } from 'react-native';

// Enable screens for better performance
if (Platform.OS === 'android') {
  require('react-native-screens').enableScreens(true);
}

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}

