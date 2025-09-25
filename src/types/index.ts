// Core data types for Monastery360

// Geographic coordinates
export interface Coordinates {
  latitude: number;
  longitude: number;
}

// Monastery data structure
export interface Monastery {
  id: string;
  name: string;
  description: string;
  location: Coordinates;
  address: string;
  district: string;
  state: string;
  images: string[];
  panoramaImages: string[];
  foundedYear?: number;
  significance: string;
  architecture: string;
  festivals: string[];
  visitingHours: {
    opening: string;
    closing: string;
    days: string[];
  };
  entryFee?: number;
  facilities: string[];
  nearbyAttractions: string[];
  travelRoute: {
    nearestAirport: string;
    nearestRailway: string;
    roadAccess: string;
  };
  contactInfo?: {
    phone?: string;
    email?: string;
  };
  rating?: number;
  reviewCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

// Cultural events and festivals
export interface CulturalEvent {
  id: string;
  title: string;
  description: string;
  monastery: Monastery;
  startDate: Date;
  endDate: Date;
  category: 'festival' | 'ceremony' | 'teaching' | 'meditation' | 'other';
  images: string[];
  bookingRequired: boolean;
  maxCapacity?: number;
  currentBookings?: number;
  price?: number;
  contactInfo: {
    phone: string;
    email: string;
  };
  requirements?: string[];
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Booking system
export interface Booking {
  id: string;
  eventId?: string;
  serviceId?: string;
  userId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  numberOfGuests: number;
  bookingDate: Date;
  visitDate: Date;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  specialRequests?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Local services (guides, homestays, transport)
export interface LocalService {
  id: string;
  name: string;
  type: 'guide' | 'homestay' | 'transport' | 'package';
  description: string;
  provider: {
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  location: Coordinates;
  images: string[];
  pricing: {
    amount: number;
    unit: 'per_person' | 'per_day' | 'per_group' | 'fixed';
    currency: string;
  };
  availability: {
    available: boolean;
    maxCapacity?: number;
    advanceBookingDays: number;
  };
  features: string[];
  rating?: number;
  reviewCount?: number;
  coverageArea?: string[];
  languages?: string[];
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Digital archive items
export interface ArchiveItem {
  id: string;
  title: string;
  description: string;
  type: 'manuscript' | 'artwork' | 'photograph' | 'document' | 'audio' | 'video';
  monastery: Monastery;
  category: string;
  subcategory?: string;
  period?: string;
  language?: string;
  fileUrl: string;
  thumbnailUrl?: string;
  metadata: {
    author?: string;
    date?: string;
    dimensions?: string;
    material?: string;
    condition?: string;
    culturalSignificance?: string;
  };
  tags: string[];
  isPublic: boolean;
  downloadAllowed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Virtual tour data
export interface VirtualTour {
  id: string;
  monasteryId: string;
  title: string;
  description: string;
  scenes: VirtualTourScene[];
  audioGuide?: {
    languages: string[];
    files: { [language: string]: string };
  };
  duration?: number; // in minutes
  difficulty: 'easy' | 'moderate' | 'challenging';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface VirtualTourScene {
  id: string;
  title: string;
  description: string;
  panoramaUrl: string;
  audioUrl?: string;
  hotspots: Hotspot[];
  initialViewAngle: {
    yaw: number;
    pitch: number;
  };
  order: number;
}

export interface Hotspot {
  id: string;
  type: 'info' | 'navigation' | 'media' | 'link';
  position: {
    yaw: number;
    pitch: number;
  };
  title: string;
  content?: string;
  mediaUrl?: string;
  linkToScene?: string;
  icon?: string;
}

// User data
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'guide' | 'admin';
  preferences: {
    language: string;
    notifications: boolean;
    interests: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

// Search and filters
export interface SearchFilters {
  query?: string;
  district?: string;
  category?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  dateRange?: {
    start: Date;
    end: Date;
  };
  rating?: number;
  features?: string[];
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Navigation and UI
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
}

// Map related types
export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface MapMarker {
  id: string;
  position: Coordinates;
  title: string;
  description: string;
  type: 'monastery' | 'service' | 'event' | 'attraction';
  icon?: string;
  data: Monastery | LocalService | CulturalEvent;
}