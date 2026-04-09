import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function ActivityCard({ activity }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/activity/${activity._id}`)}
    >
      <Image source={{ uri: activity.image || 'https://via.placeholder.com/300' }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{activity.name}</Text>
        <Text style={styles.type}>{activity.type} • {activity.distance} miles away</Text>
        <View style={styles.row}>
          <Text style={styles.price}>${activity.price}</Text>
          <Text style={styles.rating}>⭐ {activity.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, margin: 10, overflow: 'hidden', elevation: 3 },
  image: { width: '100%', height: 160 },
  info: { padding: 12 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  type: { color: '#888', marginTop: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  price: { color: '#FF6B35', fontWeight: 'bold', fontSize: 16 },
  rating: { color: '#555' },
});