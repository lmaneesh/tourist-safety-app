import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Calendar, Users, Star, Train, Cloud, XCircle } from 'lucide-react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useTrip } from '@/contexts/TripPlannerContext';

export default function MyTripScreen() {
  const { trip, selectedDestination, cancelTrip } = useTrip();
  const router = useRouter();

  if (!trip || !selectedDestination) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={['#0ea5e9', '#06b6d4', '#14b8a6']}
          style={styles.headerGradient}
        >
          <SafeAreaView edges={['top']} style={styles.safeArea}>
            <View style={styles.header}>
              <Text style={styles.title}>My Trip</Text>
            </View>
          </SafeAreaView>
        </LinearGradient>

        <View style={styles.emptyContainer}>
          <MapPin size={64} color="#cbd5e1" />
          <Text style={styles.emptyTitle}>No Trip Planned</Text>
          <Text style={styles.emptyText}>
            Explore destinations and plan your next adventure
          </Text>
          <TouchableOpacity
            style={styles.exploreButton}
            onPress={() => router.push('/explore')}
          >
            <Text style={styles.exploreButtonText}>Explore Destinations</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: selectedDestination.imageUrl }}
        style={styles.heroImage}
        contentFit="cover"
      />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)']}
        style={styles.heroOverlay}
      >
        <SafeAreaView edges={['top']} style={styles.heroSafeArea}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{selectedDestination.name}</Text>
            <Text style={styles.heroCountry}>{selectedDestination.country}</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Details</Text>
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Calendar size={20} color="#0ea5e9" />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Duration</Text>
                <Text style={styles.detailValue}>
                  {trip.startDate} - {trip.endDate}
                </Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Users size={20} color="#0ea5e9" />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Travelers</Text>
                <Text style={styles.detailValue}>{trip.travelers} people</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weather Forecast</Text>
          <View style={styles.weatherCard}>
            <View style={styles.weatherHeader}>
              <Cloud size={28} color="#0ea5e9" />
              <Text style={styles.weatherTemp}>
                {selectedDestination.weather.temperature}°C
              </Text>
            </View>
            <Text style={styles.weatherCondition}>
              {selectedDestination.weather.current}
            </Text>
            <View style={styles.forecastContainer}>
              {selectedDestination.weather.forecast.slice(0, 5).map((day, index) => (
                <View key={index} style={styles.forecastDay}>
                  <Text style={styles.forecastLabel}>Day {index + 1}</Text>
                  <Text style={styles.forecastValue}>{day}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Attractions</Text>
          <View style={styles.attractionsContainer}>
            {selectedDestination.attractions.slice(0, 3).map((attraction) => (
              <View key={attraction.id} style={styles.attractionCard}>
                <Image
                  source={{ uri: attraction.imageUrl }}
                  style={styles.attractionImage}
                  contentFit="cover"
                />
                <View style={styles.attractionInfo}>
                  <Text style={styles.attractionName}>{attraction.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Star size={14} color="#fbbf24" fill="#fbbf24" />
                    <Text style={styles.attractionRating}>{attraction.rating}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Budget Accommodations</Text>
          <View style={styles.accommodationsContainer}>
            {selectedDestination.accommodations.map((accommodation) => (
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
            {selectedDestination.transportOptions.map((transport) => (
              <View key={transport.id} style={styles.transportCard}>
                <View style={styles.transportIcon}>
                  <Train size={24} color="#0ea5e9" />
                </View>
                <View style={styles.transportInfo}>
                  <View style={styles.transportHeader}>
                    <Text style={styles.transportType}>{transport.type}</Text>
                    <Text style={styles.transportPrice}>${transport.price}</Text>
                  </View>
                  <Text style={styles.transportProvider}>{transport.provider}</Text>
                  <Text style={styles.transportDuration}>{transport.duration}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => {
            cancelTrip();
            router.push('/');
          }}
        >
          <XCircle size={20} color="#ef4444" />
          <Text style={styles.cancelButtonText}>Cancel Trip</Text>
        </TouchableOpacity>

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
    height: 280,
  },
  heroOverlay: {
    height: 280,
  },
  heroSafeArea: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  heroContent: {},
  heroTitle: {
    fontSize: 36,
    fontWeight: '800' as const,
    color: '#fff',
    marginBottom: 4,
  },
  heroCountry: {
    fontSize: 18,
    color: '#e0f2fe',
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#0f172a',
    marginBottom: 12,
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    gap: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  detailIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#0f172a',
  },
  weatherCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  weatherTemp: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#0ea5e9',
  },
  weatherCondition: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#0f172a',
    marginBottom: 16,
  },
  forecastContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  forecastDay: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  forecastLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  forecastValue: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: '#0f172a',
  },
  attractionsContainer: {
    gap: 12,
  },
  attractionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    flexDirection: 'row',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  attractionImage: {
    width: 100,
    height: 100,
  },
  attractionInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    gap: 6,
  },
  attractionName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#0f172a',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  attractionRating: {
    fontSize: 14,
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
    flexDirection: 'row',
    gap: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  transportIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  transportInfo: {
    flex: 1,
    gap: 4,
  },
  transportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  },
  transportDuration: {
    fontSize: 13,
    color: '#94a3b8',
  },
  headerGradient: {
    paddingBottom: 24,
  },
  safeArea: {
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#fff',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#0f172a',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 32,
  },
  exploreButton: {
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#fff',
  },
  cancelButton: {
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 2,
    borderColor: '#fee2e2',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ef4444',
  },
});
