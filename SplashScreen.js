import { View, Text, ActivityIndicator } from 'react-native';

export default function SplashScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ fontSize: 24 }}>
        Little Lemon
      </Text>

      <ActivityIndicator size="large" />
    </View>
  );
}