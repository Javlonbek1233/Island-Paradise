/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Compass, Ship, Star, Award, MessageSquare, Anchor, Play, Pause, Waves, Navigation, Layers, ShieldCheck, CheckCircle } from 'lucide-react';
import { Island, UserProfile, Booking } from './types';
import { ISLANDS_DATA } from './data';
import InteractiveMap from './components/InteractiveMap';
import VirtualTour from './components/VirtualTour';
import TravelConcierge from './components/TravelConcierge';
import VipMembership from './components/VipMembership';
import BookingDetailsModal from './components/BookingDetailsModal';

export default function App() {
  // Global States
  const [islands] = useState<Island[]>(ISLANDS_DATA);
  const [selectedIsland, setSelectedIsland] = useState<Island>(ISLANDS_DATA[0]);
  const [activeTab, setActiveTab] = useState<'map' | 'concierge' | 'membership'>('map');
  const [bookings, setBookings] = useState<Booking[]>(() => {
    // Read from localStorage to persist mock transactions elegantly
    const stored = localStorage.getItem('island_paradise_bookings');
    return stored ? JSON.parse(stored) : [];
  });
  
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const stored = localStorage.getItem('island_paradise_user');
    return stored ? JSON.parse(stored) : {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: 'Alexander Belmont',
      email: 'a.belmont@sovereign.net',
      vipTier: 'royal',
      joinedDate: new Date().toLocaleDateString(),
      points: 125000,
      membershipNumber: 'IP-8821-ROY'
    };
  });

  // Modal State for Checkout booking
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingItemType, setBookingItemType] = useState<'villa' | 'yacht' | 'package'>('villa');
  const [bookingItemId, setBookingItemId] = useState('');

  // Drone video emulation state
  const [isDronePlaying, setIsDronePlaying] = useState(true);

  // Synced state persist
  useEffect(() => {
    localStorage.setItem('island_paradise_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('island_paradise_user', JSON.stringify(userProfile));
  }, [userProfile]);

  const handleSelectIsland = (island: Island) => {
    setSelectedIsland(island);
    // Smooth scroll down to Island exploration view
    const element = document.getElementById('enclave-details-hub');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookNow = (itemType: 'villa' | 'yacht' | 'package', itemId: string, island: Island) => {
    setSelectedIsland(island);
    setBookingItemType(itemType);
    setBookingItemId(itemId);
    setIsBookingOpen(true);
  };

  const handleAddBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    // Award VIP Points based on membership type multiplier
    const multipliers = { sovereign: 5.0, royal: 2.5, imperial: 1.5, none: 1.0 };
    const pointsEarned = Math.round((newBooking.totalPrice / 100) * multipliers[userProfile.vipTier]);
    setUserProfile((prev) => ({
      ...prev,
      points: prev.points + pointsEarned
    }));
  };

  return (
    <div className="min-h-screen bg-abyss-950 font-sans selection:bg-gold-400 selection:text-abyss-950 text-white relative overflow-x-hidden">
      
      {/* Decorative Top Ambient Light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b from-gold-400/5 to-transparent blur-3xl pointer-events-none" />

      {/* Embedded Audio Wave Accent */}
      <div className="absolute right-0 top-1/4 w-[300px] h-[300px] bg-emerald-ocean/5 rounded-full filter blur-3xl pointer-events-none" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-abyss-950/80 backdrop-blur-md border-b border-gold-300/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Compass className="w-6 h-6 text-gold-300 animate-spin" style={{ animationDuration: '40s' }} />
            <div>
              <h1 className="text-sm font-display tracking-[5px] text-gold-100 font-bold uppercase leading-none">ISLAND PARADISE</h1>
              <p className="text-[9px] font-mono tracking-widest text-gold-300/60 uppercase mt-[3px]">WORLDWIDE RESERVES</p>
            </div>
          </div>

          {/* Nav buttons */}
          <nav className="flex items-center gap-1.5 sm:gap-4">
            <button
              onClick={() => {
                setActiveTab('map');
                document.getElementById('sovereign-gantry-hub')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded text-xs font-display tracking-widest uppercase transition duration-300 cursor-pointer ${
                activeTab === 'map' ? 'text-gold-300 bg-gold-400/5 border border-gold-300/20' : 'text-zinc-400 hover:text-white border border-transparent'
              }`}
            >
              Destinations
            </button>
            <button
              onClick={() => {
                setActiveTab('concierge');
                document.getElementById('sovereign-gantry-hub')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded text-xs font-display tracking-widest uppercase transition duration-300 cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'concierge' ? 'text-gold-300 bg-gold-400/5 border border-gold-300/20' : 'text-zinc-400 hover:text-white border border-transparent'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              AI Attaché
            </button>
            <button
              onClick={() => {
                setActiveTab('membership');
                document.getElementById('sovereign-gantry-hub')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded text-xs font-display tracking-widest uppercase transition duration-300 cursor-pointer ${
                activeTab === 'membership' ? 'text-gold-300 bg-gold-400/5 border border-gold-300/20' : 'text-zinc-400 hover:text-white border border-transparent'
              }`}
            >
              Elite Passports
            </button>
          </nav>

          {/* Quick VIP HUD in navbar */}
          <div className="hidden md:flex items-center gap-3 bg-abyss-900 border border-gold-300/15 py-1 px-3 rounded-lg">
            <div className="text-right leading-none">
              <span className="text-[9px] font-mono text-zinc-500 uppercase">TIER:</span>{' '}
              <span className="text-gold-300 text-[10px] font-display font-medium tracking-wide uppercase">{userProfile.vipTier}</span>
              <p className="text-[9px] font-mono text-zinc-400 mt-0.5">{userProfile.points.toLocaleString()} PTS</p>
            </div>
            <div className="w-7 h-7 rounded-sm border border-gold-300/20 bg-gold-400/5 flex items-center justify-center">
              <Award className="w-4 h-4 text-gold-300" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Hero Visuals */}
      <section className="relative w-full py-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
        {/* Spark decoration */}
        <div className="bg-gold-500/10 border border-gold-300/25 px-4.5 py-1 rounded-full text-[10px] font-mono tracking-widest text-gold-300 uppercase mb-5 animate-pulse">
          ✨ RESERVED EXCLUSIVELY FOR SOVEREIGN TRAVELERS
        </div>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-gold-100 tracking-tight leading-tight max-w-4xl">
          Escape to the World's Most <span className="text-gold-gradient italic">Unreachable</span> Sanctuaries.
        </h2>
        <p className="text-zinc-400 text-xs md:text-sm font-sans max-w-2xl mt-5 leading-relaxed">
          Island Paradise redefines boundary limits. Secure full-island locks, private over-water helipads, vintage Riva yacht cruisers, and ocean submarine safaris. Commandeer our AI Travel Concierge to organize your flawless escape instantly.
        </p>

        {/* Dynamic Wave Vector decoration */}
        <div className="flex items-center gap-2 mt-8 text-gold-300/35">
          <Waves className="w-4 h-4" />
          <span className="h-[1px] w-24 bg-gradient-to-r from-gold-300/20 to-transparent" />
          <span className="text-[10px] font-mono uppercase tracking-[5px]">DEEP BLUE ALLURE</span>
          <span className="h-[1px] w-24 bg-gradient-to-l from-gold-300/20 to-transparent" />
          <Waves className="w-4 h-4" />
        </div>
      </section>

      {/* Command Center: Map / Chat / Membership Panel Grid */}
      <section id="sovereign-gantry-hub" className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between border-b border-gold-300/10 pb-4 mb-6">
          <div>
            <h3 className="text-lg font-serif text-gold-100 uppercase tracking-widest">SOVEREIGN RESERVES GANTRY</h3>
            <p className="text-[11px] text-zinc-500 font-sans mt-0.5">Control hub representing private lands, custom passports, and satellite attaché systems.</p>
          </div>
          
          {/* Quick visual toggle stats */}
          <div className="text-[11px] font-mono text-zinc-400 hidden sm:block">
            <span>SATELLITES ONLINE:</span> <span className="text-emerald-ocean">4/4 ACTIVE</span>
          </div>
        </div>

        {/* Frame switching display */}
        {activeTab === 'map' && (
          <InteractiveMap
            islands={islands}
            selectedIsland={selectedIsland}
            onSelectIsland={handleSelectIsland}
            onBookNow={handleBookNow}
          />
        )}

        {activeTab === 'concierge' && (
          <div className="max-w-4xl mx-auto">
            <TravelConcierge userProfile={userProfile} />
          </div>
        )}

        {activeTab === 'membership' && (
          <div className="max-w-5xl mx-auto">
            <VipMembership userProfile={userProfile} onUpdateProfile={setUserProfile} />
          </div>
        )}
      </section>

      {/* Selected Enclave Details Portal */}
      <section id="enclave-details-hub" className="bg-abyss-950 border-t border-gold-300/15 py-16 px-6 relative">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-gold-300/15 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-gold-300/15 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Section Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gold-300/15 pb-6 mb-10">
            <div>
              <span className="text-[10px] font-mono text-gold-300 uppercase tracking-widest">Active Enclave Dossier</span>
              <h3 className="text-3xl font-serif text-gold-100 mt-1">{selectedIsland.name}</h3>
              <p className="text-xs text-zinc-400 font-sans mt-0.5 italic">"{selectedIsland.tagline}"</p>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-zinc-400">COORDINATE FOCUS: {selectedIsland.coordinates.x}°N / {selectedIsland.coordinates.y}°E</span>
              <div className="bg-gold-400/15 border border-gold-300/25 px-2.5 py-1 rounded flex items-center gap-1.5 text-gold-300">
                <Star className="w-3.5 h-3.5 fill-gold-300 text-gold-300" />
                <span className="text-xs font-display font-semibold">{selectedIsland.rating} EXCELLENCE</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Portion: 360 virtual tour & drone preview */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
                  STATION 1: 360° IMMERSIVE SPATIAL PANORAMA
                </h4>
                <VirtualTour island={selectedIsland} />
              </div>

              {/* Drone visual gantry loop */}
              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span>🛰️</span>
                  STATION 2: SATELLITE DRONE FLIGHT DECK CARDS
                </h4>
                <div className="relative w-full h-[320px] rounded-xl overflow-hidden border border-gold-300/10 bg-black">
                  
                  {/* Visual Loop Emulation using island picture */}
                  <img
                    src={selectedIsland.image}
                    alt="Drone visual stream loop"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover brightness-[0.70] contrast-[1.05] transition-all duration-[30s] ease-linear overflow-hidden ${
                      isDronePlaying ? 'scale-115 translate-y-3' : 'scale-100'
                    }`}
                  />

                  {/* Widescreen visual vignette shadows */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80 pointer-events-none" />
                  
                  {/* Sat/HUD descriptors overlay */}
                  <div className="absolute top-4 left-4 z-10 flex gap-4 text-[9px] font-mono text-zinc-400 bg-black/50 px-3 py-1.5 rounded border border-gold-300/5">
                    <div>
                      <span className="text-zinc-600">SAT FEED:</span> <span className="text-gold-200">ALT-1200M</span>
                    </div>
                    <div>
                      <span className="text-zinc-600">STABILIZATION:</span> <span className="text-emerald-ocean">LOCKED</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsDronePlaying(!isDronePlaying)}
                    className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-gold-400 hover:text-abyss-950 p-2 rounded-full border border-gold-300/10 text-zinc-300 transition duration-300 cursor-pointer"
                  >
                    {isDronePlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>

                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-display font-medium text-gold-200">REALTIME DRONE FEED [SECURE]</h5>
                      <p className="text-[9px] font-mono text-zinc-500 mt-0.5">Ba'a Atoll Sector drone loop sweep</p>
                    </div>

                    <div className="flex gap-2.5 items-center">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                      <span className="text-[10px] font-mono text-red-500">LIVE FEED</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right portion: List of Villas, yachts, experience packages */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Premium Villas Block */}
              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-gold-300" />
                  Sovereign Villa Options
                </h4>
                <div className="space-y-4">
                  {selectedIsland.villas.map((villa) => (
                    <div key={villa.id} className="bg-abyss-900 border border-gold-300/10 rounded-xl overflow-hidden glass-gold-hover">
                      <div className="h-28 relative">
                        <img
                          src={villa.image}
                          alt={villa.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover filter brightness-[0.80]"
                        />
                        <div className="absolute top-2.5 right-2.5 bg-abyss-950/80 px-2 py-0.5 rounded text-[9px] font-mono text-gold-300 border border-gold-300/15">
                          {villa.squareFeet.toLocaleString()} SQ FT
                        </div>
                      </div>
                      <div className="p-4">
                        <h5 className="text-xs font-display font-bold text-gold-100">{villa.name}</h5>
                        <p className="text-[10px] font-sans text-zinc-400 mt-1 line-clamp-2">{villa.description}</p>
                        
                        {/* Amenities pills */}
                        <div className="flex flex-wrap gap-1 mt-3.5">
                          {villa.amenities.slice(0, 3).map((am, i) => (
                            <span key={i} className="text-[8px] font-mono text-zinc-500 bg-abyss-950 px-2 py-0.5 rounded border border-gold-300/5">
                              {am}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 pt-3 border-t border-gold-300/5 flex justify-between items-center">
                          <div>
                            <span className="text-[8px] font-mono text-zinc-500 block">EXCHANGE VALUE</span>
                            <span className="text-xs font-mono font-bold text-gold-300">${villa.pricePerNight.toLocaleString()} / NT</span>
                          </div>

                          <button
                            onClick={() => handleBookNow('villa', villa.id, selectedIsland)}
                            className="bg-gold-400 hover:bg-gold-500 text-abyss-950 text-[10px] font-display font-semibold tracking-wider px-3.5 py-1.5 rounded transition duration-300 cursor-pointer"
                          >
                            RESERVE VILLA
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cruisers / SuperYachts Block */}
              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Ship className="w-3.5 h-3.5 text-gold-300" />
                  Sanctioned Sea Cruisers
                </h4>
                <div className="space-y-4">
                  {selectedIsland.yachts.map((yacht) => (
                    <div key={yacht.id} className="bg-abyss-900 border border-gold-300/10 rounded-xl overflow-hidden glass-gold-hover">
                      <div className="h-28 relative">
                        <img
                          src={yacht.image}
                          alt={yacht.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover filter brightness-[0.80]"
                        />
                        <div className="absolute top-2.5 right-2.5 bg-abyss-950/80 px-2 py-0.5 rounded text-[9px] font-mono text-gold-300 border border-gold-300/15">
                          {yacht.length} FEET | {yacht.speed} KTS
                        </div>
                      </div>
                      <div className="p-4">
                        <h5 className="text-xs font-display font-bold text-gold-100">{yacht.name}</h5>
                        <p className="text-[10px] font-sans text-zinc-400 mt-1 line-clamp-2">{yacht.description}</p>

                        <div className="mt-4 pt-3 border-t border-gold-300/5 flex justify-between items-center">
                          <div>
                            <span className="text-[8px] font-mono text-zinc-500 block">DAILY ESCORT CHARTER</span>
                            <span className="text-xs font-mono font-bold text-gold-300">${yacht.pricePerDay.toLocaleString()} / DY</span>
                          </div>

                          <button
                            onClick={() => handleBookNow('yacht', yacht.id, selectedIsland)}
                            className="bg-zinc-800 hover:bg-gold-400 hover:text-abyss-950 px-3.5 py-1.5 rounded text-[10px] font-display font-semibold border border-zinc-700 hover:border-gold-300 transition duration-500 cursor-pointer"
                          >
                            CHARTER CRUISER
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curated Luxury Excursion Packages */}
              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Anchor className="w-3.5 h-3.5 text-gold-300" />
                  Curated Elite Excursions
                </h4>
                <div className="space-y-3">
                  {selectedIsland.packages.map((pkg) => (
                    <div key={pkg.id} className="bg-abyss-900 p-4 rounded-xl border border-gold-300/10 flex items-center justify-between gap-4 glass-gold-hover">
                      <div>
                        <h5 className="text-xs font-display font-bold text-gold-100">{pkg.name}</h5>
                        <p className="text-[9px] text-zinc-400 font-sans mt-0.5 leading-relaxed">{pkg.description}</p>
                        <span className="inline-block text-[8px] font-mono text-gold-300 bg-gold-400/5 px-2 py-0.5 rounded border border-gold-300/10 mt-2 lowercase">
                          DURATION: {pkg.duration}
                        </span>
                      </div>
                      
                      <div className="text-center shrink-0">
                        <span className="text-xs font-mono font-bold text-gold-300 block">${pkg.price.toLocaleString()}</span>
                        <button
                          onClick={() => handleBookNow('package', pkg.id, selectedIsland)}
                          className="bg-gold-400 hover:bg-gold-500 text-abyss-950 font-display font-bold text-[8.5px] px-2 py-1 mt-2.5 rounded transition duration-300 tracking-wider cursor-pointer"
                        >
                          ENJOY
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Confirmed Itinerary Reservation Book (Bottom Section) */}
      <section className="bg-abyss-900 border-t border-gold-300/15 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3.5 mb-8 border-b border-gold-300/10 pb-5">
            <div className="w-9 h-9 rounded bg-gold-400/5 border border-gold-300/25 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-gold-300" />
            </div>
            <div>
              <h3 className="text-lg font-serif text-gold-100 uppercase tracking-widest">Sovereign Booking Registry</h3>
              <p className="text-[11px] text-zinc-500 font-sans mt-0.5">Your list of authorized private island locks and flight clearances.</p>
            </div>
          </div>

          {bookings.length === 0 ? (
            <div className="bg-abyss-950 border border-gold-300/5 rounded-2xl p-10 text-center text-zinc-500 max-w-lg mx-auto">
              <Compass className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
              <h4 className="text-xs font-display font-semibold text-zinc-400 uppercase tracking-widest">No Active Bookings Dossier</h4>
              <p className="text-[10px] mt-1 text-zinc-500 font-sans leading-relaxed">
                You have no active pending locks or private cruiser charters registered in this passport container. Settle an allocation above to print your tickets.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookings.map((b) => (
                <div key={b.id} className="bg-abyss-950 border border-gold-300/25 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                  {/* Holographic light accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gold-400/5 rounded-full filter blur-lg" />
                  
                  <div>
                    <div className="flex justify-between items-start border-b border-gold-300/15 pb-3">
                      <div>
                        <h4 className="text-[10px] font-mono text-gold-300 tracking-widest uppercase">VIP BOARDING CARD</h4>
                        <h5 className="text-sm font-serif text-zinc-100 mt-1 uppercase">{b.itemName}</h5>
                      </div>
                      
                      <span className="text-[8px] font-mono text-zinc-400 border border-gold-300/20 px-2 py-0.5 rounded bg-abyss-900">
                        {b.id}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5 my-4 text-xs font-sans text-zinc-400">
                      <div>
                        <span className="text-[8px] font-mono text-zinc-600 block">ENCLAVE LAND</span>
                        <span className="text-zinc-200 mt-0.5 block truncate uppercase font-serif">{b.islandName}</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-zinc-600 block">DIPLOMATIC HOLDER</span>
                        <span className="text-zinc-200 mt-0.5 block truncate uppercase font-serif">{b.guestName}</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-zinc-600 block">ARRIVAL TARGET</span>
                        <span className="text-zinc-200 mt-0.5 block font-mono">{b.startDate}</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-zinc-600 block">DEPARTURE TARGET</span>
                        <span className="text-zinc-200 mt-0.5 block font-mono">{b.endDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gold-300/10 pt-3 flex justify-between items-center text-[9px] font-mono">
                    <span className="text-gold-400/80 uppercase font-semibold">TICKET SECURED</span>
                    <span className="text-xs font-bold text-gold-300 font-mono">${b.totalPrice.toLocaleString()} USD</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-abyss-950 border-t border-gold-300/15 py-12 px-6 text-zinc-500 font-mono text-[9px] tracking-widest text-center uppercase">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-gold-300" />
            <span>© 2026 ISLAND PARADISE GLOBAL TRUST. SATELLITE COM REF: AIS-12CB1.</span>
          </div>

          <div className="flex gap-4">
            <span className="hover:text-gold-200 cursor-pointer duration-300">Terms of Registry</span>
            <span>|</span>
            <span className="hover:text-gold-200 cursor-pointer duration-300">Zurich Corp Securities</span>
            <span>|</span>
            <span className="hover:text-gold-200 cursor-pointer duration-300">Vienna Treaties Code</span>
          </div>
        </div>
      </footer>

      {/* Checkout Stripe Modal Sandbox */}
      <BookingDetailsModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        userProfile={userProfile}
        selectedIsland={selectedIsland}
        itemType={bookingItemType}
        itemId={bookingItemId}
        onAddBooking={handleAddBooking}
      />

    </div>
  );
}
