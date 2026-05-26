/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, Building, Check, X, Share2, Clipboard, Bookmark, Sparkles } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { portfolioProjects } from '../data';

export default function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load bookmarks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('kedar_bookmarks');
    if (saved) {
      try {
        setBookmarkedIds(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering details modal
    let updated;
    if (bookmarkedIds.includes(id)) {
      updated = bookmarkedIds.filter((item) => item !== id);
    } else {
      updated = [...bookmarkedIds, id];
    }
    setBookmarkedIds(updated);
    localStorage.setItem('kedar_bookmarks', JSON.stringify(updated));
  };

  const copyShareLink = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const mockLink = `${window.location.origin}/#project-${id}`;
    navigator.clipboard.writeText(mockLink).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  const filteredProjects = selectedCategory === 'All'
    ? portfolioProjects
    : portfolioProjects.filter((proj) => proj.category === selectedCategory);

  // Filter categories
  const categories: (ProjectCategory | 'All')[] = ['All', 'Residential', 'Commercial', 'Bespoke'];

  return (
    <div className="w-full">
      {/* Category selector buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-10 md:mb-12">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 text-[10px] font-mono tracking-[0.2em] uppercase transition-all duration-300 rounded-none border ${
                isActive
                  ? 'bg-brand-charcoal border-brand-charcoal text-brand-cream font-bold'
                  : 'bg-transparent border-brand-sand text-brand-charcoal/80 hover:border-brand-oak hover:text-brand-oak'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid of Projects */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isBookmarked = bookmarkedIds.includes(project.id);
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-brand-cream border border-brand-sand rounded-none overflow-hidden transition-all duration-300 flex flex-col justify-between hover:border-brand-oak/60 hover:-translate-y-0.5 shadow-xs"
              >
                <div>
                  {/* Photo container */}
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-brand-sand/30">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Corner Tag */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-brand-cream border border-brand-sand text-[9px] font-mono tracking-[0.15em] text-brand-oak uppercase rounded-none z-10">
                      {project.category}
                    </div>

                    {/* Bookmark overlay icon */}
                    <button
                      onClick={(e) => toggleBookmark(project.id, e)}
                      className="absolute top-3 right-3 p-1.5 rounded-none bg-brand-cream border border-brand-sand text-brand-charcoal hover:scale-[1.05] transition-all z-10"
                      title={isBookmarked ? "Remove from bookmarks" : "Save project"}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-brand-terracotta text-brand-terracotta' : 'text-brand-charcoal/70'}`} />
                    </button>

                    {/* Light/Dark dynamic shade overlay on hover */}
                    <div className="absolute inset-0 bg-brand-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Portfolio Details */}
                  <div className="p-5">
                    <div className="flex items-center gap-1 text-[10px] font-mono tracking-wider text-brand-charcoal/60 mb-1.5">
                      <MapPin className="w-3 h-3 text-brand-oak" />
                      <span>{project.location}</span>
                    </div>

                    <h4 className="text-lg font-serif font-semibold text-brand-charcoal group-hover:text-brand-oak transition-colors">
                      {project.title}
                    </h4>

                    <p className="text-xs text-brand-charcoal/70 mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Show limited subset of features */}
                    <div className="flex flex-wrap gap-1 mt-4">
                      {project.features.slice(0, 2).map((feat, i) => (
                        <span key={i} className="px-2 py-0.5 bg-brand-sand/40 text-[9px] font-mono text-brand-charcoal/80 rounded border border-brand-sand/20">
                          {feat}
                        </span>
                      ))}
                      {project.features.length > 2 && (
                        <span className="px-1.5 py-0.5 bg-brand-sand/20 text-[9px] font-mono text-brand-charcoal/50 rounded">
                          +{project.features.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-brand-sand/30">
                  <span className="text-[10px] font-mono text-brand-charcoal/50 uppercase tracking-widest">
                    Explore Details
                  </span>
                  <div className="w-6 h-6 rounded-full bg-brand-sand/50 group-hover:bg-brand-oak group-hover:text-brand-cream text-brand-charcoal flex items-center justify-center transition-all duration-300">
                    <span className="text-[11px] font-mono">→</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Portfolio Item Detail Side-Drawer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            
            {/* Dark back shade overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-brand-charcoal cursor-zoom-out"
            />

            {/* Content panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-2xl h-screen bg-brand-cream shadow-2xl z-10 flex flex-col justify-between border-l border-brand-sand overflow-y-auto"
            >
              <div>
                {/* Image Header with close controls */}
                <div className="relative aspect-video w-full bg-brand-charcoal">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Exit Cross button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    id="close-project-modal-btn"
                    className="absolute top-4 left-4 p-2 rounded-full bg-black/65 hover:bg-black text-white hover:scale-105 transition shadow-lg z-20"
                    title="Close Details"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-5 left-6 right-6 text-white z-10">
                    <span className="text-[10px] font-mono tracking-widest text-[#DFD1BF] uppercase bg-brand-oak/80 px-2 py-0.5 rounded border border-white/15">
                      {selectedProject.category} Project
                    </span>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold mt-2 font-display">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Sub-body technical metadata */}
                <div className="p-6 md:p-8 space-y-6 md:space-y-8">
                  
                  {/* Technical Spec Matrix Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl bg-brand-sand/40 border border-brand-sand">
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-brand-charcoal/50 block uppercase">Client Profile</span>
                      <div className="flex items-center gap-1.5 mt-1 text-brand-charcoal font-semibold text-xs md:text-sm">
                        <Building className="w-3.5 h-3.5 text-brand-oak" />
                        <span className="truncate">{selectedProject.client}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-brand-charcoal/50 block uppercase">Location</span>
                      <div className="flex items-center gap-1.5 mt-1 text-brand-charcoal font-semibold text-xs md:text-sm">
                        <MapPin className="w-3.5 h-3.5 text-brand-oak" />
                        <span>{selectedProject.location.replace(', Vadodara', '')}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-brand-charcoal/50 block uppercase">Year Built</span>
                      <div className="flex items-center gap-1.5 mt-1 text-brand-charcoal font-semibold text-xs md:text-sm">
                        <Calendar className="w-3.5 h-3.5 text-brand-oak" />
                        <span>{selectedProject.year}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-brand-charcoal/50 block uppercase">Built-up Area</span>
                      <span className="block mt-1 font-mono text-xs md:text-sm font-bold text-brand-terracotta">
                        {selectedProject.area}
                      </span>
                    </div>
                  </div>

                  {/* Paragraph */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-mono font-bold tracking-widest text-brand-oak uppercase">
                      Design Narrative & Scope
                    </h5>
                    <p className="text-sm md:text-base text-brand-charcoal/80 leading-relaxed text-justify">
                      {selectedProject.description} Designed as a flagship statement, this space establishes an exquisite rhythm using natural textures of brick, wood cladding, and structural screens of Teakwood. We prioritized a human-centric interior layout that naturally catches daylight and shifts elegantly into a spectacular evening sanctuary behind indirect linear recessed lighting.
                    </p>
                  </div>

                  {/* Crafted Architectural features checklist */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-mono font-bold tracking-widest text-brand-oak uppercase">
                      Handcrafted Fine Details
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedProject.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-none bg-brand-cream border border-brand-sand hover:border-brand-oak/40 transition">
                          <div className="p-0.5 rounded-none bg-emerald-50 text-emerald-600 mt-0.5">
                            <Check className="w-3 h-3" />
                          </div>
                          <div>
                            <span className="text-xs font-semibold block text-brand-charcoal">
                              {feat}
                            </span>
                            <span className="text-[9px] text-brand-charcoal/60 font-mono">
                              Master technician supervised
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Prompt Match Aesthetic Spotlight */}
                  <div className="p-4 rounded-lg bg-brand-sand/25 border-l-2 border-brand-terracotta flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-brand-terracotta shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-mono font-bold text-brand-terracotta uppercase tracking-wider block">
                        Kedar Aesthetic Highlight
                      </span>
                      <p className="text-xs text-brand-charcoal/70 mt-1 leading-relaxed">
                        This layout utilizes our custom terracotta brick masonry and linear led light integration, reflecting a classic Gujarati lineage updated for the modern Indian luxury lifestyle.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Share and Bookmark overlay Footer */}
              <div className="sticky bottom-0 bg-brand-cream border-t border-brand-sand p-6 flex items-center justify-between gap-4">
                <button
                  onClick={(e) => toggleBookmark(selectedProject.id, e)}
                  className={`flex-1 py-3 px-4 rounded border text-xs font-mono uppercase tracking-widest transition flex items-center justify-center gap-2 ${
                    bookmarkedIds.includes(selectedProject.id)
                      ? 'bg-brand-sand border-brand-oak/30 text-brand-charcoal'
                      : 'border-brand-charcoal hover:bg-brand-charcoal hover:text-white text-brand-charcoal'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${bookmarkedIds.includes(selectedProject.id) ? 'fill-brand-terracotta text-brand-terracotta' : ''}`} />
                  <span>{bookmarkedIds.includes(selectedProject.id) ? "Saved in Bookmarks" : "Save Architectural Spec"}</span>
                </button>

                <button
                  onClick={(e) => copyShareLink(selectedProject.id, e)}
                  className="py-3 px-4 rounded bg-brand-charcoal text-white hover:bg-brand-oak text-xs font-mono uppercase tracking-widest transition flex items-center justify-center gap-2"
                >
                  {copiedId === selectedProject.id ? (
                    <>
                      <Clipboard className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Copy Model Link</span>
                    </>
                  )}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
