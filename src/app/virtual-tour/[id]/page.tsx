'use client';

import { useState, useEffect, Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Monastery } from '@/types';

// Mock function to get monastery by ID
const getMonasteryById = async (id: string): Promise<Monastery | null> => {
  // Mock data
  const mockMonastery = {
    id: '1',
    name: 'Rumtek Monastery',
    description: 'The largest monastery in Sikkim, known as the Dharma Chakra Centre.',
    location: { latitude: 27.3017, longitude: 88.5492 },
    address: 'Rumtek, East Sikkim',
    district: 'East Sikkim',
    state: 'Sikkim',
    images: ['/images/rumtek-1.jpg', '/images/rumtek-2.jpg'],
    panoramaImages: ['/360-panoramas/rumtek-main-hall.jpg', '/360-panoramas/rumtek-courtyard.jpg'],
    foundedYear: 1966,
    significance: 'Main seat of Karma Kagyu lineage',
    architecture: 'Traditional Tibetan Buddhist architecture',
    festivals: ['Losar', 'Buddha Purnima'],
    visitingHours: {
      opening: '06:00',
      closing: '18:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    entryFee: 10,
    facilities: ['Parking', 'Restrooms', 'Gift Shop'],
    nearbyAttractions: ['Gangtok (24 km)'],
    travelRoute: {
      nearestAirport: 'Bagdogra Airport (124 km)',
      nearestRailway: 'New Jalpaiguri Station (125 km)',
      roadAccess: '24 km from Gangtok'
    },
    contactInfo: {
      phone: '+91-3592-252000',
      email: 'rumtek@monastery.org'
    },
    rating: 4.7,
    reviewCount: 245,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  return id === '1' ? mockMonastery : null;
};

interface VirtualTourScene {
  id: string;
  name: string;
  description: string;
  panoramaImage: string;
  hotspots: Array<{
    id: string;
    position: [number, number, number];
    title: string;
    description: string;
    targetScene?: string;
  }>;
}

// Mock 360 scenes data
const mockScenes: VirtualTourScene[] = [
  {
    id: 'main-hall',
    name: 'Main Prayer Hall',
    description: 'The magnificent main prayer hall with golden Buddha statue and traditional murals.',
    panoramaImage: '/360-panoramas/rumtek-main-hall.jpg',
    hotspots: [
      {
        id: 'altar',
        position: [0, 0, -5],
        title: 'Golden Buddha Statue',
        description: 'The centerpiece of the monastery - a magnificent golden Buddha statue surrounded by offerings and prayer flags.'
      },
      {
        id: 'exit-courtyard',
        position: [5, 0, 0],
        title: 'Exit to Courtyard',
        description: 'Step outside to the peaceful monastery courtyard.',
        targetScene: 'courtyard'
      }
    ]
  },
  {
    id: 'courtyard',
    name: 'Monastery Courtyard',
    description: 'The serene courtyard where monks gather for ceremonies and daily activities.',
    panoramaImage: '/360-panoramas/rumtek-courtyard.jpg',
    hotspots: [
      {
        id: 'main-entrance',
        position: [-3, 0, 2],
        title: 'Main Entrance',
        description: 'The traditional entrance to the monastery with intricate Tibetan architectural details.'
      },
      {
        id: 'enter-hall',
        position: [0, 0, 5],
        title: 'Enter Main Hall',
        description: 'Enter the main prayer hall for a spiritual experience.',
        targetScene: 'main-hall'
      }
    ]
  }
];

// Panorama Sphere Component
function PanoramaSphere({ imageUrl }: { imageUrl: string }) {
  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial>
        <Html>
          <div 
            style={{
              width: '100px',
              height: '100px',
              background: 'linear-gradient(45deg, #f59e0b, #dc2626)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '12px',
              textAlign: 'center'
            }}
          >
            360° View
          </div>
        </Html>
      </meshBasicMaterial>
    </mesh>
  );
}

// Hotspot Component
function Hotspot({ 
  position, 
  title, 
  description, 
  onClick,
  isActive 
}: { 
  position: [number, number, number];
  title: string;
  description: string;
  onClick: () => void;
  isActive: boolean;
}) {
  return (
    <mesh position={position} onClick={onClick}>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshBasicMaterial color={isActive ? "#dc2626" : "#f59e0b"} />
      <Html distanceFactor={10}>
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg min-w-[200px] pointer-events-none">
          <h4 className="font-semibold text-gray-900">{title}</h4>
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        </div>
      </Html>
    </mesh>
  );
}

// Virtual Tour Scene Component
function VirtualTourScene({ 
  scene, 
  onHotspotClick, 
  selectedHotspot 
}: { 
  scene: VirtualTourScene;
  onHotspotClick: (hotspot: any) => void;
  selectedHotspot: string | null;
}) {
  return (
    <>
      <PanoramaSphere imageUrl={scene.panoramaImage} />
      {scene.hotspots.map((hotspot) => (
        <Hotspot
          key={hotspot.id}
          position={hotspot.position}
          title={hotspot.title}
          description={hotspot.description}
          onClick={() => onHotspotClick(hotspot)}
          isActive={selectedHotspot === hotspot.id}
        />
      ))}
    </>
  );
}

export default function VirtualTourPage() {
  const params = useParams();
  const [monastery, setMonastery] = useState<Monastery | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentScene, setCurrentScene] = useState<VirtualTourScene>(mockScenes[0]);
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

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

  const handleHotspotClick = (hotspot: any) => {
    setSelectedHotspot(hotspot.id);
    
    if (hotspot.targetScene) {
      const targetScene = mockScenes.find(scene => scene.id === hotspot.targetScene);
      if (targetScene) {
        setCurrentScene(targetScene);
        setSelectedHotspot(null);
      }
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p>Loading virtual tour...</p>
        </div>
      </div>
    );
  }

  if (!monastery) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Virtual Tour Not Available</h2>
          <Link
            href="/monasteries"
            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors"
          >
            Back to Monasteries
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative">
      {/* Navigation Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-black/50 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <Link
              href={`/monasteries/${monastery.id}`}
              className="text-white hover:text-orange-400 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-white font-semibold">{monastery.name}</h1>
              <p className="text-gray-300 text-sm">Virtual Tour - {currentScene.name}</p>
            </div>
          </div>
          
          <button
            onClick={toggleFullscreen}
            className="text-white hover:text-orange-400 transition-colors p-2"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        </div>
      </div>

      {/* 3D Virtual Tour */}
      <div className="h-screen">
        <Canvas
          camera={{ position: [0, 0, 0.1], fov: 75 }}
          onCreated={({ gl }) => {
            gl.setSize(window.innerWidth, window.innerHeight);
          }}
        >
          <Suspense fallback={
            <Html center>
              <div className="text-white text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-2"></div>
                <p>Loading scene...</p>
              </div>
            </Html>
          }>
            <VirtualTourScene
              scene={currentScene}
              onHotspotClick={handleHotspotClick}
              selectedHotspot={selectedHotspot}
            />
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              enableDamping={true}
              dampingFactor={0.1}
              rotateSpeed={-0.5}
              minDistance={0.1}
              maxDistance={10}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Scene Navigation */}
      <div className="absolute bottom-4 left-4 right-4 z-20">
        <div className="flex justify-center space-x-2 mb-4">
          {mockScenes.map((scene) => (
            <button
              key={scene.id}
              onClick={() => {
                setCurrentScene(scene);
                setSelectedHotspot(null);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                currentScene.id === scene.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {scene.name}
            </button>
          ))}
        </div>

        {/* Scene Info */}
        <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4 text-white max-w-md mx-auto">
          <h3 className="font-semibold mb-1">{currentScene.name}</h3>
          <p className="text-sm text-gray-300">{currentScene.description}</p>
        </div>
      </div>

      {/* Controls Help */}
      <div className="absolute top-20 right-4 z-20 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white text-xs">
        <h4 className="font-semibold mb-2">Controls</h4>
        <div className="space-y-1">
          <p>🖱️ Drag to look around</p>
          <p>🔍 Scroll to zoom</p>
          <p>👆 Click hotspots to explore</p>
        </div>
      </div>
    </div>
  );
}