/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectCategory = 'Residential' | 'Commercial' | 'Bespoke';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  description: string;
  location: string;
  year: string;
  area: string;
  client: string;
  features: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  pricingEstimate: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  budgetRange: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  createdAt: string;
  status: 'Pending' | 'Confirmed';
}

export interface InteractiveLightSettings {
  daylight: boolean;
  ledStrips: boolean;
  chandelier: boolean;
}
