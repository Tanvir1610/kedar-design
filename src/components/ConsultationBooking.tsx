/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, Clock, Sparkles, MessageSquare, Briefcase, Check, Info } from 'lucide-react';
import { ConsultationRequest } from '../types';
import { studioInfo } from '../data';

interface ConsultationBookingProps {
  prefilledServiceType: string;
  prefilledNotes: string;
  onClearPrefills: () => void;
}

export default function ConsultationBooking({
  prefilledServiceType,
  prefilledNotes,
  onClearPrefills,
}: ConsultationBookingProps) {
  // Local consultations history
  const [history, setHistory] = useState<ConsultationRequest[]>([]);

  // Form states
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [serviceType, setServiceType] = useState<string>("Luxury Residential Interiors");
  const [budgetRange, setBudgetRange] = useState<string>("₹15L - ₹30L");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [preferredTime, setPreferredTime] = useState<string>("10:00");
  const [notes, setNotes] = useState<string>("");

  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Synchronize initial pre-fills on load / change
  useEffect(() => {
    if (prefilledServiceType) {
      setServiceType(prefilledServiceType);
    }
  }, [prefilledServiceType]);

  useEffect(() => {
    if (prefilledNotes) {
      setNotes(prefilledNotes);
    }
  }, [prefilledNotes]);

  // Load submissions from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('kedar_bookings_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !phone || !preferredDate) {
      setNotification({
        type: 'error',
        message: 'Please complete all required fields (Name, Email, Phone, and Preferred Date).'
      });
      return;
    }

    const newRequest: ConsultationRequest = {
      id: `req_${Date.now()}`,
      name,
      email,
      phone,
      serviceType,
      budgetRange,
      preferredDate,
      preferredTime,
      notes,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'Confirmed'
    };

    const updatedHistory = [newRequest, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('kedar_bookings_history', JSON.stringify(updatedHistory));

    setNotification({
      type: 'success',
      message: `Thank you, ${name}! Your consultation for a ${serviceType} has been requested. We will reach you shortly.`
    });

    // Reset Form Fields (except pre-fills tracking)
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setPreferredDate("");
    onClearPrefills();

    // Auto clear notification
    setTimeout(() => {
      setNotification(null);
    }, 7000);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('kedar_bookings_history');
  };

  return (
    <div className="w-full flex flex-col xl:flex-row gap-8 bg-brand-cream/60 p-6 md:p-8 border border-brand-sand/70 rounded-2xl shadow-xl">
      
      {/* Left Column: Booking Form */}
      <div className="flex-1 space-y-6">
        <div>
          <span className="text-[10px] font-mono font-bold text-brand-oak uppercase tracking-widest block mb-1">
            Studio Engagement Portal
          </span>
          <h4 className="text-2xl font-serif font-bold text-brand-charcoal">
            Schedule an Architectural Consultation
          </h4>
          <p className="text-xs text-brand-charcoal/70 mt-1 leading-relaxed">
            Fill the details below to request a session with our design coordinators. Live virtual or face-to-face appointments are curated in our premium Bhayli studio.
          </p>
        </div>

        {notification && (
          <div className={`p-4 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 transition-all animate-fadeIn ${
            notification.type === 'success' 
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800' 
              : 'bg-red-50 border-red-300 text-red-800'
          }`}>
            <div className={`p-1 rounded-full text-white mt-0.5 shrink-0 ${notification.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
              <Check className="w-3 h-3" />
            </div>
            <div>
              <span className="font-semibold block">{notification.type === 'success' ? 'Appointment Initialized' : 'Verification Required'}</span>
              <span>{notification.message}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Name */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-brand-charcoal/70 uppercase tracking-widest block">
                Your Full Name <span className="text-brand-terracotta">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Patel"
                className="w-full px-4 py-2.5 rounded-none border border-brand-sand bg-brand-cream/40 focus:border-brand-oak focus:outline-brand-oak text-sm text-brand-charcoal"
              />
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-brand-charcoal/70 uppercase tracking-widest block">
                Email Address <span className="text-brand-terracotta">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ramesh@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-none border border-brand-sand bg-brand-cream/40 focus:border-brand-oak focus:outline-brand-oak text-sm text-brand-charcoal"
                />
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-brand-charcoal/50" />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-brand-charcoal/70 uppercase tracking-widest block">
                Contact Number <span className="text-brand-terracotta">*</span>
              </label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-4 py-2.5 rounded-none border border-brand-sand bg-brand-cream/40 focus:border-brand-oak focus:outline-brand-oak text-sm text-brand-charcoal"
                />
                <Phone className="absolute left-3.5 top-3 w-4 h-4 text-brand-charcoal/50" />
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-brand-charcoal/70 uppercase tracking-widest block">
                Target Budget Range
              </label>
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="w-full px-3 py-2.5 rounded-none border border-brand-sand bg-brand-cream/40 focus:border-brand-oak focus:outline-brand-oak text-sm text-brand-charcoal"
              >
                <option value="₹10L - ₹15L">₹10L - ₹15L (Compact Flat)</option>
                <option value="₹15L - ₹30L">₹15L - ₹30L (3BHK Flat / Office)</option>
                <option value="₹30L - ₹60L">₹30L - ₹60L (Gran Villa / Penthouse)</option>
                <option value="₹60L+">₹60L+ (Bespoke Luxury Estate)</option>
              </select>
            </div>

            {/* Service Type */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-brand-charcoal/70 uppercase tracking-widest block">
                Main Architectural Focus
              </label>
              <div className="relative">
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 rounded-none border border-brand-sand bg-brand-cream/40 focus:border-brand-oak focus:outline-brand-oak text-sm text-brand-charcoal"
                >
                  <option value="Luxury Residential Interiors">Luxury Residential Interiors</option>
                  <option value="High-End Corporate & Retail Architecture">High-End Corporate & Retail Architecture</option>
                  <option value="Bespoke Lighting & Feature Wall Elements">Bespoke Lighting & Feature Wall Elements</option>
                </select>
                <Briefcase className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-charcoal/50 pointer-events-none" />
              </div>
            </div>

            {/* Date Selection */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-brand-charcoal/70 uppercase tracking-widest block">
                Preferred Date <span className="text-brand-terracotta">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]} // Prevents selecting past dates
                  className="w-full pl-10 pr-4 py-2.5 rounded-none border border-brand-sand bg-brand-cream/40 focus:border-brand-oak focus:outline-brand-oak text-sm text-brand-charcoal"
                />
                <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-brand-charcoal/50" />
              </div>
            </div>

          </div>

          {/* Time Picker and Note */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-1 space-y-1">
              <label className="text-[10px] font-mono font-bold text-brand-charcoal/70 uppercase tracking-widest block">
                Time Slot
              </label>
              <div className="relative">
                <input
                  type="time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full pl-10 pr-2 py-2.5 rounded-none border border-brand-sand bg-brand-cream/40 focus:border-brand-oak focus:outline-brand-oak text-xs text-brand-charcoal"
                />
                <Clock className="absolute left-3.5 top-3 w-3.5 h-3.5 text-brand-charcoal/50" />
              </div>
            </div>

            {/* Notes */}
            <div className="md:col-span-3 space-y-1">
              <div className="flex justify-between">
                <label className="text-[10px] font-mono font-bold text-brand-charcoal/70 uppercase tracking-widest">
                  Specific Spaces & Custom Notes
                </label>
                {prefilledNotes && (
                  <span className="text-[9px] font-mono text-brand-terracotta font-semibold uppercase animate-pulse">
                    Estimate applied
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Discussing exposed brick, custom chandelier or furniture styles..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-none border border-brand-sand bg-brand-cream/40 focus:border-brand-oak focus:outline-brand-oak text-sm text-brand-charcoal"
                />
                <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-charcoal/50" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            id="submit-consultation-btn"
            className="w-full md:w-auto px-8 py-3 bg-brand-charcoal hover:bg-brand-oak-dark text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded cursor-pointer font-semibold shadow-md inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Confirm Consultation Booking</span>
          </button>
        </form>
      </div>

      {/* Right Column: Studio Information card & Holiday Notices */}
      <div className="w-full xl:w-80 flex flex-col justify-between space-y-6">
        
        {/* Verification Check panel */}
        <div className="p-5 rounded-xl bg-brand-sand/40 border border-brand-sand space-y-4">
          <span className="text-[10px] font-mono font-bold text-brand-oak uppercase tracking-widest block">
            Studio Verification
          </span>

          <dl className="space-y-3">
            <div>
              <dt className="text-[9px] font-mono text-brand-charcoal/50 uppercase">Registered Studio</dt>
              <dd className="text-xs font-semibold text-brand-charcoal">{studioInfo.address}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-mono text-brand-charcoal/50 uppercase">Coordinator Hotlines</dt>
              <dd className="text-xs font-semibold text-brand-charcoal hover:text-brand-oak transition">
                <a href={studioInfo.phoneLink}>{studioInfo.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[9px] font-mono text-brand-charcoal/50 uppercase font-bold">Standard Operating Hours</dt>
              <dd className="text-xs font-bold text-brand-charcoal mt-0.5">{studioInfo.hours}</dd>
            </div>
          </dl>

          {/* Regional alert about public holiday changes - specifically matching user hours notice */}
          <div className="p-3 bg-amber-50 border border-amber-200/60 rounded-lg flex gap-2 items-start">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-[10px] text-amber-800 leading-relaxed">
              <span className="font-bold block">Regional Notice</span>
              {studioInfo.hoursDisclaimer}
            </div>
          </div>
        </div>

        {/* Local consultations history (extremely immersive experience verifying client submissions) */}
        {history.length > 0 && (
          <div className="p-5 rounded-xl border border-brand-sand/50 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-bold text-brand-charcoal/50 uppercase tracking-widest">
                Your Sessions History
              </span>
              <button
                onClick={clearHistory}
                className="text-[9px] font-mono text-brand-terracotta hover:underline"
              >
                Clear Log
              </button>
            </div>

            <div className="max-h-40 overflow-y-auto space-y-2 pr-1.5 scrollbar-thin">
              {history.map((req) => (
                <div key={req.id} className="p-2.5 rounded bg-brand-cream border border-brand-sand text-[10px] leading-relaxed">
                  <div className="flex justify-between items-center font-bold">
                    <span className="text-brand-charcoal truncate max-w-[120px]">{req.serviceType.replace('Luxury ', '')}</span>
                    <span className="text-emerald-700 uppercase bg-emerald-50 px-1 rounded text-[8px]">
                      {req.status}
                    </span>
                  </div>
                  <div className="text-brand-charcoal/60 mt-0.5 font-mono">
                    Session: {req.preferredDate} @ {req.preferredTime}
                  </div>
                  <div className="text-brand-charcoal/50 mt-1 truncate">
                    Details: {req.notes || "None"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
