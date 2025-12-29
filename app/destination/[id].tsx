import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, MapPin, Star, Cloud, Droplets, Wind, Calendar, Users } from 'lucide-react-native';
import { mockDestinations } from '@/mocks/destinations';
import { useTrip } from '@/contexts/TripPlannerContext';

export default function DestinationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { planTrip } = useTrip();
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [travelers, setTravelers] = useState<string>('1');

  const destination = mockDestinations.find((d) => d.id === id);

  if (!destination) {
    return (
      <View style={styles.container}>
        <Text>Destination not found</Text>
      </View>
    );
  }

  const handlePlanTrip = () => {
    if (!startDate || !endDate) {
      Alert.alert('Missing Information', 'Please enter travel dates');
      return;
    }

    const numTravelers = parseInt(travelers) || 1;
    planTrip({
      destinationId: destination.id,
      startDate,
      endDate,
      travelers: numTravelers,
    });

    Alert.alert('Success', 'Trip planned successfully!', [
      { text: 'OK', onPress: () => router.push('/my-trip') },
    ]);
  };

  const alertColors = {
    safe: '#10b981',
    caution: '#f59e0b',
    warning: '#ef4444',
    danger: '#dc2626',
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image
        source={{ uri: destination.imageUrl }}
        style={styles.heroImage}
        contentFit="cover"
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.4)', 'transparent', 'transparent', 'rgba(0,0,0,0.8)']}
        style={styles.heroOverlay}
      >
        <SafeAreaView edges={['top']} style={styles.heroSafeArea}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft size={24} color="#fff" />
          </TouchableOpacity>
        </SafeAreaView>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>{destination.name}</Text>
          <View style={styles.heroLocation}>
            <MapPin size={18} color="#e0f2fe" />
            <Text style={styles.heroCountry}>{destination.country}</Text>
          </View>
          <View style={styles.heroRating}>
            <Star size={18} color="#fbbf24" fill="#fbbf24" />
            <Text style={styles.ratingText}>{destination.popularityScore}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.description}>{destination.description}</Text>
          <Text style={styles.bestTime}>Best time: {destination.bestTimeToVisit}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Weather</Text>
          <View
            style={[
              styles.weatherCard,
              { borderLeftColor: alertColors[destination.weather.alertLevel] },
            ]}
          >
            <View style={styles.weatherHeader}>
              <View style={styles.weatherInfo}>
                <Cloud size={28} color="#0ea5e9" />
                <Text style={styles.weatherCurrent}>{destination.weather.current}</Text>
              </View>
              <Text style={styles.temperature}>{destination.weather.temperature}°C</Text>
            </View>
            <View style={styles.weatherDetails}>
              <View style={styles.weatherDetail}>
                <Droplets size={18} color="#64748b" />
                <Text style={styles.weatherDetailText}>{destination.weather.humidity}%</Text>
              </View>
              <View style={styles.weatherDetail}>
                <Wind size={18} color="#64748b" />
                <Text style={styles.weatherDetailText}>
                  {destination.weather.windSpeed} km/h
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Attractions</Text>
          <View style={styles.attractionsGrid}>
            {destination.attractions.map((attraction) => (
              <View key={attraction.id} style={styles.attractionCard}>
                <Image
                  source={{ uri: attraction.imageUrl }}
                  style={styles.attractionImage}
                  contentFit="cover"
                />
                <View style={styles.attractionInfo}>
                  <Text style={styles.attractionName} numberOfLines={1}>
                    {attraction.name}
                  </Text>
                  <View style={styles.attractionRating}>
                    <Star size={14} color="#fbbf24" fill="#fbbf24" />
                    <Text style={styles.ratingValue}>{attraction.rating}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Budget Accommodations</Text>
          <View style={styles.accommodationsContainer}>
            {destination.accommodations.map((accommodation) => (
              <View key={accommodation.id} style={styles.accommodationCard}>
                <Image
                  source={{ uri: accommodation.imageUrl }}
                  style={styles.accommodationImage}
                  contentFit="cover"
                />
                <View style={styles.accommodationInfo}>
                  <Text style={styles.accommodationName}>{accommodation.name}</Text>
                  <Text style={styles.accommodationType}>{accommodation.type}</Text>
                  <View style={styles.accommodationFooter}>
                    <View style={styles.ratingContainer}>
                      <Star size={12} color="#fbbf24" fill="#fbbf24" />
                      <Text style={styles.accommodationRating}>
                        {accommodation.rating}
                      </Text>
                    </View>
                    <Text style={styles.price}>${accommodation.pricePerNight}/night</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Transport Options</Text>
          <View style={styles.transportContainer}>
            {destination.transportOptions.map((transport) => (
              <View key={transport.id} style={styles.transportCard}>
                <View style={styles.transportHeader}>
                  <Text style={styles.transportType}>{transport.type}</Text>
                  <Text style={styles.transportPrice}>${transport.price}</Text>
                </View>
                <Text style={styles.transportProvider}>{transport.provider}</Text>
                <Text style={styles.transportDetail}>
                  {transport.duration} • {transport.departure} - {transport.arrival}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Plan Your Trip</Text>
          <View style={styles.planCard}>
            <View style={styles.inputGroup}>
              <View style={styles.inputIcon}>
                <Calendar size={20} color="#0ea5e9" />
              </View>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Start Date</Text>
                <TextInput
                  style={styles.input}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor="#94a3b8"
                  value={startDate}
                  onChangeText={setStartDate}
                />
              </View>
            </View>
            <View style={styles.inputGroup}>
              <View style={styles.inputIcon}>
                <Calendar size={20} color="#0ea5e9" />
              </View>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>End Date</Text>
                <TextInput
                  style={styles.input}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor="#94a3b8"
                  value={endDate}
                  onChangeText={setEndDate}
                />
              </View>
            </View>
            <View style={styles.inputGroup}>
              <View style={styles.inputIcon}>
                <Users size={20} color="#0ea5e9" />
              </View>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Travelers</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Number of people"
                  placeholderTextColor="#94a3b8"
                  keyboardType="number-pad"
                  value={travelers}
                  onChangeText={setTravelers}
                />
              </View>
            </View>
            <TouchableOpacity style={styles.planButton} onPress={handlePlanTrip}>
              <LinearGradient
                colors={['#0ea5e9', '#06b6d4']}
                style={styles.planButtonGradient}
              >
                <Text style={styles.planButtonText}>Plan This Trip</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  heroImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 400,
  },
  heroOverlay: {
    height: 400,
    justifyContent: 'space-between',
  },
  heroSafeArea: {
    paddingHorizontal: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  heroContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800' as const,
    color: '#fff',
    marginBottom: 8,
  },
  heroLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  heroCountry: {
    fontSize: 16,
    color: '#e0f2fe',
  },
  heroRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  description: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 24,
    marginBottom: 12,
  },
  bestTime: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600' as const,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#0f172a',
    marginBottom: 12,
  },
  weatherCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  weatherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  weatherCurrent: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#0f172a',
  },
  temperature: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#0ea5e9',
  },
  weatherDetails: {
    flexDirection: 'row',
    gap: 24,
  },
  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  weatherDetailText: {
    fontSize: 16,
    color: '#64748b',
  },
  attractionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  attractionCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  attractionImage: {
    width: '100%',
    height: 120,
  },
  attractionInfo: {
    padding: 12,
    gap: 6,
  },
  attractionName: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#0f172a',
  },
  attractionRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingValue: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: '#64748b',
  },
  accommodationsContainer: {
    gap: 12,
  },
  accommodationCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  accommodationImage: {
    width: '100%',
    height: 160,
  },
  accommodationInfo: {
    padding: 16,
    gap: 6,
  },
  accommodationName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#0f172a',
  },
  accommodationType: {
    fontSize: 13,
    color: '#64748b',
  },
  accommodationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  accommodationRating: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: '#64748b',
  },
  price: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: '#0ea5e9',
  },
  transportContainer: {
    gap: 12,
  },
  transportCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  transportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  transportType: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#0f172a',
  },
  transportPrice: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#0ea5e9',
  },
  transportProvider: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  transportDetail: {
    fontSize: 13,
    color: '#94a3b8',
  },
  planCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    gap: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  inputGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  inputIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  inputContainer: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 8,
  },
  input: {
    fontSize: 16,
    color: '#0f172a',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    outlineStyle: 'none',
  },
  planButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 8,
  },
  planButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  planButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: '#fff',
  },
});
