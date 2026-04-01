import Head from 'next/head';
import { useState } from 'react';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import HeroBanner from '@/components/sections/HeroBanner';
import DestinationCard from '@/components/cards/DestinationCard';
import { destinations } from '@/config/travel-destinations';

export default function DestinationsPage() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const regions = ['All', ...new Set(destinations.map((d) => d.region))];

  const filteredDestinations = destinations.filter((d) => {
    const matchesRegion = filter === 'all' || d.region === filter;
    const matchesSearch =
      searchQuery === '' ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <>
      <Head>
        <title>Destinations | iTrap</title>
        <meta name="description" content="Explore amazing travel destinations around the world" />
      </Head>

      <Header />

      {/* Hero */}
      <HeroBanner
        title="Explore Destinations"
        subtitle="Discover the world's most beautiful and exciting travel destinations"
        height="small"
      />

      {/* Filters & Content */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Filters */}
          <div className="mb-12">
            <div className="bg-white p-6 rounded-lg shadow-md">
              {/* Search */}
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Region Filter */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Filter by Region</h3>
                <div className="flex flex-wrap gap-2">
                  {regions.map((region) => (
                    <button
                      key={region}
                      onClick={() => setFilter(region === 'All' ? 'all' : region)}
                      className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                        (region === 'All' && filter === 'all') ||
                        (region !== 'All' && filter === region)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-gray-600 mb-6">
            Showing {filteredDestinations.length} destination{filteredDestinations.length !== 1 ? 's' : ''}
          </p>

          {/* Grid */}
          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDestinations.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg">
              <svg
                className="w-16 h-16 text-gray-400 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No destinations found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
