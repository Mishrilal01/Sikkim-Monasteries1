// Application constants for Monastery360

export const APP_CONFIG = {
  name: 'Monastery360',
  description: 'Experience the Monasteries of Sikkim',
  version: '1.0.0',
  contact: {
    email: 'info@monastery360.com',
    phone: '+91-XXXX-XXXX-XX'
  }
};

// Sikkim districts
export const DISTRICTS = [
  'East Sikkim',
  'West Sikkim',
  'North Sikkim',
  'South Sikkim'
] as const;

// Major monasteries in Sikkim
export const MAJOR_MONASTERIES = [
  'Rumtek Monastery',
  'Enchey Monastery',
  'Gangtok Monastery',
  'Pemayangtse Monastery',
  'Tashiding Monastery',
  'Dubdi Monastery',
  'Phensang Monastery',
  'Ralang Monastery',
  'Phodong Monastery',
  'Labrang Monastery'
] as const;

// Event categories
export const EVENT_CATEGORIES = [
  'festival',
  'ceremony',
  'teaching',
  'meditation',
  'other'
] as const;

// Service types
export const SERVICE_TYPES = [
  'guide',
  'homestay',
  'transport',
  'package'
] as const;

// Archive item types
export const ARCHIVE_TYPES = [
  'manuscript',
  'artwork',
  'photograph',
  'document',
  'audio',
  'video'
] as const;

// Default map coordinates (Sikkim center)
export const DEFAULT_MAP_CENTER = {
  latitude: 27.533,
  longitude: 88.5122
};

export const MAP_BOUNDS = {
  north: 28.1356,
  south: 27.0444,
  east: 88.9414,
  west: 88.0583
};

// Languages supported
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'ne', name: 'Nepali', native: 'नेपाली' },
  { code: 'bo', name: 'Tibetan', native: 'བོད་ཡིག' }
] as const;

// API endpoints
export const API_ENDPOINTS = {
  monasteries: '/api/monasteries',
  events: '/api/events',
  bookings: '/api/bookings',
  services: '/api/services',
  archive: '/api/archive',
  virtualTours: '/api/virtual-tours',
  auth: '/api/auth',
  search: '/api/search'
} as const;

// Image optimization settings
export const IMAGE_SIZES = {
  thumbnail: { width: 300, height: 200 },
  card: { width: 600, height: 400 },
  hero: { width: 1920, height: 1080 },
  panorama: { width: 4096, height: 2048 }
} as const;

// Pagination defaults
export const PAGINATION = {
  defaultLimit: 12,
  maxLimit: 50,
  defaultPage: 1
} as const;

// Rating system
export const RATING = {
  min: 1,
  max: 5,
  default: 0
} as const;

// Booking statuses
export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed'
} as const;

// Payment statuses
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  REFUNDED: 'refunded'
} as const;

// Tour difficulty levels
export const TOUR_DIFFICULTY = {
  EASY: 'easy',
  MODERATE: 'moderate',
  CHALLENGING: 'challenging'
} as const;

// Hotspot types
export const HOTSPOT_TYPES = {
  INFO: 'info',
  NAVIGATION: 'navigation',
  MEDIA: 'media',
  LINK: 'link'
} as const;

// User roles
export const USER_ROLES = {
  USER: 'user',
  GUIDE: 'guide',
  ADMIN: 'admin'
} as const;

// Cultural festivals (major ones in Sikkim)
export const MAJOR_FESTIVALS = [
  'Losar',
  'Buddha Purnima',
  'Saga Dawa',
  'Drupka Teshi',
  'Phang Lhabsol',
  'Dasain',
  'Tihar',
  'Maghe Sankranti',
  'Loosong',
  'Namsoong'
] as const;

// Navigation menu items
export const NAV_ITEMS = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Monasteries', href: '/monasteries', icon: 'map' },
  { label: 'Virtual Tours', href: '/virtual-tour', icon: 'view-360' },
  { label: 'Cultural Calendar', href: '/cultural-calendar', icon: 'calendar' },
  { label: 'Digital Archive', href: '/archive', icon: 'archive' },
  { label: 'Services', href: '/services', icon: 'concierge-bell' }
] as const;

// Footer links
export const FOOTER_LINKS = {
  explore: [
    { label: 'All Monasteries', href: '/monasteries' },
    { label: 'Virtual Tours', href: '/virtual-tour' },
    { label: 'Cultural Events', href: '/cultural-calendar' },
    { label: 'Digital Archive', href: '/archive' }
  ],
  services: [
    { label: 'Tour Guides', href: '/services?type=guide' },
    { label: 'Homestays', href: '/services?type=homestay' },
    { label: 'Transport', href: '/services?type=transport' },
    { label: 'Travel Packages', href: '/services?type=package' }
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' }
  ]
} as const;

// Social media links
export const SOCIAL_LINKS = [
  { platform: 'Facebook', url: 'https://facebook.com/monastery360', icon: 'facebook' },
  { platform: 'Instagram', url: 'https://instagram.com/monastery360', icon: 'instagram' },
  { platform: 'Twitter', url: 'https://twitter.com/monastery360', icon: 'twitter' },
  { platform: 'YouTube', url: 'https://youtube.com/monastery360', icon: 'youtube' }
] as const;

// Error messages
export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  NOT_FOUND: 'The requested resource was not found.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  VALIDATION: 'Please check your input and try again.',
  BOOKING_FULL: 'This event is fully booked.',
  BOOKING_CLOSED: 'Booking is closed for this event.'
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  BOOKING_CREATED: 'Your booking has been confirmed!',
  BOOKING_CANCELLED: 'Your booking has been cancelled.',
  PROFILE_UPDATED: 'Your profile has been updated.',
  MESSAGE_SENT: 'Your message has been sent successfully.'
} as const;