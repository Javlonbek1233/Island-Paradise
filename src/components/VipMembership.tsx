/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { UserProfile } from '../types';
import { Award, ShieldCheck, HelpCircle, Star, Crown, Layers, Sparkles } from 'lucide-react';

interface VipMembershipProps {
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export default function VipMembership({ userProfile, onUpdateProfile }: VipMembershipProps) {
  const [userName, setUserName] = useState(userProfile.name);
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D Card tilt dynamic variables
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  // VIP Tiers information
  const TIERS = [
    {
      id: 'imperial',
      name: 'Imperial Member',
      cost: '$150,000 / YR',
      colorClass: 'from-zinc-900 via-neutral-800 to-zinc-900 border-zinc-500/30',
      textShadow: 'text-zinc-300',
      details: 'Priority booking on all private island villas, complete access to vintage yacht cruisers, and local chef arrangements.',
      badge: Crown,
      pointsMultiplier: 1.5
    },
    {
      id: 'royal',
      name: 'Royal Patron',
      cost: '$500,000 / YR',
      colorClass: 'from-blue-950 via-slate-900 to-amber-950/40 border-amber-300/25',
      textShadow: 'text-amber-200',
      details: 'Comprehensive luxury packages included, private helicopter safaris, and guaranteed peak-time bookings.',
      badge: Crown,
      pointsMultiplier: 2.5
    },
    {
      id: 'sovereign',
      name: 'Sovereign Sovereign',
      cost: '$1,500,000 / YR',
      colorClass: 'from-abyss-950 via-purple-950/30 to-slate-900 border-gold-300/40',
      textShadow: 'text-gold-200',
      details: 'Full island lockdowns, deep sea research submarine dives, exclusive orbital tracking auroral flights, and 24/7 Chief Attaché care.',
      badge: Sparkles,
      pointsMultiplier: 5.0
    }
  ];

  // Rotate card physically on cursor movement (physics card tilt)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Position of mouse inside card
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Degrees of tilt (between -15 and 15 deg)
    const rY = ((mouseX / width) - 0.5) * 25;
    const rX = (((mouseY / height) - 0.5) * -25);
    
    setRotateY(rY);
    setRotateX(rX);
    
    // Glare position percentage
    setGlareX((mouseX / width) * 100);
    setGlareY((mouseY / height) * 100);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const handleSelectTier = (tierId: 'sovereign' | 'royal' | 'imperial') => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const suffix = tierId.toUpperCase().slice(0, 3);
    
    onUpdateProfile({
      ...userProfile,
      name: userName || "Esteemed Sovereign",
      vipTier: tierId,
      membershipNumber: `IP-${randomNum}-${suffix}`
    });
  };

