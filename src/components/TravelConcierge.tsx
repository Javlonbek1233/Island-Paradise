/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, ShieldAlert, LifeBuoy, ArrowRight, User } from 'lucide-react';
import { ChatMessage, UserProfile } from '../types';

interface TravelConciergeProps {
  userProfile: UserProfile;
}

export default function TravelConcierge({ userProfile }: TravelConciergeProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'concierge',
      text: `Greetings, ${userProfile.vipTier !== 'none' ? 'Your Grace' : 'Esteemed Guest'} ${userProfile.name}. I am your dedicated private attaché on this voyage. How may I orchestrate your next ultra-private island escape today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState('Orchestrating exclusive plans');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Elite preset questions for easy VIP user experience
  const PRESET_QUERIES = [
    "Draft a 3-day sovereign itinerary for Aurelia Island.",
    "Recommend a yacht cruise and private chef at Isola Della Luna.",
    "Explain Valhalla Ridge's helicopter auroral photo flights.",
    "Arrange a deep reef submarine explorer at Zephyr Cove."
  ];

  const statuses = [
    "Synthesizing luxury flight corridors...",
    "Securing private coral lagoon berths...",
    "Curating custom gastronomic menus...",
    "Coordinating helicopter flight paths...",
    "Fusing security detail coordinates..."
  ];

  useEffect(() => {
    // Cycle thinking status messages for absolute high-end fidelity immersion
    if (isLoading) {
      let index = 0;
      const statusInterval = setInterval(() => {
        index = (index + 1) % statuses.length;
        setStatusText(statuses[index]);
      }, 2500);
      return () => clearInterval(statusInterval);
    }
  }, [isLoading]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);
    setStatusText("Establishing securely with lifestyle planners...");

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `con-${Date.now()}`,
          sender: 'concierge',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);

    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'concierge',
          text: `Forgive me, but we encountered an offset in our global satellite relays. Error: ${err.message || 'System Connection Severed'}. Please verify your VIP Credentials or try again shortly.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputText);
    }
  };

  return (
    <div className="flex flex-col h-[550px] bg-abyss-900 rounded-2xl border border-gold-300/10 overflow-hidden shadow-2xl">
      {/* Concierge Title Bar */}
      <div className="bg-abyss-950 border-b border-gold-300/15 py-3.5 px-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-gold-300/35 bg-gold-400/5 flex items-center justify-center pulse-gold-glow">
            <Sparkles className="w-4 h-4 text-gold-300" />
          </div>
          <div>
            <h4 className="text-xs font-display font-semibold tracking-widest text-gold-100 uppercase">AI PORTFOLIO ATTACHÉ</h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-ocean animate-pulse" />
              <span className="text-[9px] font-mono text-zinc-500 uppercase">TIER: {userProfile.vipTier} SPECIALIST</span>
            </div>
          </div>
        </div>
        <div className="bg-gold-500/10 border border-gold-300/20 px-2.5 py-0.5 rounded text-[8px] font-mono text-gold-300 uppercase tracking-widest">
          SATELLITE ENCRYPTED
        </div>
      </div>

      {/* Preset VIP Queries */}
      {messages.length <= 1 && (
        <div className="px-5 py-3 bg-abyss-950/40 border-b border-gold-300/5">
          <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5">Preset Commendations:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PRESET_QUERIES.map((query, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(query)}
                className="text-left text-[10.5px] font-sans text-gold-200/80 hover:text-white bg-abyss-950/75 hover:bg-gold-400/5 px-2.5 py-1.5 rounded border border-gold-300/10 hover:border-gold-300/30 transition duration-300 flex items-center justify-between group cursor-pointer"
              >
                <span className="line-clamp-1">{query}</span>
                <ArrowRight className="w-3 h-3 text-gold-400 opacity-0 group-hover:opacity-100 duration-300 shrink-0 ml-1.5" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-abyss-950/20 scrollbar">
        {messages.map((msg) => {
          const isConcierge = msg.sender === 'concierge';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${isConcierge ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              <div className={`w-7 h-7 rounded-full shrink-0 border flex items-center justify-center text-xs ${
                isConcierge
                  ? 'bg-gold-400/5 border-gold-300/25 text-gold-300'
                  : 'bg-zinc-800 border-zinc-700 text-zinc-300'
              }`}>
                {isConcierge ? <Sparkles className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              </div>

              <div>
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed font-sans ${
                  isConcierge
                    ? 'bg-abyss-950 border border-gold-300/10 text-gold-100 rounded-tl-none font-serif'
                    : 'bg-gold-400 text-abyss-950 font-medium rounded-tr-none'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
                <p className={`text-[8px] font-mono text-zinc-600 mt-1 ${isConcierge ? 'text-left' : 'text-right'}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          );
        })}

        {/* Dynamic Thinking State */}
        {isLoading && (
          <div className="flex gap-3 max-w-[85%] mr-auto items-start">
            <div className="w-7 h-7 rounded-full bg-gold-400/10 border border-gold-300/20 flex items-center justify-center animate-spin">
              <Sparkles className="w-3.5 h-3.5 text-gold-300" />
            </div>
            <div>
              <div className="p-3.5 rounded-2xl bg-abyss-950 border border-gold-300/10 rounded-tl-none flex items-center gap-3">
                <div className="flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-300 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-300 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-300 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-[10px] font-mono text-gold-300/80 uppercase tracking-wider">{statusText}</span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Tray */}
      <div className="bg-abyss-950 border-t border-gold-300/15 p-4 flex gap-2.5 items-center">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyPress}
          disabled={isLoading}
          placeholder="Inquire about custom itineraries, island facilities, private superyachts..."
          className="flex-1 bg-abyss-900 border border-gold-300/10 focus:border-gold-300/35 hover:border-gold-300/20 text-xs px-4 py-2.5 rounded-xl text-white outline-none placeholder-zinc-500 font-sans tracking-wide transition duration-300 disabled:opacity-50"
        />
        <button
          onClick={() => handleSendMessage(inputText)}
          disabled={isLoading || !inputText.trim()}
          className="w-10 h-10 rounded-xl bg-gold-400 hover:bg-gold-500 text-abyss-950 flex items-center justify-center transition duration-300 cursor-pointer shadow-lg shadow-gold-400/10 shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
