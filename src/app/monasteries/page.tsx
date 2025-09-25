'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Map from '@/components/Map';
import { DISTRICTS } from '@/lib/constants';
import type { Monastery, SearchFilters } from '@/types';
import { cn } from '@/lib/utils';

// Mock data for monasteries (in real app, this would come from API)
const mockMonasteries: Monastery[] = [
  {
    id: '1',
    name: 'Rumtek Monastery',
    description: 'The largest monastery in Sikkim, known as the Dharma Chakra Centre. It serves as the main seat of the Karma Kagyu lineage.',
    location: { latitude: 27.3017, longitude: 88.5492 },
    address: 'Rumtek, East Sikkim',
    district: 'East Sikkim',
    state: 'Sikkim',
    images: ['/images/rumtek-1.jpg', '/images/rumtek-2.jpg'],
    panoramaImages: ['/360-panoramas/rumtek.jpg'],
    foundedYear: 1966,
    significance: 'Main seat of Karma Kagyu lineage',
    architecture: 'Traditional Tibetan Buddhist architecture with golden roofs',
    festivals: ['Losar', 'Buddha Purnima', 'Cham Dance'],
    visitingHours: {
      opening: '06:00',
      closing: '18:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    entryFee: 10,
    facilities: ['Parking', 'Restrooms', 'Gift Shop', 'Guided Tours'],
    nearbyAttractions: ['Gangtok', 'Tsomgo Lake', 'Baba Mandir'],
    travelRoute: {
      nearestAirport: 'Bagdogra Airport (124 km)',
      nearestRailway: 'New Jalpaiguri Station (125 km)',
      roadAccess: '24 km from Gangtok via NH10'
    },
    contactInfo: {
      phone: '+91-3592-252000',
      email: 'rumtek@monastery.org'
    },
    rating: 4.7,
    reviewCount: 245,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    name: 'Enchey Monastery',
    description: 'One of the most important monasteries in Gangtok, built on a site blessed by Lama Druptob Karpo.',
    location: { latitude: 27.3389, longitude: 88.6065 },
    address: 'Enchey Hill, Gangtok',
    district: 'East Sikkim',
    state: 'Sikkim',
    images: ['/images/enchey-1.jpg', '/images/enchey-2.jpg'],
    panoramaImages: ['/360-panoramas/enchey.jpg'],
    foundedYear: 1909,
    significance: 'Important Nyingma monastery in Gangtok',
    architecture: 'Traditional Tibetan style with Chinese architectural influences',
    festivals: ['Chaam Dance', 'Losar', 'Saga Dawa'],
    visitingHours: {
      opening: '05:00',
      closing: '19:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    facilities: ['Parking', 'Meditation Hall', 'Library'],
    nearbyAttractions: ['Gangtok City Center', 'MG Marg', 'Hanuman Tok'],
    travelRoute: {
      nearestAirport: 'Bagdogra Airport (120 km)',
      nearestRailway: 'New Jalpaiguri Station (120 km)',
      roadAccess: '3 km from Gangtok city center'
    },
    rating: 4.5,
    reviewCount: 189,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    name: 'Pemayangtse Monastery',
    description: 'One of the oldest and most significant monasteries in Sikkim, representing the perfect sublime lotus.',
    location: { latitude: 27.2131, longitude: 88.2275 },
    address: 'Pelling, West Sikkim',
    district: 'West Sikkim',
    state: 'Sikkim',
    images: ['/images/pemayangtse-1.jpg', '/images/pemayangtse-2.jpg'],
    panoramaImages: ['/360-panoramas/pemayangtse.jpg'],
    foundedYear: 1705,
    significance: 'Second oldest monastery in Sikkim, head monastery of Nyingma order',
    architecture: 'Three-storied structure representing the celestial abode of Guru Rinpoche',
    festivals: ['Chaang Lo', 'Loosong', 'Drupka Teshi'],
    visitingHours: {
      opening: '07:00',
      closing: '17:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    entryFee: 5,
    facilities: ['Museum', 'Parking', 'Restrooms', 'Viewpoint'],
    nearbyAttractions: ['Pelling Skywalk', 'Kanchenjunga Falls', 'Rabdentse Ruins'],
    travelRoute: {
      nearestAirport: 'Bagdogra Airport (140 km)',
      nearestRailway: 'New Jalpaiguri Station (145 km)',
      roadAccess: '2 km from Pelling town'
    },
    rating: 4.8,
    reviewCount: 312,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Filter and Search Components
const FilterSection = ({ 
  filters, 
  onFiltersChange 
}: { 
  filters: SearchFilters; 
  onFiltersChange: (filters: SearchFilters) => void; 
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="font-semibold text-lg mb-4">Filter Monasteries</h3>
      
      {/* Search */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
        <input
          type="text"
          placeholder="Search by name or description..."
          value={filters.query || ''}
          onChange={(e) => onFiltersChange({ ...filters, query: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
      </div>

      {/* District Filter */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
        <select
          value={filters.district || ''}
          onChange={(e) => onFiltersChange({ ...filters, district: e.target.value || undefined })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        >
          <option value="">All Districts</option>
          {DISTRICTS.map(district => (
            <option key={district} value={district}>{district}</option>
          ))}
        </select>
      </div>

      {/* Rating Filter */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
        <select
          value={filters.rating || ''}
          onChange={(e) => onFiltersChange({ ...filters, rating: e.target.value ? Number(e.target.value) : undefined })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        >
          <option value="">Any Rating</option>
          <option value="4.5">4.5+ Stars</option>
          <option value="4.0">4.0+ Stars</option>
          <option value="3.5">3.5+ Stars</option>
          <option value="3.0">3.0+ Stars</option>
        </select>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => onFiltersChange({})}
        className="w-full px-4 py-2 text-sm text-orange-600 border border-orange-600 rounded-md hover:bg-orange-50 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );
};

// Monastery Card Component
const MonasteryCard = ({ 
  monastery, 
  isSelected, 
  onClick 
}: { 
  monastery: Monastery; 
  isSelected: boolean; 
  onClick: () => void; 
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className={cn(
        "bg-white rounded-lg shadow-sm border-2 transition-all duration-300 cursor-pointer overflow-hidden",
        isSelected ? "border-orange-500 shadow-lg" : "border-gray-200 hover:border-gray-300 hover:shadow-md"
      )}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-48 bg-gray-200">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-sm font-medium">
          ⭐ {monastery.rating}
        </div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="font-semibold text-lg">{monastery.name}</h3>
          <p className="text-sm opacity-90">{monastery.district}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {monastery.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {monastery.address}
          </div>
          
          {monastery.foundedYear && (
            <div className="flex items-center text-sm text-gray-500">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Founded in {monastery.foundedYear}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500">{monastery.reviewCount} reviews</span>
          </div>
          
          <div className="flex space-x-2">
            <Link
              href={`/virtual-tour/${monastery.id}`}
              className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full hover:bg-purple-200 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              360° Tour
            </Link>
            <Link
              href={`/monasteries/${monastery.id}`}
              className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full hover:bg-orange-200 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function MonasteriesPage() {
  const [monasteries, setMonasteries] = useState<Monastery[]>(mockMonasteries);
  const [filteredMonasteries, setFilteredMonasteries] = useState<Monastery[]>(mockMonasteries);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [selectedMonasteryId, setSelectedMonasteryId] = useState<string | undefined>();
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  // Filter monasteries based on current filters
  useEffect(() => {
    let filtered = [...monasteries];

    if (filters.query) {
      const query = filters.query.toLowerCase();
      filtered = filtered.filter(monastery =>
        monastery.name.toLowerCase().includes(query) ||
        monastery.description.toLowerCase().includes(query) ||
        monastery.significance.toLowerCase().includes(query)
      );
    }

    if (filters.district) {
      filtered = filtered.filter(monastery => monastery.district === filters.district);
    }

    if (filters.rating) {
      filtered = filtered.filter(monastery => (monastery.rating || 0) >= filters.rating!);
    }

    setFilteredMonasteries(filtered);
  }, [monasteries, filters]);

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Monasteries of Sikkim</h1>
              <p className="text-gray-600 mt-2">
                Discover {filteredMonasteries.length} sacred spaces across the beautiful state of Sikkim
              </p>
            </div>
            
            {/* View Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  viewMode === 'grid' 
                    ? "bg-white text-gray-900 shadow-sm" 
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                Grid View
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  viewMode === 'map' 
                    ? "bg-white text-gray-900 shadow-sm" 
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                Map View
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <FilterSection filters={filters} onFiltersChange={setFilters} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {viewMode === 'grid' ? (
              /* Grid View */
              <>
                <div className="flex items-center justify-between mb-6">
                  <p className="text-gray-600">
                    Showing {filteredMonasteries.length} of {monasteries.length} monasteries
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredMonasteries.map((monastery) => (
                    <MonasteryCard
                      key={monastery.id}
                      monastery={monastery}
                      isSelected={selectedMonasteryId === monastery.id}
                      onClick={() => setSelectedMonasteryId(monastery.id)}
                    />
                  ))}
                </div>

                {filteredMonasteries.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                      <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.007-5.824-2.696" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No monasteries found</h3>
                    <p className="text-gray-500">Try adjusting your filters to see more results.</p>
                  </div>
                )}
              </>
            ) : (
              /* Map View */
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <p className="text-gray-600">
                    Map showing {filteredMonasteries.length} monasteries
                  </p>
                </div>

                <Map
                  monasteries={filteredMonasteries}
                  height="600px"
                  onMonasteryClick={(monastery) => setSelectedMonasteryId(monastery.id)}
                  selectedMonasteryId={selectedMonasteryId}
                />

                {/* Selected Monastery Details */}
                {selectedMonasteryId && (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    {(() => {
                      const monastery = filteredMonasteries.find(m => m.id === selectedMonasteryId);
                      if (!monastery) return null;
                      
                      return (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{monastery.name}</h3>
                            <p className="text-gray-600 mb-4">{monastery.description}</p>
                            
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center text-gray-500">
                                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                </svg>
                                {monastery.address}
                              </div>
                              {monastery.foundedYear && (
                                <div className="flex items-center text-gray-500">
                                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                  </svg>
                                  Founded in {monastery.foundedYear}
                                </div>
                              )}
                              <div className="flex items-center text-gray-500">
                                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                                {monastery.rating} ({monastery.reviewCount} reviews)
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col justify-end">
                            <div className="space-y-3">
                              <Link
                                href={`/virtual-tour/${monastery.id}`}
                                className="block w-full px-4 py-2 bg-purple-600 text-white text-center rounded-md hover:bg-purple-700 transition-colors"
                              >
                                Start 360° Virtual Tour
                              </Link>
                              <Link
                                href={`/monasteries/${monastery.id}`}
                                className="block w-full px-4 py-2 bg-orange-600 text-white text-center rounded-md hover:bg-orange-700 transition-colors"
                              >
                                View Full Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}