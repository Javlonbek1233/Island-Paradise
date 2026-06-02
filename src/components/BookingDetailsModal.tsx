/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Island, UserProfile, Booking } from '../types';
import { X, Shield, Calendar, CreditCard, ChevronRight, CheckCircle, Printer, Sparkles, AlertCircle } from 'lucide-react';

interface BookingDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  selectedIsland: Island;
  itemType: 'villa' | 'yacht' | 'package';
  itemId: string;
  onAddBooking: (booking: Booking) => void;
}

export default function BookingDetailsModal({
  isOpen,
  onClose,
  userProfile,
  selectedIsland,
  itemType,
  itemId,
  onAddBooking
}: BookingDetailsModalProps) {
  // Booking forms state
  const [nights, setNights] = useState(3);
  const [startDate, setStartDate] = useState('2026-07-15');
  const [endDate, setEndDate] = useState('2026-07-18');
  
  // Payment simulation state
  const [cardHolder, setCardHolder] = useState(userProfile.name);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isFocusedCvv, setIsFocusedCvv] = useState(false);
  
  // Checkout flow state
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'success'>('details');
  const [processingStatus, setProcessingStatus] = useState('Initiating cryptographic handshakes...');
  const [generatedTicket, setGeneratedTicket] = useState<Booking | null>(null);

  // Calculate pricing data
  let itemName = '';
  let unitPrice = 0;
  let label = '';
  
  if (itemType === 'villa') {
    const villa = selectedIsland.villas.find(v => v.id === itemId) || selectedIsland.villas[0];
    itemName = villa?.name || 'Exclusive Villa';
    unitPrice = villa?.pricePerNight || selectedIsland.pricePerNight;
    label = `/ night`;
  } else if (itemType === 'yacht') {
    const yacht = selectedIsland.yachts.find(y => y.id === itemId) || selectedIsland.yachts[0];
    itemName = yacht?.name || 'Charter Yacht';
    unitPrice = yacht?.pricePerDay || 15000;
    label = `/ day`;
  } else {
    const pkg = selectedIsland.packages.find(p => p.id === itemId) || selectedIsland.packages[0];
    itemName = pkg?.name || 'Curated Package';
    unitPrice = pkg?.price || 10000;
    label = ` flat rate`;
  }

  // Auto-set the end date if nights or start date changes
  useEffect(() => {
    try {
      const s = new Date(startDate);
      if (!isNaN(s.getTime())) {
        s.setDate(s.getDate() + (itemType === 'package' ? 1 : nights));
        setEndDate(s.toISOString().split('T')[0]);
      }
    } catch {}
  }, [startDate, nights, itemType]);

  if (!isOpen) return null;

  const subTotal = itemType === 'package' ? unitPrice : unitPrice * nights;
  const conciergeServiceCharge = Math.round(subTotal * 0.05); // 5% elite service fee
  const luxuryPremiumTaxes = Math.round(subTotal * 0.08); // 8% luxury carbon tax
  const totalPrice = subTotal + conciergeServiceCharge + luxuryPremiumTaxes;

  // Format credit card numbers beautifully with spaces (Stripe-like)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let clean = e.target.value.replace(/\D/g, '');
    if (clean.length > 16) clean = clean.slice(0, 16);
    const groups = clean.match(/.{1,4}/g);
    setCardNumber(groups ? groups.join(' ') : clean);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let clean = e.target.value.replace(/\D/g, '');
    if (clean.length > 4) clean = clean.slice(0, 4);
    if (clean.length >= 2) {
      setCardExpiry(`${clean.slice(0, 2)} / ${clean.slice(2, 4)}`);
    } else {
      setCardExpiry(clean);
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let clean = e.target.value.replace(/\D/g, '');
    if (clean.length > 3) clean = clean.slice(0, 3);
    setCardCvv(clean);
  };

  const executeCheckout = () => {
    if (!userNameValidator() || !cardNumValidator() || !cardExpiry || !cardCvv) {
      alert("Please complete all VIP payment coordinates securely.");
      return;
    }

    setStep('processing');
    
    // Animate high-end transaction nodes
    const statuses = [
      "Establishing connection to Zurich SWIFT routes...",
      "Executing security clearances with Federal Air Space protocols...",
      "Negotiating title deeds with sovereign land registries...",
      "Authorizing dynamic credit lines via secure Swiss Bank corridors...",
      "Finalizing luxury boarding passes and reservation tickets..."
    ];

    let count = 0;
    const interval = setInterval(() => {
      if (count < statuses.length - 1) {
        setProcessingStatus(statuses[count]);
        count++;
      } else {
        clearInterval(interval);
        
        // Success checkout! Write booking object
        const finalBooking: Booking = {
          id: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
          userId: userProfile.id,
          itemType,
          itemName,
          itemId,
          islandId: selectedIsland.id,
          islandName: selectedIsland.name,
          startDate,
          endDate,
          totalPrice,
          status: 'confirmed',
          guestName: cardHolder || userProfile.name,
          guestEmail: userProfile.email || "sovereign@islandparadise.lux",
          createdAt: new Date().toISOString()
        };

        onAddBooking(finalBooking);
        setGeneratedTicket(finalBooking);
        setStep('success');
      }
    }, 1800);
  };

  const userNameValidator = () => {
    return cardHolder.trim().length > 3;
  };

  const cardNumValidator = () => {
    return cardNumber.replace(/\s/g, '').length === 16;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-abyss-900 border border-gold-300/15 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row text-white min-h-[500px]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 bg-abyss-950/60 p-2 rounded-full border border-gold-300/10 text-zinc-400 hover:text-white transition duration-300 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {step !== 'success' ? (
          <>
            {/* Left Column: Line Items / Fee Summary */}
            <div className="w-full md:w-1/2 p-7 bg-abyss-950/55 border-r border-gold-300/10 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-gold-300 uppercase">Selected Package Reservation</span>
                <h3 className="text-2xl font-serif text-gold-100 mt-1">{selectedIsland.name}</h3>
                <p className="text-xs text-zinc-400 font-sans mt-0.5">{selectedIsland.location}</p>

                {/* Reservation specifications */}
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between items-center bg-abyss-900/50 p-3 rounded-lg border border-gold-300/5">
                    <div>
                      <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest leading-none">RESTORATION TARGET</p>
                      <h4 className="text-xs font-display font-medium text-gold-100 mt-1.5">{itemName}</h4>
                    </div>
                    <span className="text-xs font-mono text-gold-300">
                      ${unitPrice.toLocaleString()}{label}
                    </span>
                  </div>

                  {/* Dates Scheduler */}
                  {step === 'details' && (
                    <div className="grid grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5">ARRIVAL DATE</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-gold-300/40 pointer-events-none" />
                          <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="bg-abyss-950 border border-gold-300/10 hover:border-gold-300/25 pl-10 pr-3 py-2.5 rounded text-xs text-white outline-none w-full"
                          />
                        </div>
                      </div>
                      
                      {itemType !== 'package' ? (
                        <div>
                          <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5">DURATION (NIGHTS)</label>
                          <select
                            value={nights}
                            onChange={(e) => setNights(Number(e.target.value))}
                            className="bg-abyss-950 border border-gold-300/10 hover:border-gold-300/25 px-3 py-2.5 rounded text-xs text-gold-100 outline-none w-full"
                          >
                            {[3, 4, 5, 7, 10, 14, 30].map(n => (
                              <option key={n} value={n}>{n} nights</option>
                            ))}
                          </select>
                        </div>
                      ) : (
                        <div>
                          <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5">DEPARTURE DATE</label>
                          <input
                            type="text"
                            value={endDate}
                            disabled
                            className="bg-zinc-800/40 border border-gold-300/5 px-3.5 py-2.5 rounded text-xs text-zinc-400 w-full"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Pricing Balance Table */}
                  <div className="pt-4 border-t border-gold-300/10 space-y-2 text-xs font-sans">
                    <div className="flex justify-between text-zinc-400">
                      <span>Base Reservation Cost:</span>
                      <span className="font-mono text-zinc-100">
                        ${subTotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Bespoke 24/7 Butler Service (5%):</span>
                      <span className="font-mono text-zinc-100">
                        ${conciergeServiceCharge.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Sovereign Environmental Care (8%):</span>
                      <span className="font-mono text-zinc-100">
                        ${luxuryPremiumTaxes.toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex justify-between pt-3 border-t border-gold-300/15 text-gold-300 font-display font-semibold text-sm">
                      <span>EXCHANGE TOTAL:</span>
                      <span className="font-mono">${totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
                <Shield className="w-4 h-4 text-gold-400" />
                <span>PCI-DSS MERCHANT VAULT SECURE</span>
              </div>
            </div>

            {/* Right Column: Processing Forms Stage */}
            <div className="w-full md:w-1/2 p-7 flex flex-col justify-between">
              {step === 'details' && (
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg font-serif text-gold-100">Preserve Your Allocation</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                      Verify your coordinates. After proceeding, you will enter our private cryptographic sandbox vault to settle the reservation securely.
                    </p>

                    <div className="mt-6 space-y-4">
                      {/* Guest Details */}
                      <div>
                        <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1">REGISTERED BENEFICIARY</label>
                        <p className="text-xs bg-zinc-800/40 p-3 rounded text-zinc-300 font-sans border border-gold-300/5">{userProfile.name}</p>
                      </div>
                      <div>
                        <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1">DIPLOMATIC CONTACT EMAIL</label>
                        <p className="text-xs bg-zinc-800/40 p-3 rounded text-zinc-300 font-mono border border-gold-300/5">{userProfile.email}</p>
                      </div>
                      <div>
                        <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1 font-semibold text-gold-300">TIER CLASS PRIVILEGES</label>
                        <p className="text-xs bg-gold-400/5 p-3 rounded text-gold-200/90 font-sans border border-gold-300/10 uppercase tracking-widest font-display font-medium">
                          {userProfile.vipTier} VIP PRIVILEGES APPLIED
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setStep('payment')}
                    className="w-full mt-8 bg-gold-400 hover:bg-gold-500 text-abyss-950 font-display font-semibold tracking-widest text-xs py-3.5 rounded-xl transition duration-500 shadow-xl shadow-gold-400/5 cursor-pointer flex items-center justify-center gap-1"
                  >
                    SELECT PAYMENT VAULT
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {step === 'payment' && (
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg font-serif text-gold-100">Bespoke Vault Settlement</h4>
                    <p className="text-[11px] text-zinc-400 mt-1">
                      Enter your premium credentials below. Sign sandbox transactions using any dummy details.
                    </p>

                    {/* Interactive credit card flipping */}
                    <div className="mt-5 mb-6 w-full max-w-[320px] h-[180px] mx-auto perspective-1000">
                      <div
                        style={{
                          transform: isFocusedCvv ? 'rotateY(180deg)' : 'rotateY(0deg)',
                          transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                        className="w-full h-full relative preserve-3d"
                      >
                        {/* Front of simulated Card */}
                        <div className="absolute inset-0 backface-hidden bg-gradient-to-tr from-zinc-900 to-neutral-800 border border-gold-300/20 rounded-xl p-4 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <span className="text-[9px] font-mono tracking-widest text-gold-300/80">SANDBOX CARD</span>
                            <CreditCard className="w-6 h-6 text-gold-300" />
                          </div>
                          
                          {/* Card Number display */}
                          <div className="text-sm font-mono tracking-[4px] text-center text-zinc-100 my-2">
                            {cardNumber || '•••• •••• •••• ••••'}
                          </div>

                          <div className="flex justify-between items-end text-[8px] font-mono">
                            <div>
                              <p className="text-zinc-500">CARDHOLDER</p>
                              <p className="text-zinc-200 uppercase truncate max-w-[140px]">{cardHolder || 'Alexander Belmont'}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-zinc-500">EXP</p>
                              <p className="text-zinc-200">{cardExpiry || 'MM / YY'}</p>
                            </div>
                          </div>
                        </div>

                        {/* Back of Card */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-tr from-zinc-900 to-neutral-800 border border-gold-300/20 rounded-xl p-4 flex flex-col justify-between text-left">
                          <div className="w-full h-8 bg-black -mx-4 mt-2" />
                          <div>
                            <p className="text-[7px] font-mono text-zinc-500">SIGNATURE PANEL</p>
                            <div className="w-full h-6 bg-zinc-200 text-zinc-900 rounded flex items-center justify-end px-3 font-mono text-xs italic">
                              {cardCvv || '•••'}
                            </div>
                          </div>
                          <p className="text-[7px] font-mono text-zinc-600">The credentials supplied represent secure sandbox tokens.</p>
                        </div>
                      </div>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1">CARDHOLDER NAME</label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="Lord Alexander Belmont"
                          className="w-full bg-abyss-950 border border-gold-300/10 focus:border-gold-300/35 hover:border-gold-300/20 text-xs px-3.5 py-2.5 rounded text-white outline-none font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1">CARD NUMBER</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="•••• •••• •••• ••••"
                          className="w-full bg-abyss-950 border border-gold-300/10 focus:border-gold-300/35 hover:border-gold-300/20 text-xs px-3.5 py-2.5 rounded text-white outline-none font-mono"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1">EXPIRY DATE</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={handleExpiryChange}
                            placeholder="MM / YY"
                            className="w-full bg-abyss-950 border border-gold-300/10 focus:border-gold-300/35 hover:border-gold-300/20 text-xs px-3.5 py-2.5 rounded text-white outline-none font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest mb-1">CVV CODE</label>
                          <input
                            type="password"
                            value={cardCvv}
                            onChange={handleCvvChange}
                            onFocus={() => setIsFocusedCvv(true)}
                            onBlur={() => setIsFocusedCvv(false)}
                            placeholder="•••"
                            className="w-full bg-abyss-950 border border-gold-300/10 focus:border-gold-300/35 hover:border-gold-300/20 text-xs px-3.5 py-2.5 rounded text-white outline-none font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-8">
                    <button
                      onClick={() => setStep('details')}
                      className="text-xs font-display tracking-widest text-zinc-400 hover:text-white px-4 py-3.5 border border-gold-300/10 rounded-xl"
                    >
                      BACK
                    </button>
                    <button
                      onClick={executeCheckout}
                      className="flex-1 bg-gold-400 hover:bg-gold-500 text-abyss-950 font-display font-semibold tracking-widest text-xs py-3.5 rounded-xl transition duration-500 shadow-xl shadow-gold-400/5 cursor-pointer text-center"
                    >
                      SECURE CHECKOUT (${totalPrice.toLocaleString()})
                    </button>
                  </div>
                </div>
              )}

              {step === 'processing' && (
                <div className="flex-1 flex flex-col justify-center items-center text-center py-10">
                  {/* Glowing spinner */}
                  <div className="relative w-16 h-16 rounded-full border-2 border-gold-300/10 border-t-gold-300 animate-spin flex items-center justify-center mb-6">
                    <Shield className="w-6 h-6 text-gold-300 animate-pulse" />
                  </div>
                  <h4 className="text-md font-serif text-gold-100">PROCURING TRANS-CORRIDORS</h4>
                  <p className="text-[11px] text-zinc-400 italic font-mono mt-2 uppercase tracking-wide max-w-xs leading-relaxed animate-pulse">
                    {processingStatus}
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Step SUCCESS (Visual Ticket printable) */
          <div className="w-full p-8 flex flex-col justify-between items-center text-center">
            <div className="max-w-xl">
              <div className="w-14 h-14 bg-gold-400/10 rounded-full border border-gold-300/40 text-gold-300 flex items-center justify-center mx-auto mb-5 pulse-gold-glow">
                <CheckCircle className="w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-serif text-gold-100 uppercase tracking-wide">ALLOCATION COMMITTED</h3>
              <p className="text-xs text-zinc-300 leading-relaxed max-w-md mx-auto mt-2 font-sans">
                Your sovereign private sanctuary coordinates are officially wired and logged in our system. A physical document copy was dispatched to your email credentials.
              </p>

              {/* Physical boarding ticket visual */}
              <div id="physical-vip-ticket" className="mt-8 bg-abyss-950 border border-gold-300/35 rounded-xl p-6 relative tracking-wide text-left flex flex-col justify-between overflow-hidden">
                {/* Holographic lines */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold-400/5 rounded-full filter blur-xl" />
                
                <div className="flex justify-between items-start border-b border-gold-300/20 pb-4">
                  <div>
                    <h5 className="text-[12px] font-display font-semibold tracking-widest text-gold-300">ISLAND PARADISE VIP TICKET</h5>
                    <p className="text-[8px] font-mono text-zinc-500 mt-0.5">SOVEREIGN BOARDING PROTOCOLS</p>
                  </div>
                  <div className="bg-gold-500/15 border border-gold-300/35 px-2.5 py-0.5 rounded text-[8px] text-gold-200 font-mono">
                    {generatedTicket?.id}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 my-5 text-xs font-sans text-zinc-400">
                  <div>
                    <span className="text-[8px] font-mono text-zinc-600 block leading-none">PRIMARY PASSPORT HOLDER</span>
                    <span className="text-zinc-100 font-medium font-serif mt-1 block uppercase truncate">{generatedTicket?.guestName}</span>
                  </div>
                  
                  <div>
                    <span className="text-[8px] font-mono text-zinc-600 block leading-none">DESTINATION CORRIDORS</span>
                    <span className="text-zinc-100 font-medium font-serif mt-1 block uppercase">{generatedTicket?.islandName}</span>
                  </div>

                  <div>
                    <span className="text-[8px] font-mono text-zinc-600 block leading-none">TARGET ASSET / SERVICES</span>
                    <span className="text-gold-300 font-display font-medium mt-1 block uppercase">{generatedTicket?.itemName}</span>
                  </div>

                  <div>
                    <span className="text-[8px] font-mono text-zinc-600 block leading-none">SCHEDULED DEPARTURES</span>
                    <span className="text-zinc-100 font-mono mt-1 block">{generatedTicket?.startDate}</span>
                  </div>
                </div>

                <div className="border-t border-gold-300/15 pt-4 flex justify-between items-end text-[8px] font-mono text-zinc-500">
                  <div>
                    <p>SYSTEM CODE: IP-IPR-ZUR-SWIFT</p>
                    <p className="mt-0.5 text-zinc-600">AUTHORIZED PURSUANT UNDER CARIBBEAN SEA CODE REFS.</p>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-xs font-bold text-gold-300 font-mono">${generatedTicket?.totalPrice.toLocaleString()} USD</span>
                    <p className="text-[7px]">SOCIETE GENERALE RECT.</p>
                  </div>
                </div>
              </div>

              {/* Prints ticket using browser printing or simply alert success */}
              <div className="flex gap-3 justify-center mt-8">
                <button
                  onClick={() => {
                    const printContents = document.getElementById('physical-vip-ticket')?.innerHTML;
                    if (printContents) {
                      const originalContents = document.body.innerHTML;
                      document.body.innerHTML = `<div style="background-color: #06090f; color:#ffffff; padding:100px; min-height:100vh;">${printContents}</div>`;
                      window.print();
                      window.location.reload();
                    }
                  }}
                  className="bg-zinc-800 hover:bg-zinc-700 font-display tracking-widest text-[11px] font-medium text-white px-4 py-2.5 rounded-lg border border-zinc-700 cursor-pointer flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  PRINT VIP TICKET
                </button>
                <button
                  onClick={onClose}
                  className="bg-gold-400 hover:bg-gold-500 text-abyss-950 font-display font-semibold tracking-widest text-[11px] px-6 py-2.5 rounded-lg cursor-pointer"
                >
                  DISMISS
                </button>
              </div>

            </div>
          </div>
        )}
      </div>

    </div>
  );
}
