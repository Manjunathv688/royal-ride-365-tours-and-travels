export interface ItineraryItem {
  day: number;
  title: string;
  desc: string;
}

export interface ReviewItem {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface TourPackage {
  id: string;
  name: string;
  category: string; // e.g. "Nature", "Beach", "Heritage", "Adventure", "Honeymoon"
  type: 'domestic' | 'international';
  price: number;
  duration: string;
  bannerImage: string;
  images: string[];
  description: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryItem[];
  reviews: ReviewItem[];
  faqs: FAQItem[];
  seoTitle: string;
  seoMetaDesc: string;
  slug: string;
  rating: number;
  startingCity: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Travel Guides' | 'Visa Updates' | 'Destination Reviews' | 'Family Travel' | 'Honeymoon Travel' | 'Budget Travel';
  excerpt: string;
  content: string;
  image: string;
  publishedDate: string;
  author: string;
  readTime: string;
  tags: string[];
}

export type PageView =
  | 'home'
  | 'about'
  | 'contact'
  | 'domestic-tours'
  | 'international-tours'
  | 'flight-booking'
  | 'hotel-booking'
  | 'visa-services'
  | 'honeymoon-packages'
  | 'group-tours'
  | 'blog'
  | 'testimonials'
  | 'faq'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'package-detail'
  | 'custom-package-builder';

export interface LeadEnquiry {
  name: string;
  email: string;
  phone: string;
  destination: string;
  travelDate: string;
  passengers: number;
  packageType: string;
  message?: string;
}
