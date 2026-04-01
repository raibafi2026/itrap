'use client';

import { getPopularDestinations } from '@/config/travel-destinations';
import DestinationCard from '@/components/cards/DestinationCard';

interface FeaturedDestinationsProps {
  title?: string;
  subtitle?: string;
  limit?: number;
}

export default function FeaturedDestinations({
  title = 'Explore Popular Destinations',
  subtitle = 'Discover the most visited and highly-rated destinations curated by our travel experts',
  limit = 6,
}: FeaturedDestinationsProps) {
  const destinations = getPopularDestinations(limit);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, idx) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              featured={idx === 0}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="/destinations"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105"
          >
            View All Destinations
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
