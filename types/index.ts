// Core types for iTrap travel theme

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: string;
  country: string;
  description: string;
  shortDescription: string;
  image: string;
  images: string[];
  rating: number;
  reviews: number;
  highlights: string[];
  bestTimeToVisit: string;
  duration: string; // e.g., "5-7 days"
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  altitude?: string;
  climate: string;
  languages: string[];
  currency: string;
  visaRequired: boolean;
  visaInfo?: string;
  relatedDestinations: string[]; // slugs
}

export interface TourPackage {
  id: string;
  slug: string;
  name: string;
  destinationId: string;
  destinationName: string;
  description: string;
  shortDescription: string;
  image: string;
  images: string[];
  duration: number; // days
  groupSize: { min: number; max: number };
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  price: {
    per_person: number;
    currency: string;
    original: number;
    discount: number; // percentage
  };
  rating: number;
  reviews: number;
  includes: string[];
  excludes: string[];
  itinerary: ItineraryDay[];
  highlights: string[];
  availableDates: string[];
  maxParticipants: number;
  minParticipants: number;
  featured: boolean;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
  meals: string[];
  accommodation?: string;
  image?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: Author;
  category: string;
  tags: string[];
  image: string;
  publishedAt: string;
  updatedAt: string;
  readTime: number; // minutes
  featured: boolean;
}

export interface Author {
  id: string;
  name: string;
  email: string;
  image: string;
  bio: string;
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  image?: string;
  content: string;
  rating: number;
  tourPackage?: string;
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  image: string;
  bio: string;
  specialties: string[];
  email?: string;
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  type: 'inquiry' | 'booking' | 'feedback' | 'other';
  sendAt?: string;
}

export interface BookingRequest {
  id?: string;
  tourPackageId: string;
  tourPackageName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  numberOfPeople: number;
  travelDate: string;
  specialRequests?: string;
  createdAt?: string;
}

export interface Review {
  id: string;
  rating: number;
  title: string;
  content: string;
  author: string;
  authorImage?: string;
  verified: boolean;
  helpful: number;
  createdAt: string;
  destination?: string;
  tourPackage?: string;
}

export interface FilterOptions {
  region?: string;
  priceRange?: [number, number];
  difficulty?: string;
  duration?: string;
  rating?: number;
  featured?: boolean;
}

export interface PaginationMeta {
  total: number;
  pages: number;
  current: number;
  perPage: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}
