import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { Trip, Destination } from '@/types';
import { mockDestinations } from '@/mocks/destinations';

const TRIP_KEY = '@tourist_safety_trip';

export const [TripPlannerProvider, useTrip] = createContextHook(() => {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  const tripQuery = useQuery({
    queryKey: ['trip'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(TRIP_KEY);
      return stored ? JSON.parse(stored) : null;
    },
  });

  const saveTripMutation = useMutation({
    mutationFn: async (newTrip: Trip | null) => {
      if (newTrip) {
        await AsyncStorage.setItem(TRIP_KEY, JSON.stringify(newTrip));
      } else {
        await AsyncStorage.removeItem(TRIP_KEY);
      }
      return newTrip;
    },
    onSuccess: (data) => {
      setTrip(data);
      if (data) {
        const destination = mockDestinations.find((d) => d.id === data.destinationId);
        setSelectedDestination(destination || null);
      } else {
        setSelectedDestination(null);
      }
    },
  });

  useEffect(() => {
    if (tripQuery.data) {
      setTrip(tripQuery.data);
      const destination = mockDestinations.find((d) => d.id === tripQuery.data.destinationId);
      setSelectedDestination(destination || null);
    }
  }, [tripQuery.data]);

  return {
    trip,
    selectedDestination,
    isLoading: tripQuery.isLoading,
    planTrip: (newTrip: Trip) => saveTripMutation.mutate(newTrip),
    cancelTrip: () => saveTripMutation.mutate(null),
    isSaving: saveTripMutation.isPending,
  };
});