  const activeTier = TIERS.find(t => t.id === userProfile.vipTier) || TIERS[1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-white">
      
      {/* Selection Control Panel (Left Column) */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-abyss-900 p-6 rounded-2xl border border-gold-300/10 shadow-xl">
        <div>
          <h3 className="text-lg font-serif text-gold-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-gold-300 animate-pulse" />
            Elite Membership Registry
          </h3>
          <p className="text-[11px] text-zinc-400 font-sans mt-1.5 leading-relaxed">
            Register your identity below and claim your digital cryptographic passport. Each tier confers unmatched access to our global private sanctuaries.
          </p>

          {/* User Name Input */}
          <div className="mt-5">
            <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5">
              Passport Holder Legal Name
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="E.g., Lord Alexander Belmont"
              className="w-full bg-abyss-950 border border-gold-300/10 focus:border-gold-300/35 hover:border-gold-300/20 text-xs px-4 py-2.5 rounded-lg text-white outline-none font-sans"
            />
          </div>

          {/* Tier Buttons Selection */}
          <div className="mt-5 space-y-3">
            <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5">
              Select Sovereign Alignment
            </label>
            {TIERS.map((t) => {
              const Badge = t.badge;
              const isSelected = userProfile.vipTier === t.id;

              return (
                <button
                  key={t.id}
                  onClick={() => handleSelectTier(t.id as any)}
                  className={`w-full text-left p-3 rounded-lg border flex items-center justify-between transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-gold-400/10 border-gold-300 shadow-md shadow-gold-400/5'
                      : 'bg-abyss-950 hover:bg-gold-400/5 border-gold-300/10 hover:border-gold-300/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                      isSelected ? 'bg-gold-400/10 border-gold-300 text-gold-300' : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                    }`}>
                      <Badge className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-display font-semibold text-gold-100">{t.name}</h4>
                      <p className="text-[9px] font-mono text-zinc-400 mt-0.5">{t.cost}</p>
                    </div>
                  </div>
                  
                  {isSelected && (
                    <div className="bg-gold-400 text-abyss-950 rounded-full px-2.5 py-0.5 text-[8px] font-mono font-bold uppercase tracking-widest">
                      ACTIVE TIER
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gold-300/10 flex items-center gap-2 text-[9px] font-mono text-zinc-500">
          <ShieldCheck className="w-4 h-4 text-emerald-ocean shrink-0" />
          <span>VAULT ENCRYPTED & SANCTIONED PURSUANT UNDER CARIBBEAN SEA CODE REFS.</span>
        </div>
      </div>

      {/* Render 3D Perspective Member Card View (Right Column) */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center">
        <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3.5">
          GENUINE CRYPTOGRAPHIC PASSPORT (HOVER TO ROTATE)
        </label>
        
        {/* Dynamic Tilt Arena */}
        <div className="perspective-1000 w-full max-w-[450px]">
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: isHovered
                ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`
                : 'rotateX(0deg) rotateY(0deg) scale(1)',
              transition: isHovered ? 'none' : 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className={`w-full h-[250px] rounded-2xl p-6 relative preserve-3d overflow-hidden border shadow-2xl flex flex-col justify-between bg-gradient-to-br ${activeTier.colorClass}`}
          >
            {/* Holographic Glare overlay layer */}
            {isHovered && (
              <div
                className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30 transition-all"
                style={{
                  background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(222, 193, 90, 0.95) 0%, transparent 60%)`
                }}
              />
            )}

            {/* Glowing gold threads structure */}
            <div className="absolute inset-0 bg-shimmer pointer-events-none opacity-5 pr-2.5" />

            {/* Top Row: Logo & Chip */}
            <div className="flex justify-between items-start preserve-3d" style={{ transform: 'translateZ(30px)' }}>
              <div>
                <h3 className="text-sm font-display tracking-widest text-gold-200">ISLAND PARADISE</h3>
                <p className="text-[8px] font-mono text-zinc-500 mt-0.5 tracking-widest">SOVEREIGN PRIVILEGE</p>
              </div>
              
              {/* Premium microchip visual */}
              <div className="w-9 h-7 rounded bg-gradient-to-b from-gold-100 via-gold-300 to-gold-500 border border-gold-300/25 relative flex flex-col p-1.5 justify-between">
                <div className="w-full h-[1px] bg-zinc-950/25" />
                <div className="w-full h-[1px] bg-zinc-950/25" />
                <div className="w-full h-[1px] bg-zinc-950/25" />
                {/* inner chip square */}
                <div className="absolute inset-2 border border-zinc-950/30 rounded-sm" />
              </div>
            </div>

            {/* Middle Row: Name & Card Number */}
            <div className="preserve-3d" style={{ transform: 'translateZ(40px)' }}>
              <p className="text-sm font-mono tracking-[4px] text-zinc-200 uppercase truncate">
                {userProfile.name ? userProfile.name : "SOVEREIGN VISITOR"}
              </p>
              <div className="flex gap-4 items-center mt-2 text-[10px] font-mono text-gold-300/70">
                <span>PASSPORT: {userProfile.membershipNumber}</span>
                <span>EXP: 12 / 31</span>
              </div>
            </div>

            {/* Bottom Row: Tier Indicator & Signature */}
            <div className="flex justify-between items-end preserve-3d" style={{ transform: 'translateZ(32px)' }}>
              <div>
                <p className="text-[9px] text-zinc-500 font-mono">STATUS ACCESS</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <activeTier.badge className="w-3.5 h-3.5 text-gold-300" />
                  <span className={`text-xs font-display font-medium tracking-wide uppercase ${activeTier.textShadow}`}>
                    {activeTier.name}
                  </span>
                </div>
              </div>

              {/* Decorative signature mark */}
              <div className="text-right">
                <span className="text-[14px] italic font-serif text-zinc-400 font-medium">Island Paradise</span>
                <p className="text-[7px] font-mono text-zinc-600 mt-0.5 leading-none">AUTHORIZED SIGNATURE</p>
              </div>
            </div>

          </div>
        </div>

        {/* Selected Tier Perks Summary */}
        <div className="mt-6 w-full max-w-[450px] bg-abyss-950/90 p-4 rounded-xl border border-gold-300/15">
          <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5">Conferred Privileges</p>
          <p className="text-xs text-zinc-300 leading-relaxed font-sans">{activeTier.details}</p>
          <div className="flex gap-4 mt-3 text-[10.5px] font-mono text-gold-200">
            <div>
              <span className="text-zinc-500">REWARD POINT FACTOR:</span> <span className="text-gold-300">{activeTier.pointsMultiplier}X</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
