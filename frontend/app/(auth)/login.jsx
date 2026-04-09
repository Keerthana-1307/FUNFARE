import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const token = await AsyncStorage.getItem('token');

        if (token) {
          router.replace('/(tabs)/explore');
        } else {
          router.replace('/(auth)/login');
        }
      } catch (error) {
        router.replace('/(auth)/login');
      }
    };

    checkAuth();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎡</Text>
      <Text style={styles.title}>FunFare</Text>
      <Text style={styles.subtitle}>Discover weekend adventures</Text>
      <ActivityIndicator color="#fff" style={{ marginTop: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center',
    alignItems: 'center', backgroundColor: '#FF6B35',
  },
  emoji: { fontSize: 64 },
  title: { fontSize: 42, fontWeight: 'bold', color: '#fff', marginTop: 10 },
  subtitle: { fontSize: 16, color: '#FFE0D0', marginTop: 8 },
});