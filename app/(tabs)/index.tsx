import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertTriangle, Phone, MapPin, Cloud, Droplets, Wind } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useTrip } from '@/contexts/TripPlannerContext';
import { useUserProfile } from '@/contexts/UserProfileContext';

export default function HomeScreen() {
  const { selectedDestination } = useTrip();
  const { profile } = useUserProfile();

  const handleSOS = () => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
    Alert.alert(
      'Emergency SOS',
      'Call emergency services?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Call Police',
          onPress: () => {
            if (Platform.OS === 'web') {
              window.open('tel:911');
            } else {
              Linking.openURL('tel:911');
            }
          },
        },
        {
          text: 'Call Rescue',
          onPress: () => {
            if (Platform.OS === 'web') {
              window.open('tel:112');
            } else {
              Linking.openURL('tel:112');
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  const weather = selectedDestination?.weather;
  const alertColors = {
    safe: '#10b981',
    caution: '#f59e0b',
    warning: '#ef4444',
    danger: '#dc2626',
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0ea5e9', '#06b6d4', '#14b8a6']}
        style={styles.headerGradient}
      >
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>
                {profile ? `Hello, ${profile.name.split(' ')[0]}!` : 'Welcome!'}
              </Text>
              <Text style={styles.subtitle}>Stay safe on your journey</Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.sosButton}
          onPress={handleSOS}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#ef4444', '#dc2626']}
            style={styles.sosGradient}
          >
            <AlertTriangle size={32} color="#fff" />
            <Text style={styles.sosText}>EMERGENCY SOS</Text>
            <Text style={styles.sosSubtext}>Tap to call for help</Text>
          </LinearGradient>
        </TouchableOpacity>

        {weather && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Weather Alert</Text>
            <View
              style={[
                styles.weatherCard,
                { borderLeftColor: alertColors[weather.alertLevel] },
              ]}
            >
              <View style={styles.weatherHeader}>
                <View style={styles.weatherInfo}>
                  <Cloud size={28} color="#0ea5e9" />
                  <Text style={styles.weatherCurrent}>{weather.current}</Text>
                </View>
                <Text style={styles.temperature}>{weather.temperature}°C</Text>
              </View>

              <View style={styles.weatherDetails}>
                <View style={styles.weatherDetail}>
                  <Droplets size={18} color="#64748b" />
                  <Text style={styles.weatherDetailText}>{weather.humidity}%</Text>
                </View>
                <View style={styles.weatherDetail}>
                  <Wind size={18} color="#64748b" />
                  <Text style={styles.weatherDetailText}>{weather.windSpeed} km/h</Text>
                </View>
              </View>

              {weather.alertMessage && (
                <View
                  style={[
                    styles.alertBadge,
                    { backgroundColor: alertColors[weather.alertLevel] + '20' },
                  ]}
                >
                  <AlertTriangle
                    size={16}
                    color={alertColors[weather.alertLevel]}
                  />
                  <Text
                    style={[
                      styles.alertText,
                      { color: alertColors[weather.alertLevel] },
                    ]}
                  >
                    {weather.alertMessage}
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {selectedDestination && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Current Destination</Text>
            <View style={styles.destinationCard}>
              <MapPin size={24} color="#0ea5e9" />
              <View style={styles.destinationInfo}>
                <Text style={styles.destinationName}>{selectedDestination.name}</Text>
                <Text style={styles.destinationCountry}>{selectedDestination.country}</Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          <View style={styles.tipsContainer}>
            <View style={styles.tip}>
              <Text style={styles.tipEmoji}>🚨</Text>
              <Text style={styles.tipText}>Save local emergency numbers</Text>
            </View>
            <View style={styles.tip}>
              <Text style={styles.tipEmoji}>📱</Text>
              <Text style={styles.tipText}>Keep your phone charged</Text>
            </View>
            <View style={styles.tip}>
              <Text style={styles.tipEmoji}>🗺️</Text>
              <Text style={styles.tipText}>Share your location with family</Text>
            </View>
            <View style={styles.tip}>
              <Text style={styles.tipEmoji}>💼</Text>
              <Text style={styles.tipText}>Keep important documents safe</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          <View style={styles.contactsContainer}>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={() => {
                if (Platform.OS === 'web') {
                  window.open('tel:911');
                } else {
                  Linking.openURL('tel:911');
                }
              }}
            >
              <Phone size={20} color="#0ea5e9" />
              <Text style={styles.contactText}>Police: 911</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={() => {
                if (Platform.OS === 'web') {
                  window.open('tel:112');
                } else {
                  Linking.openURL('tel:112');
                }
              }}
            >
              <Phone size={20} color="#0ea5e9" />
              <Text style={styles.contactText}>Rescue: 112</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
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
  greeting: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0f2fe',
  },
  content: {
    flex: 1,
  },
  sosButton: {
    margin: 20,
    marginTop: -40,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  sosGradient: {
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  sosText: {
    fontSize: 24,
    fontWeight: '800' as const,
    color: '#fff',
    letterSpacing: 1,
  },
  sosSubtext: {
    fontSize: 14,
    color: '#fee2e2',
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
  alertBadge: {
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  alertText: {
    fontSize: 14,
    fontWeight: '600' as const,
    flex: 1,
  },
  destinationCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  destinationInfo: {
    flex: 1,
  },
  destinationName: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#0f172a',
    marginBottom: 4,
  },
  destinationCountry: {
    fontSize: 14,
    color: '#64748b',
  },
  tipsContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    gap: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tipEmoji: {
    fontSize: 24,
  },
  tipText: {
    fontSize: 15,
    color: '#475569',
    flex: 1,
  },
  contactsContainer: {
    gap: 12,
  },
  contactButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  contactText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#0f172a',
  },
});
