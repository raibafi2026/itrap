'use client';

import Link from 'next/link';
import { Destination } from '@/types';

interface DestinationCardProps {
  destination: Destination;
  featured?: boolean;
}

export default function DestinationCard({
  destination,
  featured = false,
}: DestinationCardProps) {
  return (
    <Link href={`/destinations/${destination.slug}`}>
      <div
        className={`group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 h-full ${
          featured ? 'md:col-span-2 md:row-span-2' : ''
        }`}
      >
        {/* Image */}
        <div className={`relative w-full ${featured ? 'h-96' : 'h-64'} overflow-hidden`}>
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Badge */}
          {destination.rating >= 4.8 && (
            <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              ★ {destination.rating}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          {/* Region */}
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-block px-3 py-1 bg-blue-600/80 backdrop-blur-sm rounded-full text-xs font-semibold">
              {destination.region}
            </span>
            {destination.difficulty && (
              <span className="inline-block px-3 py-1 bg-gray-900/50 backdrop-blur-sm rounded-full text-xs font-medium">
                {destination.difficulty}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
            {destination.name}
          </h3>

          {/* Country */}
          <p className="text-gray-200 text-sm mb-3">📍 {destination.country}</p>

          {/* Short description */}
          <p className="text-gray-100 text-sm line-clamp-2 mb-4">
            {destination.shortDescription}
          </p>

          {/* Highlights (featured only) */}
          {featured && (
            <div className="flex flex-wrap gap-2 mb-4">
              {destination.highlights.slice(0, 4).map((highlight, idx) => (
                <span
                  key={idx}
                  className="inline-block px-2 py-1 bg-blue-500/70 rounded text-xs"
                >
                  {highlight}
                </span>
              ))}
            </div>
          )}

          {/* Best Time */}
          <p className="text-gray-200 text-xs">
            🗓️ Best: {destination.bestTimeToVisit}
          </p>

          {/* CTA */}
          <div className="mt-4 flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all">
            Explore <span className="ml-2">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
