/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Island } from './types';

// Let's resolve the actual generated image filenames from the previous step.
// Maldives: /src/assets/images/island_aurelia_maldives_1780384790293.png
// Amalfi: /src/assets/images/island_isola_luna_amalfi_1780384808241.png
// Norway: /src/assets/images/island_valhalla_ridge_norway_1780384834528.png
// Superyacht: /src/assets/images/yacht_royal_cruiser_1780384860112.png

export const ISLANDS_DATA: Island[] = [
  {
    id: 'aurelia-maldives',
    name: 'Aurelia Island',
    location: "Ba'a Atoll, Maldives",
    region: 'maldives',
    pricePerNight: 45000,
    rating: 4.98,
    tagline: 'Floating Glass Sanctuaries in the Infinite Azure',
    description: 'A masterpiece of ultra-modern glass architecture floating suspended over a pristine marine biosphere. Complete with a private over-water helipad, fully submerged state-of-the-art lounge, bioluminescent beaches, and 24/7 personal butler service.',
    image: '/src/assets/images/island_aurelia_maldives_1780384790293.png',
    panoramaImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1800&auto=format&fit=crop',
    coordinates: { x: 68, y: 62 }, // Indian Ocean / Maldives area
    ambientSoundPreset: 'wave',
    villas: [
      {
        id: 'aur-villa-1',
        name: 'The Solaris Pavilion',
        bedrooms: 4,
        bathrooms: 5,
        squareFeet: 8500,
        pricePerNight: 45000,
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1200&auto=format&fit=crop',
        description: 'Suspended entirely over the water with retractable glass walls, a private 30-meter glass infinity pool, and custom hand-assembled Italian marble bathrooms.',
        amenities: ['Glass Roof Bedroom', 'Private Infinity Pool', 'Submerged Wine Cellar', 'Private Dock', 'Ensuite Spa Suite']
      },
      {
        id: 'aur-villa-2',
        name: 'Oceanic Abyss Suite',
        bedrooms: 2,
        bathrooms: 2.5,
        squareFeet: 4200,
        pricePerNight: 28000,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        description: 'Features a breathtaking fully underwater master bedroom with curved acrylic viewport looking directly into the thriving Aurelia coral reef.',
        amenities: ['Fully Submerged Bedroom', 'Sea-view Jacuzzi', 'Retractable Sundeck', 'Private Marine Biologist Tour']
      }
    ],
    yachts: [
      {
        id: 'aur-yacht-1',
        name: 'Aurelia Oceanus V',
        length: 165,
        speed: 24,
        pricePerDay: 18000,
        capacity: 12,
        image: '/src/assets/images/yacht_royal_cruiser_1780384860112.png',
        description: 'A gold-accented composite material superyacht with water slides, helipad convertibility, and an expansive multi-level beach club.',
        amenities: ['Teak Lounge Deck', 'Water Toys & Jet Skis', 'Private Chef Kitchen', 'Stabilizers At Anchor']
      }
    ],
    packages: [
      {
        id: 'aur-pkg-1',
        name: 'Sub-aquatic Caviar Experience',
        description: 'A 7-course champagne and caviar tasting served in our underwater observatory, illuminated by bioluminescent plankton.',
        price: 8500,
        duration: 'Evening event',
        icon: 'Sparkles'
      },
      {
        id: 'aur-pkg-2',
        name: 'Bespoke Island Explorer',
        description: 'Includes a scenic high-speed helicopter safari over the atolls, followed by deep reef scuba diving lead by an expert explorer.',
        price: 12000,
        duration: 'Full Day',
        icon: 'Compass'
      }
    ],
    virtualTourImages: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1800&auto=format&fit=crop'
    ]
  },
  {
    id: 'luna-amalfi',
    name: 'Isola Della Luna',
    location: 'Sirenuse Archipelago, Amalfi, Italy',
    region: 'amalfi',
    pricePerNight: 55000,
    rating: 4.99,
    tagline: 'Mediterranean Heritage Reimagined for Elite Sovereign Sovereigns',
    description: 'A historic cliffside luxury haven meticulously sculpted into the Amalfi cliffs. Offers private subterranean ancient Roman thermals, a natural grotto marina, vintage yacht services, and Michelin-tier dining gardens overlooking the deep Tyrrhenian.',
    image: '/src/assets/images/island_isola_luna_amalfi_1780384808241.png',
    panoramaImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1800&auto=format&fit=crop',
    coordinates: { x: 49, y: 35 }, // Mediterranean Sea
    ambientSoundPreset: 'wave',
    villas: [
      {
        id: 'luna-villa-1',
        name: 'The Sovereign Citadella',
        bedrooms: 6,
        bathrooms: 7,
        squareFeet: 12000,
        pricePerNight: 55000,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
        description: 'A breathtaking villa forged on a cliff edge. Elegant limestone arches, vast private terrace overlooking Mount Vesuvius, pool integrated with cliff tunnels, and antique hand-painted ceramic tiles.',
        amenities: ['Cliffside Hydro-pool', 'Subterranean Spa & Hammam', 'Ancient Wine Grotto', 'Helicopter Platform', 'Private Cinema Room']
      }
    ],
    yachts: [
      {
        id: 'luna-yacht-1',
        name: 'The Dolce Riva',
        length: 42,
        speed: 38,
        pricePerDay: 5000,
        capacity: 6,
        image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop',
        description: 'A gorgeous vintage mahogany wood Riva cruiser, the epitome of classic European luxury. Complete with fine Italian leather seating, premium prosecco bar, and dual teak sunbeds.',
        amenities: ['Mahogany wood frame', 'Leather upholstery', 'Sound system', 'Luxury catering onboard']
      }
    ],
    packages: [
      {
        id: 'luna-pkg-1',
        name: 'Vintage Riva & Michelin Coast Safari',
        description: 'Embark on a sunset cruise on the vintage Riva to Positano, followed by an ultra-exclusive private table dinner prepped by a 3-Michelin star chef.',
        price: 9800,
        duration: '6 Hours',
        icon: 'Anchor'
      }
    ],
    virtualTourImages: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1800&auto=format&fit=crop'
    ]
  },
  {
    id: 'valhalla-lofoten',
    name: 'Valhalla Ridge',
    location: 'Reine Fjord, Lofoten, Norway',
    region: 'lofoten',
    pricePerNight: 35000,
    rating: 4.95,
    tagline: 'Artic Architectural Wonders Under the Dancing Aurora',
    description: 'A striking structural marvel designed with advanced triple-insulated solar glass. Poised high above dramatic frozen fjords, we invite guests to enjoy private thermal hot springs, active deep sea whale safaris, and clear uninterrupted views of the northern lights.',
    image: '/src/assets/images/island_valhalla_ridge_norway_1780384834528.png',
    panoramaImage: 'https://images.unsplash.com/photo-1483168527879-c66136b56105?q=80&w=1800&auto=format&fit=crop',
    coordinates: { x: 44, y: 15 }, // Northern Europe / Lofoten
    ambientSoundPreset: 'wind',
    villas: [
      {
        id: 'val-villa-1',
        name: 'Aurora Dome Residence',
        bedrooms: 3,
        bathrooms: 3.5,
        squareFeet: 5500,
        pricePerNight: 35000,
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop',
        description: 'Crafted with geodesic glass ceilings for 360-degree skylight views of the northern lights. Incorporates heated Norwegian cedar floors, private outdoor hot spring, and a bespoke local fire cabin.',
        amenities: ['Aurora Observation Deck', 'Finnish Sauna Room', 'Heated Outdoor Baths', 'Gourmet Fireplace Suite']
      }
    ],
    yachts: [
      {
        id: 'val-yacht-1',
        name: 'The Boreas Icebreaker',
        length: 92,
        speed: 18,
        pricePerDay: 9500,
        capacity: 8,
        image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=1200&auto=format&fit=crop',
        description: 'An explorer-class luxury yacht boasting a reinforced steel hull, comfortable interior wood stove fires, panoramic sub-zero viewing salon, and high-altitude landing pads.',
        amenities: ['Reinforced Arctic Hull', 'Heated Observation Lounge', 'Whiskey Tasting Bar', 'Expedition Zodiacs']
      }
    ],
    packages: [
      {
        id: 'val-pkg-1',
        name: 'Epic Aurora Helicopter Photo Flight',
        description: 'Fly directly above Reine Fjord at night with an award-winning master polar photographer to capture spectacular high-altitude shots of the aurora borealis.',
        price: 7500,
        duration: '3 Hours',
        icon: 'Camera'
      }
    ],
    virtualTourImages: [
      'https://images.unsplash.com/photo-1483168527879-c66136b56105?q=80&w=1800&auto=format&fit=crop'
    ]
  },
  {
    id: 'zephyr-seychelles',
    name: 'Zephyr Cove',
    location: 'Outer Islands, Seychelles',
    region: 'seychelles',
    pricePerNight: 40000,
    rating: 4.97,
    tagline: 'Untouched Jurassic Paradise Sculpted in Granite',
    description: 'A completely sequestered rainforest beach sanctuary framed by towering volcanic granite structures. Our carbon-neutral paradise features sweeping cliffside villa canopy paths, organic local forest culinary dining, and beautiful private tortoises reserves.',
    image: 'https://images.unsplash.com/photo-1589979482837-e74f2e145060?q=80&w=1200',
    panoramaImage: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1800&auto=format&fit=crop',
    coordinates: { x: 55, y: 55 }, // Southern Indian Ocean
    ambientSoundPreset: 'tropical',
    villas: [
      {
        id: 'zep-villa-1',
        name: 'The Granite Canopy',
        bedrooms: 4,
        bathrooms: 4,
        squareFeet: 7800,
        pricePerNight: 40000,
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1200',
        description: 'Blending tropical hardwoods with natural granite rock walls. A magnificent suspended bridge links to your personal dining treehouse high above the jungle canopy.',
        amenities: ['Jungle Suspended Pools', 'Teakwood Dining Bridge', 'Private Giant Tortoise Garden', 'Prestige Open Air Shower']
      }
    ],
    yachts: [
      {
        id: 'zep-yacht-1',
        name: 'Zephyr catamaran IX',
        length: 74,
        speed: 16,
        pricePerDay: 7500,
        capacity: 10,
        image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1200&auto=format&fit=crop',
        description: 'A highly advanced solar hybrid luxury catamaran yacht. Ideal for whisper-quiet reef explorations with minimal ecological footprints, featuring twin trampoline sundecks.',
        amenities: ['Solar Hybrid Propulsion', 'Trampoline Sundecks', 'Glass-bottom viewing deck', 'Luxury Kayaks & Scooters']
      }
    ],
    packages: [
      {
        id: 'zep-pkg-1',
        name: 'Deep-Ocean Submarine Dive',
        description: 'Descend to depths of 300 meters inside our private high-performance luxury yellow submarine to witness the rare species of the Seychelles shelf.',
        price: 15000,
        duration: '4 Hours',
        icon: 'Submarine'
      }
    ],
    virtualTourImages: [
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1800&auto=format&fit=crop'
    ]
  }
];
