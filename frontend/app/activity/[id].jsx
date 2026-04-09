import { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getActivityById } from '../../services/activityService';

export default function ActivityDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activity, setActivity] = useState(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchActivity();
    checkIfSaved(id);
  }, [id]);

  const fetchActivity = async () => {
    try {
      const data = await getActivityById(id);
      setActivity(data);
    } catch (err) {
      setError('Could not load activity details.');
    } finally {
      setLoading(false);
    }
  };

  const checkIfSaved = async (actId) => {
    const data = await AsyncStorage.getItem('saved_activities');
    const list = data ? JSON.parse(data) : [];
    setSaved(list.some((a) => a._id === actId));
  };

  const toggleSave = async () => {
    const data = await AsyncStorage.getItem('saved_activities');
    let savedList = data ? JSON.parse(data) : [];
    if (saved) {
      savedList = savedList.filter((a) => a._id !== activity._id);
      Alert.alert('Removed', 'Activity removed from saved plans');
    } else {
      savedList.push(activity);
      Alert.alert('Saved!', 'Activity saved for offline access');
    }
    await AsyncStorage.setItem('saved_activities', JSON.stringify(savedList));
    setSaved(!saved);
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} color="#FF6B35" size="large" />;

  if (error) return (
    <View style={styles.center}>
      <Text style={styles.errorText}>{error}</Text>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ color: '#FF6B35', marginTop: 12 }}>← Go Back</Text>
      </TouchableOpacity>
    </View>
  );

  if (!activity) return null;

  return (
    <ScrollView style={styles.container}>
      {/* Header Image Placeholder */}
      <View style={styles.imagePlaceholder}>
        <Text style={styles.imageEmoji}>
          {activity.type === 'Outdoor' ? '🌳' : activity.type === 'Museum' ? '🏛️' : '🎡'}
        </Text>
      </View>

      {/* Back Button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        {/* Title Row */}
        <View style={styles.titleRow}>
          <Text style={styles.name}>{activity.name}</Text>
          <TouchableOpacity onPress={toggleSave}>
            <Text style={styles.heart}>{saved ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        {/* Info Pills */}
        <View style={styles.pills}>
          <View style={styles.pill}><Text style={styles.pillText}>📍 {activity.distance} miles</Text></View>
          <View style={styles.pill}><Text style={styles.pillText}>⭐ {activity.rating}</Text></View>
          <View style={styles.pill}><Text style={styles.pillText}>👨‍👩‍👧 {activity.ageGroup}</Text></View>
        </View>

        {/* Price */}
        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>Entry Price</Text>
          <Text style={styles.price}>
            {activity.price === 0 ? 'FREE' : `$${activity.price} per person`}
          </Text>
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{activity.description}</Text>

        {/* Availability */}
        <Text style={styles.sectionTitle}>Availability</Text>
        <Text style={styles.info}>🕐 {activity.availability}</Text>

        {/* ✅ locationText used here instead of location */}
        <Text style={styles.info}>📍 {activity.locationText}</Text>

        {/* Reviews */}
        <Text style={styles.sectionTitle}>Reviews</Text>
        {activity.reviews && activity.reviews.map((review, index) => (
          <View key={index} style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewUser}>{review.user}</Text>
              <Text style={styles.reviewRating}>{'⭐'.repeat(review.rating)}</Text>
            </View>
            <Text style={styles.reviewComment}>{review.comment}</Text>
          </View>
        ))}

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.bookBtn}
            onPress={() => router.push(`/booking/${activity._id}`)}
          >
            <Text style={styles.bookBtnText}>
              {activity.price === 0 ? '📅 Reserve Spot' : '🎟️ Book Now'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.compareBtn}
            onPress={() => router.push('/activity/compare')}
          >
            <Text style={styles.compareBtnText}>⚖️ Compare</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: '#e74c3c', fontSize: 15 },
  imagePlaceholder: {
    height: 220, backgroundColor: '#FFF0EB',
    justifyContent: 'center', alignItems: 'center'
  },
  imageEmoji: { fontSize: 80 },
  backBtn: {
    position: 'absolute', top: 16, left: 16,
    backgroundColor: '#fff', padding: 8,
    borderRadius: 8, elevation: 3
  },
  backText: { fontSize: 16, color: '#FF6B35', fontWeight: '600' },
  content: { padding: 20 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 24, fontWeight: 'bold', color: '#333', flex: 1 },
  heart: { fontSize: 28 },
  pills: { flexDirection: 'row', gap: 8, marginTop: 12, flexWrap: 'wrap' },
  pill: { backgroundColor: '#FFF0EB', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  pillText: { color: '#FF6B35', fontSize: 13, fontWeight: '600' },
  priceBox: {
    backgroundColor: '#f9f9f9', borderRadius: 12,
    padding: 16, marginTop: 16,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
  },
  priceLabel: { color: '#888', fontSize: 14 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#FF6B35' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginTop: 20, marginBottom: 8 },
  description: { color: '#555', lineHeight: 22, fontSize: 15 },
  info: { color: '#555', fontSize: 15, marginBottom: 6 },
  reviewCard: {
    backgroundColor: '#f9f9f9', borderRadius: 10,
    padding: 12, marginBottom: 10
  },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  reviewUser: { fontWeight: 'bold', color: '#333' },
  reviewRating: { fontSize: 12 },
  reviewComment: { color: '#555', fontSize: 14 },
  actions: { marginTop: 24, gap: 12, marginBottom: 40 },
  bookBtn: {
    backgroundColor: '#FF6B35', padding: 16,
    borderRadius: 12, alignItems: 'center'
  },
  bookBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  compareBtn: {
    borderWidth: 2, borderColor: '#FF6B35', padding: 14,
    borderRadius: 12, alignItems: 'center'
  },
  compareBtnText: { color: '#FF6B35', fontWeight: 'bold', fontSize: 16 },
});