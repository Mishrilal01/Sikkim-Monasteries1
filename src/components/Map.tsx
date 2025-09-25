'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Monastery, Coordinates } from '@/types';
import { DEFAULT_MAP_CENTER, MAP_BOUNDS } from '@/lib/constants';

// Fix for default markers in Leaflet with Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
  monasteries: Monastery[];
  center?: Coordinates;
  zoom?: number;
  height?: string;
  onMonasteryClick?: (monastery: Monastery) => void;
  selectedMonasteryId?: string;
}

const Map: React.FC<MapProps> = ({
  monasteries,
  center = DEFAULT_MAP_CENTER,
  zoom = 10,
  height = '400px',
  onMonasteryClick,
  selectedMonasteryId
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current).setView([center.latitude, center.longitude], zoom);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    // Set max bounds to Sikkim region
    map.setMaxBounds([
      [MAP_BOUNDS.south, MAP_BOUNDS.west],
      [MAP_BOUNDS.north, MAP_BOUNDS.east]
    ]);

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [center.latitude, center.longitude, zoom]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach(marker => {
      mapRef.current?.removeLayer(marker);
    });
    markersRef.current = {};

    // Add monastery markers
    monasteries.forEach(monastery => {
      const isSelected = selectedMonasteryId === monastery.id;
      
      // Create custom icon for monasteries
      const monasteryIcon = L.divIcon({
        className: 'monastery-marker',
        html: `
          <div class="relative">
            <div class="w-8 h-8 ${isSelected ? 'bg-orange-600' : 'bg-red-600'} rounded-full shadow-lg flex items-center justify-center transform ${isSelected ? 'scale-125' : ''} transition-all duration-200">
              <svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            ${isSelected ? '<div class="absolute top-0 left-0 w-8 h-8 bg-orange-600 rounded-full animate-ping opacity-75"></div>' : ''}
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([monastery.location.latitude, monastery.location.longitude], {
        icon: monasteryIcon
      }).addTo(mapRef.current!);

      // Add popup
      marker.bindPopup(`
        <div class="monastery-popup">
          <h3 class="font-semibold text-lg mb-2">${monastery.name}</h3>
          <p class="text-gray-600 text-sm mb-3">${monastery.description.substring(0, 100)}...</p>
          <div class="flex items-center justify-between">
            <span class="text-xs text-gray-500">${monastery.district}</span>
            <button class="bg-orange-600 text-white px-3 py-1 rounded text-xs hover:bg-orange-700">
              View Details
            </button>
          </div>
        </div>
      `, {
        maxWidth: 250,
        className: 'monastery-popup-container'
      });

      // Add click handler
      marker.on('click', () => {
        if (onMonasteryClick) {
          onMonasteryClick(monastery);
        }
      });

      markersRef.current[monastery.id] = marker;
    });

    // Fit map to show all monasteries if there are any
    if (monasteries.length > 0) {
      const group = new L.FeatureGroup(Object.values(markersRef.current));
      mapRef.current.fitBounds(group.getBounds().pad(0.1));
    }
  }, [monasteries, onMonasteryClick, selectedMonasteryId]);

  return (
    <div className="relative">
      <div 
        ref={mapContainerRef} 
        style={{ height, width: '100%' }}
        className="rounded-lg border border-gray-200 shadow-sm"
      />
      
      {/* Map Controls */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2 space-y-2">
        <button
          onClick={() => {
            if (mapRef.current && monasteries.length > 0) {
              const group = new L.FeatureGroup(Object.values(markersRef.current));
              mapRef.current.fitBounds(group.getBounds().pad(0.1));
            }
          }}
          className="block w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 hover:text-gray-800 transition-colors"
          title="Fit all monasteries"
        >
          <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        </button>
      </div>

      {/* Loading indicator */}
      {monasteries.length === 0 && (
        <div className="absolute inset-0 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-2"></div>
            <p className="text-gray-600 text-sm">Loading monasteries...</p>
          </div>
        </div>
      )}

      <style jsx global>{`
        .monastery-marker {
          background: transparent;
          border: none;
        }
        
        .monastery-popup-container .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }
        
        .monastery-popup-container .leaflet-popup-tip {
          box-shadow: none;
        }
        
        .monastery-popup h3 {
          margin: 0 0 8px 0;
          font-weight: 600;
          color: #1f2937;
        }
        
        .monastery-popup p {
          margin: 0 0 12px 0;
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
};

export default Map;