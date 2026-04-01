import Head from 'next/head';
import { useState } from 'react';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import HeroBanner from '@/components/sections/HeroBanner';

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      slug: 'top-10-travel-destinations-2024',
      title: 'Top 10 Travel Destinations to Visit in 2024',
      excerpt: 'Discover the most amazing destinations that should be on your travel bucket list this year.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      author: 'Sarah Johnson',
      category: 'Destinations',
      date: 'Mar 15, 2024',
      readTime: 8,
    },
    {
      id: 2,
      slug: 'packing-tips-for-adventure-travel',
      title: 'Essential Packing Tips for Adventure Travel',
      excerpt: 'Learn how to pack smart for adventure trips and maximize space while staying organized.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop',
      author: 'Mike Turner',
      category: 'Travel Tips',
      date: 'Mar 10, 2024',
      readTime: 6,
    },
    {
      id: 3,
      slug: 'cultural-etiquette-around-the-world',
      title: 'Cultural Etiquette Guide: Do\'s and Don\'ts Around the World',
      excerpt: 'Respect local customs with our comprehensive guide to cultural etiquette in different countries.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      author: 'Emma Davis',
      category: 'Culture',
      date: 'Mar 5, 2024',
      readTime: 10,
    },
    {
      id: 4,
      slug: 'budget-travel-hacks-save-money',
      title: '10 Budget Travel Hacks to Save Money on Your Next Adventure',
      excerpt: 'Travel on a budget without sacrificing experiences with these clever money-saving tips.',
      image: 'https://images.unsplash.com/photo-1433086720675-4b5e5e7e19a0?w=400&h=300&fit=crop',
      author: 'John Smith',
      category: 'Budget Tips',
      date: 'Feb 28, 2024',
      readTime: 7,
    },
    {
      id: 5,
      slug: 'best-time-to-visit-iceland',
      title: 'Best Time to Visit Iceland: A Complete Seasonal Guide',
      excerpt: 'Learn when to visit Iceland for Northern Lights, summer adventures, or avoiding crowds.',
      image: 'https://images.unsplash.com/photo-1432405972618-c60b0b62b0ba?w=400&h=300&fit=crop',
      author: 'Lisa Anderson',
      category: 'Destinations',
      date: 'Feb 20, 2024',
      readTime: 9,
    },
    {
      id: 6,
      slug: 'solo-travel-safety-guide',
      title: 'Solo Travel Safety: Complete Guide for Female Travelers',
      excerpt: 'Everything you need to know to travel safely and confidently as a solo female traveler.',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=300&fit=crop',
      author: 'Rachel Green',
      category: 'Safety',
      date: 'Feb 15, 2024',
      readTime: 11,
    },
  ];

  const categories = ['All', 'Destinations', 'Travel Tips', 'Culture', 'Budget Tips', 'Safety'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <>
      <Head>
        <title>Travel Blog | iTrap</title>
        <meta
          name="description"
          content="Read travel tips, destination guides, and adventure stories from our blog"
        />
      </Head>

      <Header />

      {/* Hero */}
      <HeroBanner
        title="Travel Blog & Stories"
        subtitle="Tips, guides, and inspiring stories from travelers around the world"
        height="small"
      />

      {/* Blog Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <div className="mb-16">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-96 object-cover"
                />
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                      Featured
                    </span>
                    <span className="text-sm text-gray-600">{blogPosts[0].date}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-gray-700 mb-6 text-lg">{blogPosts[0].excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-600 text-sm">By {blogPosts[0].author}</span>
                      <span className="text-gray-600 text-sm">•</span>
                      <span className="text-gray-600 text-sm">{blogPosts[0].readTime} min read</span>
                    </div>
                    <a
                      href="#"
                      className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-12">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-gray-600 text-sm mb-2">{post.date}</p>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-600">
                      <span>{post.author}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime} min</span>
                    </div>
                    <a
                      href="#"
                      className="text-blue-600 font-semibold hover:text-blue-700 text-sm"
                    >
                      Read →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-16">
            <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-blue-100 mb-8">
            Get travel tips, destination guides, and exclusive offers delivered to your inbox
          </p>
          <form className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              required
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}
