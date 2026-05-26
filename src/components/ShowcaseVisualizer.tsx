/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon, Lightbulb, Sparkles, Check, Armchair } from 'lucide-react';
import { InteractiveLightSettings } from '../types';

export default function ShowcaseVisualizer() {
  const [settings, setSettings] = useState<InteractiveLightSettings>({
    daylight: false, // Defaulting to Night/Dusk to show off LEDs and Chandelier immediately!
    ledStrips: true,
    chandelier: true,
  });

  const [chandelierIntensity, setChandelierIntensity] = useState<number>(85);
  const [sofaColor, setSofaColor] = useState<'blue' | 'terracotta' | 'charcoal'>('blue');
  const [isLoungeChairPatterned, setIsLoungeChairPatterned] = useState<boolean>(true);

  const toggleDaylight = () => {
    setSettings((prev) => ({ ...prev, daylight: !prev.daylight }));
  };

  const toggleLedStrips = () => {
    setSettings((prev) => ({ ...prev, ledStrips: !prev.ledStrips }));
  };

  const toggleChandelier = () => {
    setSettings((prev) => ({ ...prev, chandelier: !prev.chandelier }));
  };

  // Preset sofa configuration details
  const sofaConfigs = {
    blue: {
      name: "Muted Baltic Blue Velvet",
      hex: "#566B83",
      tailClass: "bg-[#566B83] shadow-[#566B83]/30",
      pillClass: "bg-[#566B83]",
    },
    terracotta: {
      name: "Earthy Terracotta Bouclé",
      hex: "#C05D38",
      tailClass: "bg-[#C05D38] shadow-[#C05D38]/30",
      pillClass: "bg-[#C05D38]",
    },
    charcoal: {
      name: "Tactile Antique Charcoal Leather",
      hex: "#2B2D30",
      tailClass: "bg-[#2B2D30] shadow-[#2B2D30]/30",
      pillClass: "bg-[#2B2D30]",
    },
  };

  return (
    <div className="w-full flex flex-col xl:flex-row gap-6 bg-brand-cream/40 border border-brand-sand/60 p-5 rounded-2xl shadow-xl backdrop-blur-md">
      
      {/* LEFT / TOP: The Visualizer Canvas */}
      <div className="flex-1 relative aspect-[16/11] rounded-xl overflow-hidden shadow-2xl bg-brand-charcoal transition-all duration-700 select-none">
        
        {/* Background Overlay (Daylight vs Dusk/Night shadow) */}
        <div 
          className="absolute inset-0 z-10 transition-all duration-1000" 
          style={{
            background: settings.daylight 
              ? 'radial-gradient(circle at 10% 20%, rgba(253, 251, 247, 0.4) 0%, rgba(28, 29, 31, 0.05) 100%)' 
              : 'rgba(10, 11, 13, 0.72)',
            mixBlendMode: 'multiply'
          }}
        />

        {/* Outer daylight ambient tone overlay under ceiling */}
        <div 
          className="absolute inset-0 z-0 transition-all duration-1000"
          style={{
            backgroundColor: settings.daylight ? '#F0EDE8' : '#141517'
          }}
        />

        {/* 1. Wood-paneled Ceiling */}
        <div className="absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-[#4A3223] to-[#2F1F15] border-b border-[#21150D] z-20 flex flex-col justify-end overflow-hidden">
          {/* Subtle wooden plank lines */}
          <div className="flex w-full justify-between h-[2px] opacity-40">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="w-[1px] h-full bg-[#1A1009]" />
            ))}
          </div>
        </div>

        {/* 2. Exposed Textured Brick Wall (Main back wall) */}
        <div className="absolute top-10 inset-x-0 bottom-16 bg-[#3D251C] overflow-hidden z-0">
          {/* Brick SVG Texture representation */}
          <svg className="w-full h-full opacity-65 text-[#2D1B14] fill-current" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="brick-pattern" width="80" height="30" patternUnits="userSpaceOnUse">
                <rect width="80" height="30" fill="none" />
                <path d="M 0,0 L 80,0 M 0,15 L 80,15 M 40,0 L 40,15 M 80,15 L 80,30 M 0,15 L 0,30 L 0,15 M 20,15 L 20,30 M 60,15 L 60,30" stroke="currentColor" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#brick-pattern)" />
          </svg>

          {/* Solid color gradient underneath to make it look warm & textured */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#301F18] via-[#4A2D22] to-[#2A1811] mix-blend-multiply" />

          {/* LED Indirect Strips Lighting (Glow at edges) */}
          <div 
            className={`absolute inset-x-4 top-1 bottom-4 rounded-md transition-all duration-1000 z-10 ${
              settings.ledStrips ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Top linear glow */}
            <div 
              className="absolute top-0 inset-x-0 h-16 blur-xl"
              style={{
                background: 'linear-gradient(to bottom, rgba(230, 110, 40, 0.9) 0%, rgba(230, 110, 40, 0.2) 60%, transparent 100%)'
              }}
            />
            {/* Side vertical accent line glows */}
            <div 
              className="absolute left-0 inset-y-0 w-12 blur-md opacity-85"
              style={{
                background: 'linear-gradient(to right, rgba(245, 158, 11, 0.8), transparent)'
              }}
            />
            <div 
              className="absolute right-0 inset-y-0 w-12 blur-md opacity-85"
              style={{
                background: 'linear-gradient(to left, rgba(245, 158, 11, 0.8), transparent)'
              }}
            />
            {/* Tiny yellow LED light beams showing physical projection */}
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 shadow-[0_0_15px_rgba(251,146,60,1)]" />
          </div>
        </div>

        {/* 3. Golden Glass Chandelier (Hanging vector) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-10 z-30 flex flex-col items-center">
          {/* Wire */}
          <div className="w-[2px] h-12 bg-amber-600/80 shadow-md" />
          
          {/* Chandelier Hub / Ring */}
          <div className="w-16 h-2 bg-gradient-to-r from-amber-700 via-amber-400 to-amber-700 rounded-full border border-amber-800" />
          
          {/* Glowing Glass Chalices and filament particles */}
          <div className="flex gap-1 justify-center -mt-1">
            {[1, 2, 3, 4, 5].map((index) => {
              const isActive = settings.chandelier;
              // calculate intensity-based amber glow
              const opacity = isActive ? (chandelierIntensity / 100) : 0;
              return (
                <div key={index} className="flex flex-col items-center">
                  {/* Stem */}
                  <div className="w-[1px] h-3 bg-amber-500" />
                  {/* Bulb/Glass Cup */}
                  <div 
                    className="w-3 h-5 rounded-b-full border border-amber-400/40 transition-all duration-700 relative"
                    style={{
                      background: isActive 
                        ? `radial-gradient(circle at center, #FFF4E0 0%, #FFB03A ${60 + (chandelierIntensity / 5)}%, #E65100 100%)`
                        : '#3A3025',
                      boxShadow: isActive 
                        ? `0 2px 14px ${(chandelierIntensity / 10)}px rgba(251, 191, 36, ${opacity * 0.9})`
                        : 'none'
                    }}
                  >
                    {/* Glowing Filament */}
                    {isActive && (
                      <div className="absolute inset-x-0.5 top-0.5 bottom-1 rounded-full bg-white opacity-90 blur-[0.5px]" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Casted light rays from chandelier */}
          <div 
            className="w-80 aspect-square rounded-full transition-all duration-700 blur-3xl pointer-events-none -mt-4 opacity-50 xl:opacity-60"
            style={{
              background: 'radial-gradient(circle, rgba(251, 191, 36, 0.72) 0%, rgba(245, 158, 11, 0.15) 50%, transparent 70%)',
              transform: `scale(${0.7 + (chandelierIntensity / 200)})`,
              visibility: settings.chandelier ? 'visible' : 'hidden',
            }}
          />
        </div>

        {/* 4. Contemporary Furniture (Floating Layers on top of back wall but behind foreground glass) */}
        
        {/* Background Art Frame (On brick wall) */}
        <div className="absolute right-14 top-16 w-16 h-24 border border-amber-900/30 bg-[#2D1A12]/30 p-1 flex items-center justify-center shadow-lg z-10 transition-all">
          <div className="w-full h-full bg-slate-900 overflow-hidden relative border border-amber-900/10">
            {/* Abstract painting in Kedar colors */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-terracotta via-brand-oak to-slate-800" />
            <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-brand-cream/20 bg-brand-cream/15 backdrop-blur-xs" />
          </div>
        </div>

        {/* Main Blue/Terracotta/Charcoal Sofa (Center Stage) */}
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-48 h-18 z-20 transition-all duration-700">
          {/* Main cushion base */}
          <div className={`w-full h-10 rounded-lg relative ${sofaConfigs[sofaColor].tailClass} transition-all duration-500 flex items-center justify-between px-2`}>
            {/* Tufting detailing */}
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="w-[3px] h-[3px] rounded-full bg-black/35" />
            ))}
            
            {/* Seat pillow dividing line */}
            <div className="absolute top-0 bottom-0 left-1/3 w-[1px] bg-black/15" />
            <div className="absolute top-0 bottom-0 left-2/3 w-[1px] bg-black/15" />
          </div>

          {/* Left Sofa Armrest */}
          <div className={`absolute -left-3 bottom-0 w-4 h-12 rounded-l-md rounded-t-lg ${sofaConfigs[sofaColor].tailClass} shadow-md transition-all duration-500`} />
          {/* Right Sofa Armrest */}
          <div className={`absolute -right-3 bottom-0 w-4 h-12 rounded-r-md rounded-t-lg ${sofaConfigs[sofaColor].tailClass} shadow-md transition-all duration-500`} />
          
          {/* Sofa Backrest pillows */}
          <div className="absolute -top-6 inset-x-2 h-7 flex gap-1 z-10">
            <div className={`flex-1 rounded-t-lg ${sofaConfigs[sofaColor].tailClass} transition-all duration-500`} />
            <div className={`flex-1 rounded-t-lg ${sofaConfigs[sofaColor].tailClass} transition-all duration-500`} />
          </div>

          {/* Elegant metallic minimalist thin legs */}
          <div className="absolute -bottom-2.5 left-2 w-1.5 h-3 bg-amber-600/70 skew-x-3" />
          <div className="absolute -bottom-2.5 right-2 w-1.5 h-3 bg-amber-600/70 -skew-x-3" />
          <div className="absolute -bottom-2.5 left-14 w-1 h-3 bg-amber-600/70" />
          <div className="absolute -bottom-2.5 right-14 w-1 h-3 bg-amber-600/70" />

          {/* Accent pillows on sofa */}
          <div className="absolute left-1 bottom-4 w-4 h-4 bg-brand-cream rotate-12 rounded shadow-sm z-30" />
          <div className="absolute right-2 bottom-3.5 w-4 h-4 bg-orange-200/90 -rotate-12 rounded shadow-sm z-30 border border-brand-terracotta/20" />
        </div>

        {/* Patterned Contemporary Accent Chair (Left side, foreground-ish) */}
        <div className="absolute bottom-12 left-6 w-20 h-16 z-20 flex flex-col justify-end">
          {/* Main cushion */}
          <div className="w-16 h-6 rounded-md bg-[#DFD9CE] border border-[#BCB4A5] shadow-md relative overflow-hidden transition-all duration-500">
            {/* Pattern representation overlay */}
            {isLoungeChairPatterned && (
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-charcoal/20 to-brand-oak/20 opacity-70 flex flex-col justify-between">
                <div className="w-full h-[1px] bg-brand-charcoal/10" />
                <div className="w-full h-[1.5px] bg-brand-charcoal/20" />
                <div className="w-full h-[1px] bg-brand-charcoal/10" />
              </div>
            )}
          </div>
          {/* Curved Backrest */}
          <div className="absolute top-2 left-0 w-16 h-10 bg-[#E3DEC3] rounded-t-xl border border-[#C2BD9E] shadow-sm z-10 transition-all duration-500 overflow-hidden">
            {isLoungeChairPatterned && (
              <div className="w-full h-full flex justify-between px-1 py-2 opacity-50">
                <div className="w-[1.5px] h-full bg-brand-charcoal/30 rotate-12" />
                <div className="w-[1.5px] h-full bg-brand-charcoal/30 -rotate-12" />
                <div className="w-[1.5px] h-full bg-brand-charcoal/30 rotate-12" />
              </div>
            )}
          </div>
          {/* Elegant slanted thin wooden legs */}
          <div className="w-full flex justify-between px-2 -mt-1 z-0">
            <div className="w-1 h-3.5 bg-brand-oak rotate-12 origin-top" />
            <div className="w-1 h-3.5 bg-brand-oak -rotate-12 origin-top" />
          </div>
        </div>

        {/* Minimalist Potted Fiddle Leaf Fig Plant (Right side, foreground) */}
        <div className="absolute bottom-12 right-6 w-14 h-24 z-20 flex flex-col justify-end items-center">
          {/* Pot */}
          <div className="w-8 h-8 bg-brand-gray-light border border-white/20 rounded-b-md shadow-lg bg-gradient-to-b from-[#ECE7DF] to-[#CCC5B7] z-10" />
          {/* Plant Stems and Leaves */}
          <div className="absolute bottom-8 flex flex-col items-center">
            {/* Stem */}
            <div className="w-1 h-14 bg-emerald-800" />
            {/* Large modern architectural leaves */}
            <div className="absolute top-1 -left-4 w-5 h-7 bg-emerald-900 rounded-tr-3xl rounded-bl-3xl rotate-12 opacity-95 hover:scale-105 transition" />
            <div className="absolute top-3 -right-4 w-5 h-7 bg-emerald-900 rounded-tl-3xl rounded-br-3xl -rotate-12 opacity-95 hover:scale-105 transition" />
            <div className="absolute top-6 -left-3 w-4 h-6 bg-emerald-950 rounded-tr-3xl rounded-bl-3xl rotate-45 opacity-90" />
            <div className="absolute top-8 -right-3 w-4 h-6 bg-emerald-950 rounded-tl-3xl rounded-br-3xl -rotate-45 opacity-90" />
            <div className="absolute top-10 -left-1 w-5 h-7 bg-emerald-850 rounded-full opacity-95" />
          </div>
        </div>

        {/* 5. Polished Beige Marble Flooring (Seamless bottom strip) */}
        <div className="absolute bottom-0 inset-x-0 h-16 bg-[#FDFBF7] border-t border-brand-sand/60 z-10">
          {/* Polished beige marble grains texture visualizer */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FDFBF7] via-[#FFF9F0] to-[#EBE4D5] opacity-90" />
          
          {/* Faint elegant marble vein patterns */}
          <svg className="absolute inset-0 w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,10 Q 150,20 300,5 T 600,15 T 900,4 T 1200,20" fill="none" stroke="#D3C9B5" strokeWidth="1" />
            <path d="M 50,45 Q 250,55 450,40 T 800,50 T 1100,45" fill="none" stroke="#D3C9B5" strokeWidth="0.5" />
          </svg>

          {/* Golden/Warm reflections from LEDs & Chandelier */}
          <div 
            className="absolute inset-x-0 top-0 bottom-4 transition-all duration-700 pointer-events-none blur-md"
            style={{
              background: `linear-gradient(to bottom, ${
                settings.ledStrips 
                  ? 'rgba(251, 146, 60, 0.25) 0%, rgba(251, 146, 60, 0.04) 50%, transparent 100%' 
                  : 'rgba(253, 251, 247, 0.1)'
              })`
            }}
          />

          {/* Ambient ground reflection of the chandelier lamp */}
          {settings.chandelier && (
            <div 
              className="absolute left-1/2 -translate-x-1/2 top-0 w-32 aspect-square rounded-full transition-all duration-700 blur-xl pointer-events-none"
              style={{
                background: `radial-gradient(circle, rgba(251, 191, 36, ${0.12 * (chandelierIntensity / 100)}) 0%, transparent 70%)`
              }}
            />
          )}

          {/* Slight reflection of the blue sofa */}
          <div 
            className={`absolute bottom-5 left-1/2 -translate-x-1/2 w-48 h-6 blur-md rounded-full pointer-events-none transition-all duration-700 mix-blend-color-burn ${
              settings.daylight ? 'opacity-15' : 'opacity-40'
            }`}
            style={{
              backgroundColor: sofaConfigs[sofaColor].hex
            }}
          />
        </div>

        {/* Ambient indicator labels (Architect-blueprints style, highly elegant display) */}
        <div className="absolute left-3 top-12 z-20 text-[10px] font-mono tracking-widest text-[#B5A391] uppercase pointer-events-none opacity-90 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
          <span>Simulation Showcase: Lobby Room</span>
        </div>

        <div className="absolute right-3 bottom-18 z-20 text-[10px] font-mono tracking-widest text-[#B5A391] uppercase pointer-events-none opacity-80 bg-black/45 px-2 py-0.5 rounded backdrop-blur-xs">
          <span>{settings.daylight ? 'AMBIENT: DAYLIGHT' : `AMBIENT: LED LUXURY (${chandelierIntensity}%)`}</span>
        </div>

      </div>

      {/* RIGHT / BOTTOM: Controls Panel */}
      <div className="w-full xl:w-80 flex flex-col justify-between">
        <div className="space-y-5">
          <div>
            <span className="text-[10px] font-mono font-bold text-brand-oak uppercase tracking-widest block mb-1">
              Interactive Blueprint
            </span>
            <h4 className="text-xl font-serif font-semibold text-brand-charcoal">
              Lighting & Accent Controls
            </h4>
            <p className="text-xs text-brand-charcoal/70 mt-1 leading-relaxed">
              Kedar Designs showcases tactile material depth. Experiment below with the lighting configuration designed for this premium lobby room model.
            </p>
          </div>

          <div className="divide-y divide-brand-sand">
            {/* Control 1: Daylight vs Night/Dusk */}
            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-amber-50 text-amber-700">
                  {settings.daylight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </div>
                <div>
                  <span className="text-xs font-semibold block text-brand-charcoal">Ambient Environment</span>
                  <span className="text-[10px] text-brand-charcoal/60 uppercase font-mono">
                    {settings.daylight ? "Daylight (Crisp Glass)" : "Dusk/Night (Deep Drama)"}
                  </span>
                </div>
              </div>
              <button
                onClick={toggleDaylight}
                id="toggle-daylight-btn"
                className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-300 ${
                  settings.daylight ? 'bg-brand-oak' : 'bg-[#E3DCCE]'
                }`}
              >
                <div 
                  className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 flex items-center justify-center ${
                    settings.daylight ? 'translate-x-6' : 'translate-x-0'
                  }`}
                >
                  <span className="text-[8px] font-mono select-none">
                    {settings.daylight ? 'D' : 'N'}
                  </span>
                </div>
              </button>
            </div>

            {/* Control 2: LED Accent Strip */}
            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-orange-50 text-orange-600">
                  <span className="font-mono text-[9px] font-bold">LED</span>
                </div>
                <div>
                  <span className="text-xs font-semibold block text-brand-charcoal">Indirect Brick LED Strip</span>
                  <span className="text-[10px] text-brand-charcoal/60 uppercase font-mono">
                    {settings.ledStrips ? "Warm 2700K Glow (ON)" : "Hidden Channel (OFF)"}
                  </span>
                </div>
              </div>
              <button
                onClick={toggleLedStrips}
                id="toggle-led-btn"
                className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-300 ${
                  settings.ledStrips ? 'bg-brand-terracotta' : 'bg-[#E3DCCE]'
                }`}
              >
                <div 
                  className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                    settings.ledStrips ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Control 3: Golden Filament Chandelier */}
            <div className="py-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded bg-amber-100 text-amber-800">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold block text-brand-charcoal">Pendant Chandelier</span>
                    <span className="text-[10px] text-brand-charcoal/60 uppercase font-mono">
                      {settings.chandelier ? `Filament Active` : "Inactive"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={toggleChandelier}
                  id="toggle-chandelier-btn"
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-300 ${
                    settings.chandelier ? 'bg-amber-500' : 'bg-[#E3DCCE]'
                  }`}
                >
                  <div 
                    className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                      settings.chandelier ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {settings.chandelier && (
                <div className="pl-9 space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-brand-charcoal/70">
                    <span>Intensity Level</span>
                    <span>{chandelierIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="100"
                    value={chandelierIntensity}
                    onChange={(e) => setChandelierIntensity(Number(e.target.value))}
                    className="w-full h-1 bg-brand-sand rounded-lg appearance-none cursor-pointer accent-brand-oak focus:outline-hidden"
                  />
                </div>
              )}
            </div>

            {/* Control 4: Sofa Fabric Selection */}
            <div className="py-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-[#EBF0EF] text-slate-700">
                  <Armchair className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold block text-brand-charcoal">Sofa Palette Theme</span>
                  <span className="text-[10px] text-brand-charcoal/60 uppercase font-mono">
                    {sofaConfigs[sofaColor].name}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2 pl-9">
                {(Object.keys(sofaConfigs) as Array<keyof typeof sofaConfigs>).map((color) => {
                  const active = sofaColor === color;
                  return (
                    <button
                      key={color}
                      onClick={() => setSofaColor(color)}
                      className={`flex-1 py-1.5 px-2 rounded-md border text-[10px] font-mono tracking-wider transition-all flex items-center justify-center gap-1 ${
                        active 
                          ? 'border-brand-oak bg-brand-sand text-brand-charcoal shadow-xs font-bold' 
                          : 'border-brand-sand hover:border-brand-charcoal/30 text-brand-charcoal/70'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${sofaConfigs[color].pillClass}`} />
                      <span className="capitalize">{color}</span>
                      {active && <Check className="w-2.5 h-2.5 text-brand-oak" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Control 5: Accent Lobby Chairs */}
            <div className="py-3 flex items-center justify-between">
              <span className="text-xs font-semibold ml-9 text-brand-charcoal">Patterned Lounge Chairs</span>
              <button
                onClick={() => setIsLoungeChairPatterned(!isLoungeChairPatterned)}
                className={`py-1 px-2.5 border rounded text-[10px] font-mono transition-all ${
                  isLoungeChairPatterned 
                    ? 'bg-brand-charcoal text-white' 
                    : 'bg-transparent border-brand-sand hover:border-brand-charcoal/35 text-brand-charcoal'
                }`}
              >
                {isLoungeChairPatterned ? "Lattice Pattern" : "Eearth Solid"}
              </button>
            </div>
          </div>
        </div>

        {/* Studio Branding / Prompt-Inspired Footer stamp */}
        <div className="mt-5 p-3 rounded-lg bg-brand-sand/60 border border-brand-sand/80 flex items-center justify-between text-[10px] font-mono text-brand-charcoal/70 leading-relaxed">
          <div className="flex items-center gap-1.5 text-brand-terracotta">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-semibold uppercase tracking-wider">Kedar Designs Signature</span>
          </div>
          <span>Ref 16:9 Model</span>
        </div>

      </div>
    </div>
  );
}
