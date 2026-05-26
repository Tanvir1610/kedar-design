/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calculator, Sparkles, Check, ArrowRight, CornerDownRight } from 'lucide-react';

interface QuoteEstimatorProps {
  onApplyEstimate: (data: { serviceType: string; notes: string }) => void;
}

export default function QuoteEstimator({ onApplyEstimate }: QuoteEstimatorProps) {
  const [buildType, setBuildType] = useState<string>("villa");
  const [area, setArea] = useState<number>(2500);
  const [finishGrade, setFinishGrade] = useState<string>("elite");
  const [addons, setAddons] = useState<{ brickWall: boolean; woodCeiling: boolean; smartLights: boolean }>({
    brickWall: true,
    woodCeiling: true,
    smartLights: false,
  });

  const [estimate, setEstimate] = useState<{ min: number; max: number; installDuration: string }>({ min: 0, max: 0, installDuration: "" });
  const [isApplied, setIsApplied] = useState<boolean>(false);

  // Recalculate cost when selections change
  useEffect(() => {
    // Base rates per Sq.Ft
    let ratePerSqFt = 2000;
    if (finishGrade === "premium") ratePerSqFt = 1800;
    if (finishGrade === "elite") ratePerSqFt = 2800;
    if (finishGrade === "heritage") ratePerSqFt = 4100;

    // Adjust rate lightly based on buildType complexity
    let complexityMultiplier = 1;
    if (buildType === "penthouse") complexityMultiplier = 1.1;
    if (buildType === "office") complexityMultiplier = 1.05;
    if (buildType === "lobby") complexityMultiplier = 1.2;

    const baseCost = area * ratePerSqFt * complexityMultiplier;

    // Flat Addon prices
    let addonsCost = 0;
    if (addons.brickWall) addonsCost += 140000;
    if (addons.woodCeiling) addonsCost += 280000;
    if (addons.smartLights) addonsCost += 95000;

    const totalEstimate = baseCost + addonsCost;
    const min = Math.round(totalEstimate * 0.95);
    const max = Math.round(totalEstimate * 1.12);

    // Timeline calculations
    let duration = "12 - 14 Weeks";
    if (area < 1500) duration = "8 - 10 Weeks";
    else if (area > 4000) duration = "16 - 20 Weeks";

    setEstimate({ min, max, installDuration: duration });
    setIsApplied(false);
  }, [buildType, area, finishGrade, addons]);

  const handleApply = () => {
    const selectedFinishLabel = 
      finishGrade === "premium" ? "Premium Veneer Grade" :
      finishGrade === "elite" ? "Elite Brick & Teakwood Accent Grade" : "Bespoke Heritage Gold-Detail Grade";

    const detailText = `Auto-applied estimator: Type: ${buildType.toUpperCase()} (${area} sq.ft), Finish: ${selectedFinishLabel}, Addons: ${
      [addons.brickWall ? 'Brick Accent Wall' : '', addons.woodCeiling ? 'Wood Ceiling & Chandelier' : '', addons.smartLights ? 'Smart Dim Ambient Light' : ''].filter(Boolean).join(', ') || 'None'
    }. Projected: ₹${(estimate.min / 100000).toFixed(1)}L - ₹${(estimate.max / 100000).toFixed(1)}L.`;
    
    // Choose appropriate mapped service
    let serviceMap = "Luxury Residential Interiors";
    if (buildType === "office" || buildType === "lobby") {
      serviceMap = "High-End Corporate & Retail Architecture";
    }

    onApplyEstimate({
      serviceType: serviceMap,
      notes: detailText
    });
    
    setIsApplied(true);
    setTimeout(() => setIsApplied(false), 3000);

    // Scroll to booking form
    const element = document.getElementById("booking-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="bg-brand-cream border border-brand-sand rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
      
      {/* Left side: Selections Form */}
      <div className="flex-1 p-6 md:p-8 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-brand-terracotta mb-2">
            <Calculator className="w-5 h-5" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase">Kedar Precision Estimator</span>
          </div>
          <h4 className="text-2xl font-serif font-bold text-brand-charcoal">
            Configure Your Spatial Model
          </h4>
          <p className="text-xs text-brand-charcoal/70 mt-1 leading-relaxed">
            Configure your space parameters below. Our algorithm calculates instant budgeting based on direct artisan labor routing and Material indexes verified for Gujarat.
          </p>
        </div>

        <div className="space-y-4">
          {/* Build Type Radio */}
          <div>
            <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-charcoal/60 block mb-2">
              1. Spatial Classification
            </label>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              {[
                { id: 'villa', label: 'Luxury Villa' },
                { id: 'penthouse', label: 'Penthouse Suite' },
                { id: 'office', label: 'Prestige Office' },
                { id: 'lobby', label: 'Commercial Lobby' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setBuildType(item.id)}
                  className={`py-2 px-3 text-xs border rounded transition-all text-center ${
                    buildType === item.id
                      ? 'border-brand-charcoal bg-brand-charcoal text-white font-semibold'
                      : 'border-brand-sand bg-brand-cream hover:border-brand-charcoal/30 text-brand-charcoal'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Area Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-charcoal/60">
                2. Project Carpet Area (Built-Up)
              </label>
              <span className="font-mono text-sm font-bold text-brand-oak">
                {area.toLocaleString()} sq.ft.
              </span>
            </div>
            <input
              type="range"
              min="800"
              max="8000"
              step="100"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full h-1.5 bg-brand-sand rounded-lg appearance-none cursor-pointer accent-brand-charcoal focus:outline-hidden"
            />
            <div className="flex justify-between text-[10px] text-brand-charcoal/50 font-mono mt-1">
              <span>800 sq.ft (Boutique)</span>
              <span>8,000 sq.ft (Grand Estate)</span>
            </div>
          </div>

          {/* Material Grade Selection */}
          <div>
            <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-charcoal/60 block mb-2">
              3. Specification & Craftsmanship Tier
            </label>
            <div className="space-y-2">
              {[
                { id: 'premium', label: 'Premium Class Veneer', priceDesc: '₹1,800/sq.ft', desc: 'Warm oak veneers, false ceilings with LED track lights, imported porcelain tiles, high-grade local craftsmanship.' },
                { id: 'elite', label: 'Elite Brick & Teakwood Artisan', priceDesc: '₹2,800/sq.ft', desc: 'Handcrafted exposed terracotta brick accent walls, premium timber ceilings, golden glass chandeliers, and custom Italian marble flooring.' },
                { id: 'heritage', label: 'Bespoke Heritage Prestige', priceDesc: '₹4,100/sq.ft', desc: '100% solid aged teak, custom hand-carved panels, smart-lighting automated dimmers, premium stonemasonry panels.' },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setFinishGrade(item.id)}
                  className={`p-3 border rounded-xl cursor-pointer transition-all flex items-start gap-3 ${
                    finishGrade === item.id
                      ? 'border-brand-oak bg-brand-sand/30 shadow-xs'
                      : 'border-brand-sand hover:border-brand-charcoal/20 bg-brand-cream/40'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                    finishGrade === item.id ? 'border-brand-oak bg-brand-oak text-white' : 'border-brand-sand'
                  }`}>
                    {finishGrade === item.id && <Check className="w-2.5 h-2.5 stroke-[4px]" />}
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold block text-brand-charcoal">{item.label}</span>
                      <span className="text-[10px] font-mono font-semibold text-brand-terracotta bg-brand-terracotta/10 px-1.5 py-0.5 rounded">
                        {item.priceDesc}
                      </span>
                    </div>
                    <span className="text-[11px] text-brand-charcoal/60 mt-0.5 block leading-relaxed">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Special Craft Elements Add-ons check */}
          <div>
            <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-charcoal/60 block mb-2">
              4. Add-on Architectural Highlights (Bespoke Elements)
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <button
                onClick={() => setAddons(p => ({ ...p, brickWall: !p.brickWall }))}
                className={`p-2.5 border rounded-lg text-left text-xs transition flex items-center justify-between ${
                  addons.brickWall 
                    ? 'border-brand-oak bg-brand-sand/35 text-brand-charcoal font-semibold' 
                    : 'border-brand-sand text-brand-charcoal/70 bg-transparent'
                }`}
              >
                <div>
                  <span className="block text-[11px]">Exposed Brick Wall</span>
                  <span className="text-[9px] font-mono text-brand-charcoal/50">+₹1,40,000</span>
                </div>
                {addons.brickWall && <Check className="w-4.5 h-4.5 text-brand-oak shrink-0" />}
              </button>

              <button
                onClick={() => setAddons(p => ({ ...p, woodCeiling: !p.woodCeiling }))}
                className={`p-2.5 border rounded-lg text-left text-xs transition flex items-center justify-between ${
                  addons.woodCeiling 
                    ? 'border-brand-oak bg-brand-sand/35 text-brand-charcoal font-semibold' 
                    : 'border-brand-sand text-brand-charcoal/70 bg-transparent'
                }`}
              >
                <div>
                  <span className="block text-[11px]">Wood Ceiling & Chandelier</span>
                  <span className="text-[9px] font-mono text-brand-charcoal/50">+₹2,80,000</span>
                </div>
                {addons.woodCeiling && <Check className="w-4.5 h-4.5 text-brand-oak shrink-0" />}
              </button>

              <button
                onClick={() => setAddons(p => ({ ...p, smartLights: !p.smartLights }))}
                className={`p-2.5 border rounded-lg text-left text-xs transition flex items-center justify-between ${
                  addons.smartLights 
                    ? 'border-brand-oak bg-brand-sand/35 text-brand-charcoal font-semibold' 
                    : 'border-brand-sand text-brand-charcoal/70 bg-transparent'
                }`}
              >
                <div>
                  <span className="block text-[11px]">Smart Light Automation</span>
                  <span className="text-[9px] font-mono text-brand-charcoal/50">+₹95,000</span>
                </div>
                {addons.smartLights && <Check className="w-4.5 h-4.5 text-brand-oak shrink-0" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right side: Realtime Results & CTA Card */}
      <div className="w-full lg:w-96 bg-brand-charcoal text-white p-6 md:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-brand-sand/25">
        
        <div className="space-y-6">
          <div>
            <span className="text-[9px] font-mono text-brand-sand/60 tracking-widest uppercase block mb-1">
              Investment Projections
            </span>
            <span className="font-serif text-3xl font-bold tracking-tight block">
              Budget Blueprint
            </span>
            <div className="w-12 h-[2px] bg-brand-terracotta mt-3" />
          </div>

          <div className="space-y-4">
            <div className="p-3 bg-white/5 rounded-lg border border-white/10 space-y-1">
              <span className="text-[10px] font-mono text-brand-terracotta uppercase">Projected Total Invest Range</span>
              <div className="font-serif text-2xl font-bold text-amber-100 flex items-baseline gap-1">
                <span>{formatCurrency(estimate.min)}</span>
                <span className="text-xs text-white/50 font-sans font-light">to</span>
                <span className="text-[#F5EFEB]">{formatCurrency(estimate.max)}</span>
              </div>
              <span className="text-[10px] text-white/40 block leading-relaxed mt-1">
                *Inclusive of design conceptualization, 3D renderings, and turnkey site supervision.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                <span className="text-[9px] font-mono text-white/50 uppercase block">Execution Window</span>
                <span className="text-xs font-bold font-sans mt-0.5 block text-[#ECE7DF]">{estimate.installDuration}</span>
              </div>
              <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                <span className="text-[9px] font-mono text-white/50 uppercase block">Vadodara Center Routing</span>
                <span className="text-xs font-bold font-sans mt-0.5 block text-green-400">Turnkey Direct</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[9px] font-mono text-white/50 block uppercase tracking-widest">
                Deliverables Included:
              </span>
              <ul className="text-xs text-white/80 space-y-1.5 pl-1">
                {[
                  "Full layout architectural floor plans",
                  "Photo-realistic high-definition 3D rendering sets",
                  "Turnkey wood, brick, electrical, & lighting masonry supervisor",
                  "Direct material procurement certificates"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-1.5 items-start">
                    <CornerDownRight className="w-3.5 h-3.5 text-brand-terracotta mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA triggers auto prefill */}
        <div className="mt-8">
          <button
            onClick={handleApply}
            className={`w-full py-4 px-4 text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded-lg flex items-center justify-center gap-2 ${
              isApplied
                ? 'bg-green-600 text-white'
                : 'bg-brand-terracotta hover:bg-[#A14B27] text-white'
            }`}
          >
            {isApplied ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Estimate Loaded into Form</span>
              </>
            ) : (
              <>
                <span>Apply to Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
          
          <span className="text-[10px] text-white/40 block text-center mt-2 font-mono">
            Requires Booking Form Submission Next
          </span>
        </div>

      </div>

    </div>
  );
}
