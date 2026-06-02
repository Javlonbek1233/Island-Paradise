/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Villa {
  id: string;
  name: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  pricePerNight: number;
  amenities: string[];
  image: string;
  description: string;
}

export interface Yacht {
  id: string;
  name: string;
  length: number; // in feet
  speed: number;  // in knots
  pricePerDay: number;
  capacity: number;
  image: string;
  description: string;
  amenities: string[];
}

export interface Package {
  id: string;
  name: string;
  description: string;
  price: number; // flat luxury rate or per-person
  duration: string;
  icon: string;
}

export interface Island {
  id: string;
  name: string;
  location: string;
  region: 'maldives' | 'amalfi' | 'seychelles' | 'lofoten' | 'fiji';
  pricePerNight: number;
  rating: number;
  description: string;
  tagline: string;
  image: string;
  panoramaImage: string;
  coordinates: { x: number; y: number }; // relative map percentage
  villas: Villa[];
  yachts: Yacht[];
  packages: Package[];
  virtualTourImages: string[];
  droneVideoOverlayUrl?: string;
  ambientSoundPreset: 'wave' | 'wind' | 'tropical';
}

export interface Booking {
  id: string;
  userId: string;
  itemType: 'villa' | 'yacht' | 'package';
  itemName: string;
  itemId: string;
  islandId: string;
  islandName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'confirmed' | 'pending';
  guestName: string;
  guestEmail: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  vipTier: 'sovereign' | 'royal' | 'imperial' | 'none';
  joinedDate: string;
  points: number;
  membershipNumber: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'concierge';
  text: string;
  timestamp: string;
}
