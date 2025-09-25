'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Map from '@/components/Map';
import type { Monastery } from '@/types';
import { formatCurrency, formatTime } from '@/lib/utils';

// Mock function to get monastery by ID (in real app, this would be an API call)
const getMonasteryById = async (id: string): Promise<Monastery | null> => {
  // Mock data - same as in the listing page
  const mockMonasteries = [
    {
      id: '1',
      name: 'Rumtek Monastery',
      description: 'The largest monastery in Sikkim, known as the Dharma Chakra Centre. It serves as the main seat of the Karma Kagyu lineage and houses precious relics, including ancient manuscripts, thangkas, and ritual objects. The monastery complex includes the main temple, monks\' quarters, and a golden stupa.',
      location: { latitude: 27.3017, longitude: 88.5492 },
      address: 'Rumtek, East Sikkim',
      district: 'East Sikkim',
      state: 'Sikkim',
      images: ['/images/rumtek-1.jpg', '/images/rumtek-2.jpg', '/images/rumtek-3.jpg'],
      panoramaImages: ['/360-panoramas/rumtek.jpg'],
      foundedYear: 1966,
      significance: 'Main seat of Karma Kagyu lineage, replica of Tsurphu Monastery in Tibet',
      architecture: 'Traditional Tibetan Buddhist architecture with golden roofs, intricate woodwork, and colorful murals',
      festivals: ['Losar (Tibetan New Year)', 'Buddha Purnima', 'Cham Dance Festival', 'Saga Dawa'],
      visitingHours: {
        opening: '06:00',
        closing: '18:00',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
      },
      entryFee: 10,
      facilities: ['Parking', 'Restrooms', 'Gift Shop', 'Guided Tours', 'Photography Allowed', 'Meditation Hall'],
      nearbyAttractions: ['Gangtok (24 km)', 'Tsomgo Lake (35 km)', 'Baba Mandir (40 km)', 'Nathula Pass (55 km)'],
      travelRoute: {
        nearestAirport: 'Bagdogra Airport (124 km)',
        nearestRailway: 'New Jalpaiguri Station (125 km)',
        roadAccess: '24 km from Gangtok via NH10, well-connected by road'
      },
      contactInfo: {
        phone: '+91-3592-252000',
        email: 'rumtek@monastery.org'
      },
      rating: 4.7,
      reviewCount: 245,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  return mockMonasteries.find(m => m.id === id) || null;
};

export default function MonasteryDetailPage() {
  const params = useParams();
  const [monastery, setMonastery] = useState<Monastery | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'gallery' | 'visit' | 'nearby'>('overview');

  useEffect(() => {
    const fetchMonastery = async () => {
      if (params.id) {
        const data = await getMonasteryById(params.id as string);
        setMonastery(data);
      }
      setLoading(false);
    };

    fetchMonastery();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-16 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading monastery details...</p>
        </div>
      </div>
    );
  }

  if (!monastery) {
    return (
      <div className="min-h-screen pt-16 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.007-5.824-2.696" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Monastery Not Found</h2>
          <p className="text-gray-600 mb-6">The monastery you're looking for doesn't exist or has been moved.</p>
          <Link
            href="/monasteries"
            className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Back to Monasteries
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between">
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">{monastery.name}</h1>
                <p className="text-xl text-gray-200 mb-4">{monastery.address}</p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                    <span className="font-semibold">{monastery.rating}</span>
                    <span className="text-gray-300 ml-1">({monastery.reviewCount} reviews)</span>
                  </div>
                  {monastery.foundedYear && (
                    <div className="text-gray-300">
                      • Founded in {monastery.foundedYear}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Link
                  href={`/virtual-tour/${monastery.id}`}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span>360° Virtual Tour</span>
                </Link>
                <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'visit', label: 'Plan Visit' },
              { id: 'nearby', label: 'Nearby' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Monastery</h2>
                <p className="text-gray-700 leading-relaxed mb-6">{monastery.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Significance</h3>
                    <p className="text-gray-600 text-sm">{monastery.significance}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Architecture</h3>
                    <p className="text-gray-600 text-sm">{monastery.architecture}</p>
                  </div>
                </div>
              </motion.div>

              {/* Festivals */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Festivals & Events</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {monastery.festivals.map((festival, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-gray-800 font-medium">{festival}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Facilities */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Facilities Available</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {monastery.facilities.map((facility, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Visit Information */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Visit Information</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Visiting Hours</label>
                    <p className="text-gray-900">
                      {formatTime(new Date(`2024-01-01T${monastery.visitingHours.opening}`))} - 
                      {formatTime(new Date(`2024-01-01T${monastery.visitingHours.closing}`))}
                    </p>
                    <p className="text-xs text-gray-500">Open daily</p>
                  </div>

                  {monastery.entryFee && (
                    <div>
                      <label className="text-sm font-medium text-gray-700">Entry Fee</label>
                      <p className="text-gray-900">{formatCurrency(monastery.entryFee)}</p>
                    </div>
                  )}

                  {monastery.contactInfo && (
                    <div>
                      <label className="text-sm font-medium text-gray-700">Contact</label>
                      {monastery.contactInfo.phone && (
                        <p className="text-gray-900">{monastery.contactInfo.phone}</p>
                      )}
                      {monastery.contactInfo.email && (
                        <p className="text-gray-600 text-sm">{monastery.contactInfo.email}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Location Map */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Location</h3>
                <Map
                  monasteries={[monastery]}
                  center={monastery.location}
                  zoom={14}
                  height="200px"
                />
                <p className="text-sm text-gray-600 mt-3">{monastery.address}</p>
              </div>

              {/* Travel Information */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-4">How to Reach</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <label className="font-medium text-gray-700">By Air</label>
                    <p className="text-gray-600">{monastery.travelRoute.nearestAirport}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-700">By Train</label>
                    <p className="text-gray-600">{monastery.travelRoute.nearestRailway}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-700">By Road</label>
                    <p className="text-gray-600">{monastery.travelRoute.roadAccess}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Photo Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {monastery.images.map((image, index) => (
                <div key={index} className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden bg-gray-200">
                  <div className="w-full h-48 bg-gradient-to-br from-orange-200 to-red-200 flex items-center justify-center text-gray-500">
                    Image {index + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'visit' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Plan Your Visit</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-4">Best Time to Visit</h3>
                <p className="text-gray-600 mb-4">
                  The best time to visit Sikkim monasteries is during spring (March-May) and autumn (October-December) 
                  when the weather is pleasant and clear mountain views are possible.
                </p>
                
                <h3 className="font-semibold text-lg text-gray-900 mb-4">What to Expect</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></div>
                    <span>Peaceful atmosphere for meditation and reflection</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></div>
                    <span>Beautiful traditional Tibetan architecture</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></div>
                    <span>Opportunity to witness daily prayers and rituals</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></div>
                    <span>Stunning views of the Himalayan landscape</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-4">Visitor Guidelines</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                    <span>Dress modestly and remove shoes before entering temples</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                    <span>Maintain silence and respect ongoing prayers</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                    <span>Photography may be restricted in certain areas</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                    <span>Don't touch religious artifacts or statues</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'nearby' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Nearby Attractions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {monastery.nearbyAttractions.map((attraction, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-800">{attraction}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}