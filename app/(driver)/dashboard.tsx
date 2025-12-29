import { View, Text, StyleSheet } from 'react-native';

export default function DriverDashboardScreen() {
  return (
    <View style={styles.container}>
      <Text>Driver Dashboard Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

