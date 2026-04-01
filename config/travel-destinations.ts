// Travel destinations data for iTrap
import { Destination } from '@/types';

export const destinations: Destination[] = [
  {
    id: 'maldives',
    slug: 'maldives',
    name: 'Maldives',
    region: 'Asia',
    country: 'Maldives',
    description: 'Experience paradise with crystal-clear waters, world-class diving, and overwater bungalows. The Maldives offers the ultimate tropical getaway with pristine beaches and vibrant coral reefs.',
    shortDescription: 'Tropical island paradise with world-class diving and luxury resorts',
    image: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1455218873509-8097f029cfe0?w=800&h=600&fit=crop',
    ],
    rating: 4.8,
    reviews: 2450,
    highlights: [
      'Overwater bungalows',
      'World-class diving',
      'Pristine beaches',
      'Luxury resorts',
      'Water sports',
    ],
    bestTimeToVisit: 'November to April',
    duration: '5-10 days',
    difficulty: 'Easy',
    climate: 'Tropical, warm year-round',
    languages: ['Dhivehi', 'English'],
    currency: 'Maldivian Rufiyaa',
    visaRequired: false,
    relatedDestinations: ['bali', 'thailand', 'seychelles'],
  },
  {
    id: 'bali',
    slug: 'bali',
    name: 'Bali',
    region: 'Asia',
    country: 'Indonesia',
    description: 'Discover the magic of Bali with its stunning temples, terraced rice paddies, and vibrant culture. From beach clubs to mountain temples, Bali offers diverse experiences for every traveler.',
    shortDescription: 'Cultural paradise with temples, rice paddies, and beautiful beaches',
    image: 'https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop',
    ],
    rating: 4.7,
    reviews: 3820,
    highlights: [
      'Ancient temples',
      'Rice terraces',
      'Beach clubs',
      'Surfing',
      'Yoga retreats',
      'Nightlife',
    ],
    bestTimeToVisit: 'April to October',
    duration: '7-14 days',
    difficulty: 'Easy',
    climate: 'Tropical, humid',
    languages: ['Indonesian', 'English'],
    currency: 'Indonesian Rupiah',
    visaRequired: false,
    relatedDestinations: ['maldives', 'thailand', 'lombok'],
  },
  {
    id: 'patagonia',
    slug: 'patagonia',
    name: 'Patagonia',
    region: 'South America',
    country: 'Argentina & Chile',
    description: 'Adventure awaits in Patagonia with dramatic mountain peaks, pristine glaciers, and world-class trekking. Experience untouched wilderness and stunning natural landscapes.',
    shortDescription: 'Adventure destination with dramatic mountains, glaciers, and trekking',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    ],
    rating: 4.9,
    reviews: 1560,
    highlights: [
      'Torres del Paine',
      'Glacier hiking',
      'Mount Fitz Roy',
      'Camping',
      'Wildlife viewing',
    ],
    bestTimeToVisit: 'December to February',
    duration: '10-14 days',
    difficulty: 'Challenging',
    climate: 'Cold, windy',
    languages: ['Spanish', 'English'],
    currency: 'Argentine Peso / Chilean Peso',
    visaRequired: false,
    relatedDestinations: ['peru', 'atacama', 'iceland'],
  },
  {
    id: 'iceland',
    slug: 'iceland',
    name: 'Iceland',
    region: 'Europe',
    country: 'Iceland',
    description: 'Explore the land of fire and ice with waterfalls, geysers, glaciers, and volcanic landscapes. Iceland offers dramatic natural wonders and unique Northern Lights experiences.',
    shortDescription: 'Land of fire and ice with waterfalls, geysers, and Northern Lights',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0b62b0ba?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1432405972618-c60b0b62b0ba?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop',
    ],
    rating: 4.8,
    reviews: 2890,
    highlights: [
      'Golden Circle',
      'Blue Lagoon',
      'Northern Lights',
      'Waterfalls',
      'Glaciers',
      'Black sand beaches',
    ],
    bestTimeToVisit: 'September to March (Northern Lights) / June to August (Midnight Sun)',
    duration: '7-10 days',
    difficulty: 'Moderate',
    climate: 'Cool, windy',
    languages: ['Icelandic', 'English'],
    currency: 'Icelandic Króna',
    visaRequired: false,
    relatedDestinations: ['norway', 'greenland', 'faroe-islands'],
  },
  {
    id: 'japan',
    slug: 'japan',
    name: 'Japan',
    region: 'Asia',
    country: 'Japan',
    description: 'Journey through modern and traditional Japan. From bustling Tokyo to serene temples in Kyoto, experience unique culture, delicious cuisine, and stunning natural scenery.',
    shortDescription: 'Blend of modern culture and ancient traditions with stunning landscapes',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1540959375944-7049f642e9d2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&h=600&fit=crop',
    ],
    rating: 4.8,
    reviews: 3200,
    highlights: [
      'Tokyo experiences',
      'Kyoto temples',
      'Mount Fuji',
      'Geisha culture',
      'Cherry blossoms',
      'Japanese cuisine',
    ],
    bestTimeToVisit: 'March to May (Cherry Blossoms) / September to November (Fall)',
    duration: '10-14 days',
    difficulty: 'Easy',
    climate: 'Temperate',
    languages: ['Japanese', 'English (limited)'],
    currency: 'Japanese Yen',
    visaRequired: false,
    relatedDestinations: ['thailand', 'south-korea', 'vietnam'],
  },
  {
    id: 'switzerland',
    slug: 'switzerland',
    name: 'Switzerland',
    region: 'Europe',
    country: 'Switzerland',
    description: 'Experience Alpine beauty with pristine lakes, charming villages, and world-class hiking. Switzerland offers perfect blend of natural wonders and luxury experiences.',
    shortDescription: 'Alpine paradise with mountains, lakes, and charming villages',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    ],
    rating: 4.7,
    reviews: 2340,
    highlights: [
      'Jungfrau region',
      'Interlaken',
      'Alpine lakes',
      'Mountain railway',
      'Hiking trails',
      'Swiss cuisine',
    ],
    bestTimeToVisit: 'June to September',
    duration: '7-10 days',
    difficulty: 'Moderate',
    climate: 'Cool, variable',
    languages: ['German', 'French', 'Italian', 'English'],
    currency: 'Swiss Franc',
    visaRequired: false,
    relatedDestinations: ['austria', 'italy', 'france'],
  },
];

export const getDestinationBySlug = (slug: string): Destination | undefined => {
  return destinations.find((d) => d.slug === slug);
};

export const getDestinationsByRegion = (region: string): Destination[] => {
  return destinations.filter((d) => d.region === region);
};

export const getPopularDestinations = (limit: number = 6): Destination[] => {
  return [...destinations].sort((a, b) => b.rating - a.rating).slice(0, limit);
};

export const searchDestinations = (query: string): Destination[] => {
  const lowerQuery = query.toLowerCase();
  return destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(lowerQuery) ||
      d.country.toLowerCase().includes(lowerQuery) ||
      d.description.toLowerCase().includes(lowerQuery) ||
      d.highlights.some((h) => h.toLowerCase().includes(lowerQuery))
  );
};
