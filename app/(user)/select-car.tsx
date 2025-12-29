import { View, Text, StyleSheet } from 'react-native';

export default function SelectCarScreen() {
  return (
    <View style={styles.container}>
      <Text>Select Car Screen</Text>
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

