/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Island } from '../types';
import { Compass, MapPin, Anchor, Star, Sparkles, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InteractiveMapProps {
  islands: Island[];
  selectedIsland: Island | null;
  onSelectIsland: (island: Island) => void;
  onBookNow: (itemType: 'villa' | 'yacht' | 'package', itemId: string, island: Island) => void;
}

export default function InteractiveMap({
  islands,
  selectedIsland,
  onSelectIsland,
  onBookNow
}: InteractiveMapProps) {
  const [hoveredIsland, setHoveredIsland] = useState<Island | null>(null);

  return (
    <div className="relative w-full h-[550px] bg-abyss-950 rounded-2xl border border-gold-300/10 overflow-hidden shadow-2xl shadow-black/80 ambient-pattern">
      {/* HUD Header */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-3 bg-abyss-900/90 px-4 py-2 rounded-lg border border-gold-300/10 backdrop-blur-md">
        <Compass className="w-5 h-5 text-gold-300 animate-spin" style={{ animationDuration: '60s' }} />
        <div>
          <h3 className="text-xs font-display tracking-widest text-gold-300 uppercase">Sovereign Cartography</h3>
          <p className="text-[10px] font-mono text-zinc-500">SYSTEM: ACTIVE [0.0.0.0:3000]</p>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-10 hidden sm:flex items-center gap-2 bg-abyss-900/90 px-3 py-1.5 rounded-lg border border-gold-300/10 backdrop-blur-md text-[10px] font-mono text-gold-300/80">
        <Navigation className="w-3 h-3 text-gold-300" />
        <span>SELECT DESTINATION HOTSPOT TO VIEW ENCLAVE</span>
      </div>

      {/* SVG Stylized World Map Visual */}
      <svg
        className="w-full h-full text-zinc-800/15"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Lat/Long Gridlines */}
        <line x1="10" y1="0" x2="10" y2="100" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="20" y1="0" x2="20" y2="100" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="30" y1="0" x2="30" y2="100" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="40" y1="0" x2="40" y2="100" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.1" />
        <line x1="60" y1="0" x2="60" y2="100" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="70" y1="0" x2="70" y2="100" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="80" y1="0" x2="80" y2="100" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="90" y1="0" x2="90" y2="100" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />

        <line x1="0" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="0" y1="40" x2="100" y2="40" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.1" />
        <line x1="0" y1="60" x2="100" y2="60" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />
        <line x1="0" y1="80" x2="100" y2="80" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2" />

        {/* Semi-Realistic Decorative Continents */}
        {/* Americas */}
        <path d="M 12,15 Q 16,18 14,25 T 10,40 T 15,55 T 22,75 T 20,90 Q 25,85 23,73 T 20,55 T 18,30 Z" fill="rgba(222,193,90,0.02)" stroke="rgba(222,193,90,0.04)" strokeWidth="0.2" />
        {/* Africa & Europe */}
        <path d="M 40,20 Q 48,15 54,23 T 50,42 T 48,55 T 53,70 T 56,85 Q 52,83 49,70 T 42,50 T 38,32 Z" fill="rgba(222,193,90,0.02)" stroke="rgba(222,193,90,0.04)" strokeWidth="0.2" />
        {/* Asia & Australia */}
        <path d="M 58,15 Q 73,15 82,23 T 85,45 T 75,55 T 72,70 T 80,85 Q 75,88 68,80 T 63,55 T 58,35 Z" fill="rgba(222,193,90,0.02)" stroke="rgba(222,193,90,0.04)" strokeWidth="0.2" />

        {/* Decorative Compass Rose SVG */}
        <g transform="translate(15, 75) scale(0.6)">
          <circle cx="0" cy="0" r="8" fill="none" stroke="rgba(222,193,90,0.15)" strokeWidth="0.4" />
          <line x1="0" y1="-12" x2="0" y2="12" stroke="rgba(222,193,90,0.25)" strokeWidth="0.3" />
          <line x1="-12" y1="0" x2="12" y2="0" stroke="rgba(222,193,90,0.25)" strokeWidth="0.3" />
          <polygon points="0,-10 2,-2 0,0 -2,-2" fill="rgba(222,193,90,0.5)" />
          <polygon points="0,10 2,2 0,0 -2,2" fill="rgba(Dec15a,0.3)" />
          <text x="-1.5" y="-14" fill="rgba(222,193,90,0.6)" fontSize="3.5" fontFamily="sans-serif">N</text>
        </g>
      </svg>

      {/* Connection lines from selected island */}
      {selectedIsland && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.line
            x1="15%"
            y1="75%"
            x2={`${selectedIsland.coordinates.x}%`}
            y2={`${selectedIsland.coordinates.y}%`}
            stroke="rgba(222, 193, 90, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
        </svg>
      )}

      {/* Map Nodes (Interactive Beacons) */}
      {islands.map((island) => {
        const isSelected = selectedIsland?.id === island.id;
        const isHovered = hoveredIsland?.id === island.id;

        return (
          <div
            key={island.id}
            id={`map-node-${island.id}`}
            style={{
              position: 'absolute',
              left: `${island.coordinates.x}%`,
              top: `${island.coordinates.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="z-25 group"
          >
            {/* Pulsating Ring Area */}
            <div className="relative flex items-center justify-center">
              {/* Pulsing ring 1 */}
              <div className={`absolute w-12 h-12 rounded-full border ${isSelected ? 'border-gold-300/85 animate-ping' : 'border-gold-400/30 group-hover:animate-ping'} pointer-events-none`} style={{ animationDuration: '3s' }} />
              {/* Pulsing ring 2 */}
              <div className={`absolute w-6 h-6 rounded-full bg-gold-400/5 ${isSelected ? 'scale-150 animate-pulse' : 'group-hover:scale-125'}`} />

              {/* Pin Button */}
              <button
                onClick={() => onSelectIsland(island)}
                onMouseEnter={() => setHoveredIsland(island)}
                onMouseLeave={() => setHoveredIsland(null)}
                className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 border ${
                  isSelected
                    ? 'bg-gold-400 text-abyss-950 border-gold-300 scale-125 shadow-xl shadow-gold-400/20'
                    : 'bg-abyss-900 text-gold-300 border-gold-300/30 hover:border-gold-300 hover:scale-115'
                }`}
              >
                <MapPin className="w-4 h-4" />
              </button>

              {/* Float-up Tooltip */}
              <AnimatePresence>
                {(isHovered || isSelected) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: -42, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="absolute whitespace-nowrap bg-abyss-900/95 text-gold-50 px-3 py-1.5 rounded-lg border border-gold-300/30 text-xs font-display flex items-center gap-1.5 shadow-xl shadow-black/85 pointer-events-none"
                  >
                    <span className="font-medium">{island.name}</span>
                    <span className="text-[10px] font-mono text-gold-300">| ${island.pricePerNight.toLocaleString()}/NT</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}

      {/* Selected Island HUD Tray */}
      <AnimatePresence>
        {selectedIsland && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="absolute bottom-6 left-6 right-6 z-35 overflow-hidden rounded-xl border border-gold-300/20 shadow-2xl glass-premium text-white"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5">
              {/* Left/thumbnail column */}
              <div className="md:col-span-4 relative h-36 md:h-full rounded-lg overflow-hidden border border-gold-300/10">
                <img
                  src={selectedIsland.image}
                  alt={selectedIsland.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 bg-abyss-950/80 px-2 py-0.5 rounded border border-gold-300/25 text-[9px] font-mono tracking-widest text-gold-300 uppercase">
                  {selectedIsland.location.split(', ').pop()}
                </div>
              </div>

              {/* Data & action details */}
              <div className="md:col-span-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xl font-serif text-gold-100">{selectedIsland.name}</h4>
                      <p className="text-xs text-zinc-400 font-sans">{selectedIsland.location}</p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-gold-400/10 border border-gold-300/20 px-2 py-1 rounded">
                      <Star className="w-3.5 h-3.5 text-gold-300 fill-gold-300" />
                      <span className="text-xs font-display font-medium text-gold-300">{selectedIsland.rating}</span>
                    </div>
                  </div>
                  
                  <p className="mt-2 text-xs italic font-serif text-gold-100/70">"{selectedIsland.tagline}"</p>
                  <p className="mt-1 text-[11px] text-zinc-400 leading-relaxed font-sans line-clamp-3">{selectedIsland.description}</p>
                </div>

                {/* Villa detail quick stats & Booking action button */}
                <div className="mt-4 pt-3 border-t border-gold-300/10 flex flex-wrap gap-4 items-center justify-between">
                  {/* Stats */}
                  <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-400">
                    <div>
                      <span className="text-zinc-500 uppercase">PREMIER VILLA:</span>{' '}
                      <span className="text-gold-200">{selectedIsland.villas[0]?.name || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 uppercase">ESCORT CRUISER:</span>{' '}
                      <span className="text-gold-200">{selectedIsland.yachts[0]?.name || 'N/A'}</span>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectIsland(selectedIsland)}
                      className="text-xs font-display tracking-widest text-gold-200 hover:text-white px-3 py-1.5 border border-gold-300/30 rounded duration-300"
                    >
                      EXPLORE DETAILS
                    </button>
                    <button
                      onClick={() => onBookNow('villa', selectedIsland.villas[0]?.id || '', selectedIsland)}
                      className="bg-gold-400 hover:bg-gold-500 text-abyss-950 font-display font-semibold tracking-wider text-xs px-4 py-1.5 rounded transition-all duration-500 cursor-pointer shadow-lg shadow-gold-400/10 flex items-center gap-1.5"
                    >
                      <Navigation className="w-3.5 h-3.5 rotate-45" />
                      BOOK ENCLAVE
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
