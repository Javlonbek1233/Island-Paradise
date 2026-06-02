/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Compass, Volume2, VolumeX, Eye, ArrowLeftRight, HelpCircle } from 'lucide-react';
import { Island } from '../types';

interface VirtualTourProps {
  island: Island;
}

export default function VirtualTour({ island }: VirtualTourProps) {
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [showHelper, setShowHelper] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const bufferSourceRef = useRef<AudioScheduledSourceNode | null>(null);
  const oscillatorNodeRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const waveCycleTimer = useRef<number | null>(null);

  // Panorama width constant (virtual cylinder width)
  const panoramaWidth = 3200;

  // Initialize or handle ambient wave sound synthesis with Web Audio API
  const startOceanSounds = () => {
    try {
      if (!audioContextRef.current) {
        // Create AudioContext
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // We synthesize waves using low-frequency oscillators & white/pink noise filter
      // Gain node controls volume
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Configure oscillator for the base deep ocean rumble
      osc.type = 'sine';
      osc.frequency.setValueAtTime(32, ctx.currentTime); // Deep ocean frequency (32 Hz)

      // Dynamic wave cycle simulation (sinusoidal ocean swell)
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      oscillatorNodeRef.current = osc;
      gainNodeRef.current = gain;

      // Create an interval to cycle volume up/down, synthesizing a real wave breaks
      let waveState = 0;
      const cycleWaveVolume = () => {
        if (!gainNodeRef.current || !audioContextRef.current) return;
        const targetValue = 0.03 + Math.sin(waveState) * 0.025; // cycle volume between 0.005 and 0.055
        gainNodeRef.current.gain.linearRampToValueAtTime(targetValue, audioContextRef.current.currentTime + 3.5);
        waveState += 0.8; // wave speed modifier
      };

      cycleWaveVolume();
      const intervalId = window.setInterval(cycleWaveVolume, 4000);
      waveCycleTimer.current = intervalId;

    } catch (e) {
      console.error("Web Audio API not supported or blocked by user security gesture:", e);
    }
  };

  const stopOceanSounds = () => {
    if (oscillatorNodeRef.current) {
      try { oscNodeStop(oscillatorNodeRef.current); } catch {}
      oscillatorNodeRef.current = null;
    }
    if (waveCycleTimer.current) {
      clearInterval(waveCycleTimer.current);
      waveCycleTimer.current = null;
    }
  };

  const oscNodeStop = (node: OscillatorNode) => {
    node.stop();
  };

  const toggleSound = () => {
    if (isPlayingSound) {
      stopOceanSounds();
      setIsPlayingSound(false);
    } else {
      startOceanSounds();
      setIsPlayingSound(true);
    }
  };

  useEffect(() => {
    // Drifts panorama slightly on launch for pleasant dynamic visual
    if (!isDragging) {
      const autoPanInterval = setInterval(() => {
        setScrollOffset((prev) => (prev + 0.15) % 100);
      }, 50);
      return () => clearInterval(autoPanInterval);
    }
  }, [isDragging]);

  useEffect(() => {
    // Clean up audio on unmount
    return () => {
      stopOceanSounds();
    };
  }, []);

  // Mouse/Touch Drag Handlers
  const handleStartDrag = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    setShowHelper(false);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
  };

  const handleDrag = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - startX;

    // Convert pixel delta to percentage of scroll
    const sensitivity = 0.08;
    setScrollOffset((prev) => {
      let next = prev - deltaX * sensitivity;
      if (next < 0) next = 100 + next;
      return next % 100;
    });
    setStartX(clientX);
  };

  const handleEndDrag = () => {
    setIsDragging(false);
  };

  // Convert scroll offset to heading (0-360 degrees)
  const currentAngle = Math.round((scrollOffset / 100) * 360);
  const getHeadingString = (angle: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(((angle % 360) / 45)) % 8;
    return `${directions[index]} ${angle}°`;
  };

  return (
    <div className="relative w-full rounded-2xl bg-abyss-950 border border-gold-300/10 overflow-hidden shadow-2xl shadow-black/90">
      
      {/* HUD Header Bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
        <div className="flex items-center gap-3 bg-abyss-950/80 px-3.5 py-1.5 rounded-lg border border-gold-300/10 backdrop-blur-md">
          <Eye className="w-4 h-4 text-gold-300 animate-pulse" />
          <div>
            <h4 className="text-[11px] font-display font-semibold tracking-widest text-gold-100 uppercase">{island.name} VR</h4>
            <p className="text-[9px] font-mono text-zinc-500">CYLINDRICAL PANORAMA MODE</p>
          </div>
        </div>

        {/* Audio Toggle & Help controls */}
        <div className="flex gap-2">
          <button
            onClick={() => setShowHelper(!showHelper)}
            className="p-2 rounded-lg bg-abyss-950/80 border border-gold-300/10 backdrop-blur-md text-zinc-400 hover:text-white transition duration-300"
            title="Show Help Overlay"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
          
          <button
            onClick={toggleSound}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border backdrop-blur-md transition-all duration-500 cursor-pointer text-xs font-display tracking-widest ${
              isPlayingSound
                ? 'bg-gold-400/20 text-gold-300 border-gold-400'
                : 'bg-abyss-950/80 text-zinc-400 border-gold-300/10 hover:border-gold-300/30'
            }`}
          >
            {isPlayingSound ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="uppercase">{isPlayingSound ? 'BINAURAL ACTIVE' : 'AMBIENCE'}</span>
          </button>
        </div>
      </div>

      {/* Main Drag Stage Container */}
      <div
        ref={containerRef}
        onMouseDown={handleStartDrag}
        onMouseMove={handleDrag}
        onMouseUp={handleEndDrag}
        onMouseLeave={handleEndDrag}
        onTouchStart={handleStartDrag}
        onTouchMove={handleDrag}
        onTouchEnd={handleEndDrag}
        className="relative w-full h-[400px] select-none cursor-grab active:cursor-grabbing overflow-hidden"
      >
        {/* Dynamic Cylindrical Panorama Layer */}
        <div
          className="absolute inset-y-0 flex h-full pointer-events-none transition-transform duration-75"
          style={{
            width: `${panoramaWidth}px`,
            transform: `translateX(-${(scrollOffset / 100) * (panoramaWidth - (containerRef.current?.clientWidth || 1000))}px)`,
          }}
        >
          {/* Tiled/Infinite panorama wrapper */}
          <img
            src={island.panoramaImage}
            alt="360 Panorama View"
            referrerPolicy="no-referrer"
            className="h-full w-[1600px] object-cover filter brightness-[0.85] saturate-[1.10]"
          />
          <img
            src={island.panoramaImage}
            alt="360 Panorama View Tiled"
            referrerPolicy="no-referrer"
            className="h-full w-[1600px] object-cover filter brightness-[0.85] saturate-[1.10]"
          />

          {/* Interactive virtual hotspot marker 1 */}
          <div
            className="absolute top-[210px] left-[450px] pointer-events-auto"
            onClick={(e) => { e.stopPropagation(); alert('Virtual Enclave: Premier Villa Deck focuses pristine turquoise coral outlooks.'); }}
          >
            <div className="relative group/hotspot flex items-center justify-center cursor-pointer">
              <div className="absolute w-8 h-8 rounded-full border border-gold-300/50 bg-gold-400/10 animate-ping" />
              <div className="relative w-4 h-4 rounded-full bg-gold-400 border border-gold-100 shadow-lg flex items-center justify-center text-[7px] text-zinc-950 font-bold font-mono">
                +
              </div>
              <div className="absolute bottom-5 bg-abyss-950/90 text-gold-50 border border-gold-300/30 text-[10px] font-display pointer-events-none py-1 px-2.5 rounded opacity-0 group-hover/hotspot:opacity-100 duration-300 whitespace-nowrap">
                OVER-WATER SUNDECK
              </div>
            </div>
          </div>

          {/* Interactive virtual hotspot marker 2 */}
          <div
            className="absolute top-[180px] left-[1350px] pointer-events-auto"
            onClick={(e) => { e.stopPropagation(); alert('Roman Baths: Natural sea grotto thermal chambers, carved directly into limestone reefs.'); }}
          >
            <div className="relative group/hotspot flex items-center justify-center cursor-pointer">
              <div className="absolute w-8 h-8 rounded-full border border-gold-300/50 bg-gold-400/10 animate-ping" style={{ animationDelay: '1.2s' }} />
              <div className="relative w-4 h-4 rounded-full bg-gold-400 border border-gold-100 shadow-lg flex items-center justify-center text-[7px] text-zinc-950 font-bold font-mono">
                +
              </div>
              <div className="absolute bottom-5 bg-abyss-950/90 text-gold-50 border border-gold-300/30 text-[10px] font-display pointer-events-none py-1 px-2.5 rounded opacity-0 group-hover/hotspot:opacity-100 duration-300 whitespace-nowrap">
                THERMAL GROTTO ENTRIES
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic vignette / framing shadows */}
        <div className="absolute inset-0 pointer-events-none border-2 border-gold-300/10 rounded-2xl shadow-inner shadow-black/80" />
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/80 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/80 to-transparent pointer-events-none" />

        {/* Prompt Overlay Guide */}
        {showHelper && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-abyss-950/80 p-5 rounded-xl border border-gold-300/20 backdrop-blur-md text-center max-w-xs animate-pulse">
              <ArrowLeftRight className="w-8 h-8 text-gold-300 mx-auto mb-2.5" />
              <h5 className="text-xs font-display font-medium text-gold-200 uppercase tracking-widest">DRAG TO EXPLORE VR</h5>
              <p className="text-[10px] text-zinc-400 font-sans mt-1">
                Grab background and swipe slowly left or right to rotate visual panorama and explore viewpoints. Connect earphones for synthesized audio soundscapes.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Compass Compass Heading Indicator */}
      <div className="bg-abyss-900 border-t border-gold-300/15 py-3.5 px-6 flex items-center justify-between text-zinc-500 font-mono text-[10px] tracking-widest uppercase">
        <div className="flex items-center gap-3">
          <Compass className="w-3.5 h-3.5 text-gold-300/80" />
          <span className="text-gold-300">{getHeadingString(currentAngle)}</span>
        </div>

        {/* Decorative dynamic dial graphics */}
        <div className="hidden sm:flex items-center gap-1.5 text-[8px] text-zinc-600 font-mono overflow-hidden max-w-xs leading-none">
          <span>W</span>
          <span className={currentAngle >= 250 && currentAngle <= 290 ? 'text-gold-200 font-bold' : ''}>...</span>
          <span className={currentAngle >= 290 && currentAngle <= 335 ? 'text-gold-200 font-bold' : ''}>NW</span>
          <span>...</span>
          <span className={currentAngle >= 335 || currentAngle <= 25 ? 'text-gold-200 font-bold' : ''}>N</span>
          <span>...</span>
          <span className={currentAngle >= 25 && currentAngle <= 70 ? 'text-gold-200 font-bold' : ''}>NE</span>
          <span>...</span>
          <span className={currentAngle >= 70 && currentAngle <= 110 ? 'text-gold-200 font-bold' : ''}>E</span>
        </div>

        <div>
          <span>SYSTEM READY</span>
        </div>
      </div>

    </div>
  );
}
