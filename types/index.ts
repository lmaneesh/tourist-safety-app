export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  emergencyContact: string;
  emergencyContactName: string;
  nationality: string;
}

export interface WeatherCondition {
  current: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  forecast: string[];
  alertLevel: 'safe' | 'caution' | 'warning' | 'danger';
  alertMessage?: string;
}

export interface TouristAttraction {
  id: string;
  name: string;
  description: string;
  rating: number;
  imageUrl: string;
  category: string;
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'Hotel' | 'Cottage' | 'Hostel' | 'Resort';
  pricePerNight: number;
  rating: number;
  imageUrl: string;
  amenities: string[];
  distance: string;
}

export interface TransportOption {
  id: string;
  type: 'Flight' | 'Train' | 'Bus' | 'Car Rental' | 'Taxi' | 'Ferry';
  provider: string;
  duration: string;
  price: number;
  departure: string;
  arrival: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  imageUrl: string;
  popularityScore: number;
  bestTimeToVisit: string;
  weather: WeatherCondition;
  attractions: TouristAttraction[];
  accommodations: Accommodation[];
  transportOptions: TransportOption[];
}

export interface Trip {
  destinationId: string;
  startDate: string;
  endDate: string;
  travelers: number;
}
