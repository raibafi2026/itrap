import Head from 'next/head';
import { useState } from 'react';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import HeroBanner from '@/components/sections/HeroBanner';

export default function ToursPage() {
  // Sample tour data
  const tours = [
    {
      id: 1,
      name: 'Maldives Paradise Package',
      destination: 'Maldives',
      image: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=400&h=300&fit=crop',
      price: 2499,
      originalPrice: 3299,
      rating: 4.9,
      reviews: 245,
      duration: 7,
      difficulty: 'Easy',
      groupSize: '2-8 people',
    },
    {
      id: 2,
      name: 'Bali Cultural Immersion',
      destination: 'Bali',
      image: 'https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?w=400&h=300&fit=crop',
      price: 1799,
      originalPrice: 2299,
      rating: 4.8,
      reviews: 382,
      duration: 10,
      difficulty: 'Easy',
      groupSize: '2-10 people',
    },
    {
      id: 3,
      name: 'Patagonia Adventure Trek',
      destination: 'Patagonia',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      price: 3299,
      originalPrice: 4299,
      rating: 4.9,
      reviews: 156,
      duration: 12,
      difficulty: 'Challenging',
      groupSize: '4-8 people',
    },
    {
      id: 4,
      name: 'Iceland Golden Circle & Northern Lights',
      destination: 'Iceland',
      image: 'https://images.unsplash.com/photo-1432405972618-c60b0b62b0ba?w=400&h=300&fit=crop',
      price: 2199,
      originalPrice: 2899,
      rating: 4.8,
      reviews: 289,
      duration: 8,
      difficulty: 'Moderate',
      groupSize: '2-10 people',
    },
    {
      id: 5,
      name: 'Japan Traditional & Modern',
      destination: 'Japan',
      image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=300&fit=crop',
      price: 2899,
      originalPrice: 3699,
      rating: 4.8,
      reviews: 320,
      duration: 12,
      difficulty: 'Easy',
      groupSize: '2-10 people',
    },
    {
      id: 6,
      name: 'Swiss Alps Hiking Tour',
      destination: 'Switzerland',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=300&fit=crop',
      price: 2299,
      originalPrice: 2999,
      rating: 4.7,
      reviews: 234,
      duration: 9,
      difficulty: 'Moderate',
      groupSize: '3-8 people',
    },
  ];

  const [priceFilter, setPriceFilter] = useState<[number, number]>([0, 5000]);
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');

  const filteredTours = tours.filter((tour) => {
    const matchesPrice = tour.price >= priceFilter[0] && tour.price <= priceFilter[1];
    const matchesDifficulty = difficultyFilter === 'all' || tour.difficulty === difficultyFilter;
    return matchesPrice && matchesDifficulty;
  });

  return (
    <>
      <Head>
        <title>Tour Packages | iTrap</title>
        <meta name="description" content="Browse our curated collection of tour packages" />
      </Head>

      <Header />

      {/* Hero */}
      <HeroBanner
        title="Our Tour Packages"
        subtitle="Discover our carefully curated tour packages to unforgettable destinations"
        height="small"
      />

      {/* Tours Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-md sticky top-20">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Filters</h3>

                {/* Price Range */}
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Price Range</h4>
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="100"
                    value={priceFilter[1]}
                    onChange={(e) =>
                      setPriceFilter([priceFilter[0], parseInt(e.target.value)])
                    }
                    className="w-full"
                  />
                  <p className="text-gray-600 text-sm mt-2">
                    ${priceFilter[0]} - ${priceFilter[1]}
                  </p>
                </div>

                {/* Difficulty */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Difficulty</h4>
                  <div className="space-y-3">
                    {['all', 'Easy', 'Moderate', 'Challenging'].map((level) => (
                      <label key={level} className="flex items-center">
                        <input
                          type="radio"
                          name="difficulty"
                          value={level}
                          checked={difficultyFilter === level}
                          onChange={(e) => setDifficultyFilter(e.target.value)}
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="ml-3 text-gray-700 capitalize">
                          {level === 'all' ? 'All Levels' : level}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tours Grid */}
            <div className="lg:col-span-3">
              <p className="text-gray-600 mb-6">
                Showing {filteredTours.length} tour{filteredTours.length !== 1 ? 's' : ''}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTours.map((tour) => (
                  <div
                    key={tour.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={tour.image}
                        alt={tour.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                        ★ {tour.rating}
                      </div>
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        -{Math.round(((tour.originalPrice - tour.price) / tour.originalPrice) * 100)}%
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <p className="text-blue-600 font-semibold text-sm mb-2">{tour.destination}</p>
                      <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {tour.name}
                      </h3>

                      {/* Details */}
                      <div className="space-y-2 mb-4 text-sm text-gray-600">
                        <p>🗓️ {tour.duration} Days</p>
                        <p>👥 {tour.groupSize}</p>
                        <p>📊 {tour.difficulty} Level</p>
                        <p className="text-xs text-gray-500">({tour.reviews} reviews)</p>
                      </div>

                      {/* Price */}
                      <div className="mb-4 pb-4 border-b border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl font-bold text-blue-600">
                            ${tour.price}
                          </span>
                          <span className="text-sm text-gray-500 line-through">
                            ${tour.originalPrice}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">per person</p>
                      </div>

                      {/* CTA */}
                      <button className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredTours.length === 0 && (
                <div className="text-center py-12 bg-white rounded-lg">
                  <p className="text-gray-600">No tours found matching your criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
