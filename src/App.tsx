/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  Compass, 
  Sparkles, 
  Award, 
  Building2, 
  ChevronRight, 
  Menu, 
  X, 
  Clock, 
  Bookmark, 
  CheckCircle2 
} from 'lucide-react';

import { studioInfo } from './data';
import ShowcaseVisualizer from './components/ShowcaseVisualizer';
import PortfolioGallery from './components/PortfolioGallery';
import QuoteEstimator from './components/QuoteEstimator';
import ConsultationBooking from './components/ConsultationBooking';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Track pre-filled values passed from Estimator into the Consultation Form
  const [prefilledServiceType, setPrefilledServiceType] = useState("");
  const [prefilledNotes, setPrefilledNotes] = useState("");

  const handleApplyEstimate = (data: { serviceType: string; notes: string }) => {
    setPrefilledServiceType(data.serviceType);
    setPrefilledNotes(data.notes);
  };

  const handleClearPrefills = () => {
    setPrefilledServiceType("");
    setPrefilledNotes("");
  };

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream font-sans selection:bg-brand-oak selection:text-brand-cream relative">
      
      {/* 1. TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 w-full bg-brand-cream/80 backdrop-blur-md border-b border-brand-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => scrollToSection('home')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded bg-brand-charcoal text-brand-cream flex items-center justify-center font-serif text-lg font-bold group-hover:bg-brand-oak transition-colors">
              K
            </div>
            <div>
              <span className="font-serif text-lg font-bold text-brand-charcoal tracking-wide block leading-none">
                {studioInfo.logoText.split(' ')[0]}
              </span>
              <span className="text-[9px] font-mono tracking-widest text-brand-oak uppercase mt-0.5 block">
                {studioInfo.logoText.split(' ')[1] || 'Designs'}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              className="text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak transition-colors"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('booking-section')} 
              className="text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak transition-colors"
            >
              Contact
            </button>
          </nav>

          {/* Consultation CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              id="desktop-header-cta"
              onClick={() => scrollToSection('booking-section')}
              className="px-5 py-2.5 bg-brand-charcoal hover:bg-brand-oak text-brand-cream hover:text-white text-xs font-mono tracking-widest uppercase rounded font-bold transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Action */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-charcoal hover:text-brand-oak transition-colors"
              title="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Collapsible Section */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bg-brand-cream border-b border-brand-sand shadow-lg z-30 py-6 px-4 animate-fadeIn">
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-left py-2 text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              className="text-left py-2 text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-left py-2 text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="text-left py-2 text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('booking-section')} 
              className="text-left py-2 text-xs font-mono font-bold uppercase tracking-widest text-brand-charcoal hover:text-brand-oak"
            >
              Contact
            </button>
            <button 
              onClick={() => scrollToSection('booking-section')}
              className="w-full text-center py-3 bg-brand-charcoal text-white text-xs font-mono tracking-widest uppercase rounded font-bold tracking-widest"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}

      {/* 2. THE HERO SECTION (Asymmetrical split-screen layout) */}
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Hero Texts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-brand-sand-light text-brand-oak border border-brand-sand text-[10px] font-mono tracking-[0.15em] uppercase">
              <Compass className="w-3.5 h-3.5" />
              <span>Premium Architectural Studio</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-brand-charcoal leading-tight">
              Crafting <span className="italic text-brand-oak font-normal">Timeless</span> Spaces.
            </h1>

            <p className="text-sm md:text-base text-brand-charcoal/80 leading-relaxed font-sans max-w-lg">
              {studioInfo.subtagline} Based in Vadodara, we translate your lifestyle into exquisite structural environments that endure for generations.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => scrollToSection('portfolio')}
                className="px-6 py-3 bg-brand-charcoal hover:bg-brand-oak text-brand-cream font-mono text-xs tracking-widest uppercase rounded font-semibold transition shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>View Our Portfolio</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => scrollToSection('booking-section')}
                className="px-6 py-3 bg-transparent hover:bg-brand-sand text-brand-charcoal border border-brand-charcoal font-mono text-xs tracking-widest uppercase rounded font-semibold transition flex items-center justify-center cursor-pointer"
              >
                Schedule a Consultation
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-6 border-t border-brand-sand flex items-center gap-6">
              <div>
                <span className="font-serif text-xl font-bold text-brand-charcoal block leading-none">
                  {studioInfo.completedProjectsCount}
                </span>
                <span className="text-[10px] font-mono text-brand-charcoal/50 uppercase tracking-wider block mt-1">
                  Spaces Configured
                </span>
              </div>
              <div className="w-[1px] h-8 bg-brand-sand" />
              <div>
                <span className="font-serif text-xl font-bold text-brand-charcoal block leading-none">
                  {studioInfo.clientSatisfaction}
                </span>
                <span className="text-[10px] font-mono text-brand-charcoal/50 uppercase tracking-wider block mt-1">
                  Client Satisfaction
                </span>
              </div>
              <div className="w-[1px] h-8 bg-brand-sand" />
              <div>
                <span className="font-serif text-xl font-bold text-brand-oak block leading-none">
                  8+
                </span>
                <span className="text-[10px] font-mono text-brand-charcoal/50 uppercase tracking-wider block mt-1">
                  Years of Legacy
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero: Custom 3D Light Showcase Simulator */}
          <div className="lg:col-span-7">
            <ShowcaseVisualizer />
          </div>

        </div>
      </section>

      {/* 3. ABOUT KEDAR DESIGNS */}
      <section id="about" className="bg-brand-sand-light/50 border-y border-brand-sand/60 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Image side */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-sm border border-brand-sand">
                <img 
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80" 
                  alt="Kedar Designs Interior Architecture" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating tag */}
              <div className="absolute -bottom-5 -right-5 p-5 bg-brand-cream border border-brand-sand rounded-sm shadow-md max-w-[200px] hidden sm:block">
                <div className="flex items-center gap-2 mb-1.5 text-brand-terracotta animate-pulse">
                  <Award className="w-5 h-5" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.15em]">Detail Oriented</span>
                </div>
                <span className="text-xs text-brand-charcoal/80 leading-relaxed block font-sans">
                  We blend hand-molded clay facades with Italian marble flooring.
                </span>
              </div>
            </div>

            {/* Texts side */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[10px] font-mono font-bold text-brand-oak uppercase tracking-[0.2em] block mb-1">
                  Our Philosophy
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-light text-brand-charcoal leading-tight">
                  Where Traditional Texture <span className="italic text-brand-oak">Meets</span> Avant-Garde Spatial Harmony
                </h2>
              </div>

              <div className="w-20 h-[1.5px] bg-brand-terracotta" />

              <p className="text-sm md:text-base text-brand-charcoal/80 leading-relaxed font-sans text-justify">
                At **Kedar Designs**, we believe your spatial layout should embody your lineage and support your daily rhythm. Led by elite architects in Vadodara, Gujarat, we masterfully structure residential villas and luxury corporate suites of distinction. Our signature design methodology relies on strict structural honesty: pairing the organic, rustic warmth of exposed textured brown brick accent masonry with the sophisticated, modern precision of sleek oak ceilings and recessed glowing LED channels.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex gap-3">
                  <div className="p-2 rounded bg-brand-cream text-brand-oak self-start">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase text-brand-charcoal">Local Artisan Sourcing</h4>
                    <span className="text-xs text-brand-charcoal/70 block mt-0.5 leading-relaxed">
                      We secure authentic hand-pressed terracotta bricks and certified red oak timbers from regional artisans in Gujarat.
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="p-2 rounded bg-brand-cream text-brand-oak self-start">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase text-brand-charcoal">Bespoke Precision Details</h4>
                    <span className="text-xs text-brand-charcoal/70 block mt-0.5 leading-relaxed">
                      Every lighting strip channel and chandelier suspension wire is mathematically detailed in architectural plans before installation.
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FEATURED PORTFOLIO SECTION */}
      <section id="portfolio" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[10px] font-mono font-bold text-brand-oak uppercase tracking-[0.25em] block mb-1">
            Curated Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-brand-charcoal leading-tight">
            Our <span className="italic text-brand-oak font-normal">Handcrafted</span> Legacy
          </h2>
          <div className="w-24 h-[1px] bg-brand-terracotta mx-auto mt-4 mb-3" />
          <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed">
            Explore past turnkey architectural spatial models constructed in prestigious localities such as Bhayli, Gotri, Alkapuri, and Canal Ring Road.
          </p>
        </div>

        <PortfolioGallery />
      </section>

      {/* 5. INTERACTIVE COST ESTIMATOR SECTION */}
      <section id="estimator" className="bg-brand-sand-light/50 border-y border-brand-sand/60 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-mono font-bold text-brand-oak uppercase tracking-[0.25em] block mb-1">
              Real-time Feasibility
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-brand-charcoal leading-tight">
              Project Pricing <span className="italic text-brand-terracotta">Configurator</span>
            </h2>
            <div className="w-24 h-[1px] bg-brand-terracotta mx-auto mt-4 mb-3" />
            <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed">
              Explore your spatial parameters interactively. Apply custom materials and elements to obtain a structured estimate for your layout immediately.
            </p>
          </div>

          <QuoteEstimator onApplyEstimate={handleApplyEstimate} />

        </div>
      </section>

      {/* 6. OUR SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[10px] font-mono font-bold text-brand-oak uppercase tracking-[0.25em] block mb-1">
            Core Competencies
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-brand-charcoal leading-tight">
            Turnkey Design & <span className="italic text-brand-oak">Architecture</span> Services
          </h2>
          <div className="w-24 h-[1px] bg-brand-terracotta mx-auto mt-4 mb-3" />
          <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed">
            We deliver absolute precision from initial 3D renderings to structural stone masonry supervision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Luxury Residential Interiors",
              icon: "🏡",
              pricing: "Starts from ₹2,500 / sq.ft.",
              desc: "Complete layout drawings, modular kitchen structures, and furniture curation for premium villas and penthouses around Vadodara.",
              point: ["Staircase travertine detailing", "Walk-in wardrobe systems", "Custom wood panel screens"]
            },
            {
              title: "High-End Corporate Offices",
              icon: "🏢",
              pricing: "Starts from ₹3,000 / sq.ft.",
              desc: "Prestige commercial spatial structures built with refined acoustics, optimal cable routing, and elegant brand reception lobbies.",
              point: ["Acoustic wood baffling", "Sleek smoked-glass dividers", "Reception counter marble cladding"]
            },
            {
              title: "Bespoke Lighting & Accents",
              icon: "✨",
              pricing: "Project Base Custom Pricing",
              desc: "Designing suspended wood frame ceiling panels, hand-molded clay partition screens, and glowing indirect linear LEDs.",
              point: ["Faceted filament chandelier setups", "Cove back-lighting strips", "Dimmer home automation integration"]
            }
          ].map((serv, index) => (
            <div 
              key={index}
              className="bg-brand-cream border border-brand-sand p-6 rounded-sm hover:-translate-y-1 hover:border-brand-oak/55 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-sm"
            >
              <div className="space-y-4">
                <div className="text-3xl">{serv.icon}</div>
                <div>
                  <h3 className="text-lg font-serif font-semibold text-brand-charcoal">{serv.title}</h3>
                  <span className="text-[10px] font-mono text-brand-terracotta uppercase tracking-wider">{serv.pricing}</span>
                </div>
                <p className="text-xs text-brand-charcoal/85 leading-relaxed">{serv.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-sand/65">
                <ul className="text-xs text-brand-charcoal/70 space-y-1.5 font-mono">
                  {serv.point.map((pt, i) => (
                    <li key={i} className="flex gap-2 items-center">
                      <span className="w-1 h-[1px] bg-brand-oak shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 7. RECOGNITIONS & SOCIAL TRUST SLIDER (Client Reviews) */}
      <section className="bg-brand-sand-light/40 border-t border-brand-sand/60 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="text-[10px] font-mono font-bold text-brand-oak uppercase tracking-[0.25em] block mb-1">
              Testimonials
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-light text-brand-charcoal leading-tight">
              Trusted by <span className="italic text-brand-oak font-normal">Vadodara's</span> Elite Families
            </h2>
            <div className="w-24 h-[1px] bg-brand-terracotta mx-auto mt-4 mb-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: "The exposed brick accent wall paired with the custom wooden ceilings Kedar Designs built for our main lounge is an absolute masterpiece. Visitors ask about it constantly. Truly world-class craftsmanship right here in Bhayli Vadodara.",
                name: "Rajesh Amin",
                role: "Managing Director, Amin Agro Foods",
                category: "Residential Villa Model"
              },
              {
                text: "Their absolute dedication to spatial planning and precise material tracking streamlined our commercial reception design. The ambient LED light setup makes our lobby space feel warm and highly professional. Outstanding work!",
                name: "Dr. Shruti Patel",
                role: "Chief Practitioner, Care Clinic",
                category: "Commercial Office Lobby"
              },
              {
                text: "Working with Kedar Designs for our luxury duplex on Vasna road was seamless. They balanced our demand for high-end modern furniture with rich, warm oak details beautifully, and stayed exactly on schedule.",
                name: "Vikram Singhal",
                role: "Founder, Singhal Developers",
                category: "Bespoke Ceiling Detail"
              }
            ].map((review, idx) => (
              <div key={idx} className="bg-brand-cream border border-brand-sand p-6 rounded-sm flex flex-col justify-between hover:border-brand-oak/40 transition-colors">
                <p className="text-xs text-brand-charcoal/85 italic leading-relaxed text-justify">
                  "{review.text}"
                </p>
                <div className="mt-5 pt-3 border-t border-brand-sand">
                  <span className="text-xs font-bold block text-brand-charcoal">{review.name}</span>
                  <span className="text-[10px] text-brand-charcoal/60 font-sans block">{review.role}</span>
                  <span className="text-[9px] font-mono text-brand-oak uppercase tracking-[0.15em] mt-1 block">
                    {review.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. APPOINTMENT SCHEDULER SECTION */}
      <section id="booking-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <ConsultationBooking 
          prefilledServiceType={prefilledServiceType}
          prefilledNotes={prefilledNotes}
          onClearPrefills={handleClearPrefills}
        />
      </section>

      {/* 9. BUSINESS INFORMATION FOOTER */}
      <footer className="bg-brand-charcoal text-[#F5EFEB] border-t border-[#313235] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded bg-[#E3DCCE] text-brand-charcoal flex items-center justify-center font-serif text-lg font-bold">
                K
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white tracking-wide block leading-none">
                  Kedar Designs
                </span>
                <span className="text-[9px] font-mono tracking-widest text-brand-sand/60 uppercase mt-0.5 block">
                  Studio Architecture
                </span>
              </div>
            </div>
            <p className="text-xs text-[#BCB5A9] leading-relaxed max-w-sm">
              An elite interior architecture and interior design firm specializing in turnkey luxury creations. Crafting traditional brick warmth integrated with structural modern LED lighting systems.
            </p>
            <div className="pt-2 text-[10px] font-mono text-brand-oak uppercase tracking-wider">
              Est. Vadodara • 2015 Registered Firm
            </div>
          </div>

          {/* Contact Details Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#DFD1BF]">Verified Studio Contact</h4>
            
            <ul className="space-y-3.5 text-xs text-[#CCC0B2]">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">Main Office Studio:</span>
                  <a 
                    href={studioInfo.mapsLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-brand-terracotta transition flex items-center gap-1 mt-0.5"
                  >
                    <span>{studioInfo.address}</span>
                  </a>
                  <a 
                    href={studioInfo.mapsLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-brand-terracotta/25 text-brand-terracotta mt-1.5 border border-brand-terracotta/25 hover:bg-brand-terracotta/40 transition text-[9px] font-mono"
                  >
                    <span>Click for Google Navigation</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>

              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-brand-terracotta shrink-0" />
                <div>
                  <span className="font-semibold block text-white">Studio Coordinator Hotline:</span>
                  <a href={studioInfo.phoneLink} className="hover:text-white transition font-mono mt-0.5 block">{studioInfo.phone}</a>
                </div>
              </li>

              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-brand-terracotta shrink-0" />
                <div>
                  <span className="font-semibold block text-white">General Inquiries:</span>
                  <a href={`mailto:${studioInfo.email}`} className="hover:text-white transition font-mono mt-0.5 block">{studioInfo.email}</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Studio Hours Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#DFD1BF]">Working Hours</h4>
            
            <ul className="space-y-2 text-xs text-[#CCC0B2]">
              <li className="flex gap-2 items-start">
                <Clock className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-white">Operating Window:</span>
                  <span className="block text-amber-100 font-mono mt-0.5">{studioInfo.hours}</span>
                </div>
              </li>
              <li className="pt-2 text-[10px] leading-relaxed text-[#BCB5A9] border-t border-white/5 font-sans italic">
                *Studio hours may vary during regional public holidays such as Eid al-Adha. We kindly recommend requesting appointment slots 24h prior.
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom copyright and simple attribution without tech larping */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-[#817E7B]">
          <span>© {new Date().getFullYear()} Kedar Designs. All Architectural Rights Reserved.</span>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <button onClick={() => scrollToSection('home')} className="hover:text-white">Back to Top</button>
            <span>•</span>
            <button onClick={() => scrollToSection('portfolio')} className="hover:text-white">Curated Gallery</button>
            <span>•</span>
            <button onClick={() => scrollToSection('estimator')} className="hover:text-white">Cost Simulator</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
