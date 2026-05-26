/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service, Testimonial } from './types';

export const studioInfo = {
  name: "Kedar Designs",
  logoText: "KEDAR DESIGNS",
  tagline: "Crafting Timeless Spaces.",
  subtagline: "Luxury residential and commercial interior design tailored to your lifestyle.",
  address: "204, Darshanam Capital, Canal Ring Road, Vasna - Bhayli Main Rd, near Waves Club, Bhayli, Vadodara, Gujarat 391410",
  shortAddress: "Darshanam Capital, Vasna - Bhayli Main Rd, Vadodara",
  phone: "+91 96629 69122",
  phoneLink: "tel:+919662969122",
  email: "studio@kedardesigns.com",
  mapsLink: "https://maps.app.goo.gl/pnA54DKVG2VhfFpa7",
  hours: "Monday – Sunday: 9:00 AM – 6:00 PM",
  hoursDisclaimer: "Studio hours may vary during regional public holidays such as Eid al-Adha.",
  establishedYear: "2015",
  completedProjectsCount: "140+",
  activeProfessionals: "12",
  clientSatisfaction: "99%"
};

export const portfolioProjects: Project[] = [
  {
    id: "proj_1",
    title: "The Shanti Residence",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    description: "An elegant, minimalist 4-BHK villa combining traditional Indian warm terracotta with streamlined modern European furnishings.",
    location: "Bhayli, Vadodara",
    year: "2024",
    area: "4,200 sq.ft.",
    client: "Shah Family Office",
    features: ["Exposed Brick Accent Wall", "Teakwood Divider Screens", "Seamless Polished Beige Marble", "Hidden Cove Lighting"]
  },
  {
    id: "proj_2",
    title: "Darshanam Executive Suite",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    description: "High-end corporate office layout focusing on functional ergonomics and architectural grandeur to convey trust and refinement.",
    location: "Canal Ring Road, Vadodara",
    year: "2025",
    area: "2,800 sq.ft.",
    client: "Darshanam Holdings",
    features: ["Bespoke Acoustic Wood Panels", "Tempered Smoked Glass Rails", "Hidden Cable Trunking", "Custom Brass Front Desk"]
  },
  {
    id: "proj_3",
    title: "Terracotta Brick Screen Wall",
    category: "Bespoke",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    description: "A custom-engineered living room feature wall combining hand-molded clay bricks, indirect warm linear LEDs, and deep wood frames.",
    location: "Vasna Road, Vadodara",
    year: "2023",
    area: "180 sq.ft. (Feature)",
    client: "Mehta Residence",
    features: ["Handcrafted Mud Bricks", "Warm LED Strip Recesses", "Integrated Soundbar Mount", "Brushed Walnut Accents"]
  },
  {
    id: "proj_4",
    title: "The Golden Filament Ceiling",
    category: "Bespoke",
    image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=800&q=80",
    description: "Multi-tiered polished oak wood panel ceiling holding an array of hand-blown golden glass pendant chandeliers.",
    location: "Gotri, Vadodara",
    year: "2024",
    area: "450 sq.ft. (Ceiling)",
    client: "Patel Penthouse",
    features: ["Polished Red Oak Timber Panel", "Golden Glass Chandelier", "Ambient Dimmer Control", "Smart Scopic Lighting"]
  },
  {
    id: "proj_5",
    title: "Alkapuri Luxe Duplex",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    description: "Breathtaking double-height lounge using a balanced color palette of warm oak, warm off-white stucco, and bespoke marble paneling.",
    location: "Alkapuri, Vadodara",
    year: "2025",
    area: "5,500 sq.ft.",
    client: "Singhal Penthouse",
    features: ["Double Height Ceilings", "Beige Travertine Staircase", "Bespoke Silk Carpets", "Minimalist Blue Furniture"]
  },
  {
    id: "proj_6",
    title: "Waves Club Wellness Spa",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80",
    description: "A restorative, multi-sensory reception and consultation space reflecting zen principles with linear lighting and slate stone surfaces.",
    location: "Bhayli Near Waves Club, Vadodara",
    year: "2024",
    area: "3,100 sq.ft.",
    client: "Waves Club Group",
    features: ["Custom Soft Focus LEDs", "Waterfall Stone Accent", "Hidden Aroma Diffusing Vents", "Sleek Lounge Pods"]
  }
];

export const architecturalServices: Service[] = [
  {
    id: "serv_1",
    title: "Luxury Residential Interiors",
    description: "Turnkey interior designs for high-end villas, penthouses, and apartments that balance contemporary forms with warm organic textures.",
    icon: "Home",
    pricingEstimate: "Starts from ₹2,500 / sq.ft.",
    details: [
      "Custom layout drawings & space planning",
      "Material selection & high-definition 3D rendering",
      "Bespoke modular kitchen & wardrobe crafting",
      "Supervised carpentry and masonry execution"
    ]
  },
  {
    id: "serv_2",
    title: "High-End Corporate & Retail Architecture",
    description: "Prestige commercial spaces including corporate studios, retail hubs, and wellness centers structured to reflect premium brand identity.",
    icon: "Briefcase",
    pricingEstimate: "Starts from ₹3,000 / sq.ft.",
    details: [
      "Ergonomic workflow & spatial layouts",
      "Acoustic panel design & light engineering",
      "Brand-aligned reception & display showcases",
      "Compliance, electrical, and HVAC modeling"
    ]
  },
  {
    id: "serv_3",
    title: "Bespoke Lighting & Feature Wall Elements",
    description: "Technical ceiling design, innovative masonry accents, and smart architectural lighting integrated to create an unforgettable mood.",
    icon: "Sparkles",
    pricingEstimate: "Bespoke / Project Based Quote",
    details: [
      "Hand-layered brick & stone masonry features",
      "Custom timber ceiling grids with recessed tracks",
      "Indirect glowing LED diffuser channel details",
      "Smart dimming & automated mood pre-sets"
    ]
  }
];

export const designTestimonials: Testimonial[] = [
  {
    id: "test_1",
    name: "Rajesh Amin",
    role: "Managing Director",
    company: "Amin Agro Foods",
    content: "The exposed brick accent wall paired with the custom wooden ceilings Kedar Designs built for our main living area is a absolute masterpiece. Visitors ask about it constantly. Truly world-class craftsmanship right here in Bhayli Vadodara.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test_2",
    name: "Dr. Shruti Patel",
    role: "Chief Practitioner",
    company: "Care Dental Clinic",
    content: "Their absolute dedication to spatial planning and precise material tracking streamlined our commercial design. The ambient LED light setup makes our clinical space feel warm and highly professional. Highly recommended!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test_3",
    name: "Vikram Singhal",
    role: "Founder & CFO",
    company: "Singhal Developers",
    content: "Working with Kedar Designs for our luxury duplex on Vasna road was seamless. They balanced our demand for high-end modern furniture with rich, warm oak details beautifully, and stayed exactly on schedule despite local holidays.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  }
];
