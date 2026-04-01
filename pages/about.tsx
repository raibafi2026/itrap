import Head from 'next/head';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import HeroBanner from '@/components/sections/HeroBanner';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Alex Thompson',
      position: 'Founder & CEO',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      bio: '15+ years in travel industry',
    },
    {
      name: 'Maria Garcia',
      position: 'Head of Experiences',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
      bio: 'Expert in destination curation',
    },
    {
      name: 'James Wu',
      position: 'Operations Manager',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      bio: 'Ensures flawless trip execution',
    },
    {
      name: 'Sophie Laurent',
      position: 'Travel Consultant',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie',
      bio: 'Personalized travel planning expert',
    },
  ];

  const timeline = [
    {
      year: '2015',
      title: 'Founded iTrap',
      description: 'Started with a passion to revolutionize travel experiences',
    },
    {
      year: '2017',
      title: '10,000+ Happy Travelers',
      description: 'Reached milestone of satisfied customers',
    },
    {
      year: '2019',
      title: 'Global Expansion',
      description: 'Expanded operations to 50+ countries worldwide',
    },
    {
      year: '2021',
      title: 'Industry Awards',
      description: 'Recognized as Best Travel Company by Travel Monthly',
    },
    {
      year: '2023',
      title: '100,000+ Adventures',
      description: 'Completed our 100,000th successful trip',
    },
  ];

  return (
    <>
      <Head>
        <title>About Us | iTrap</title>
        <meta
          name="description"
          content="Learn about iTrap's mission to provide unforgettable travel experiences"
        />
      </Head>

      <Header />

      {/* Hero */}
      <HeroBanner
        title="About iTrap"
        subtitle="Creating unforgettable travel experiences since 2015"
        height="small"
      />

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                iTrap was founded with a simple yet powerful vision: to make travel accessible,
                meaningful, and unforgettable for everyone. We believe that travel is not just
                about visiting places; it's about discovering yourself and connecting with the
                world.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Starting from a small team of travel enthusiasts, we've grown into a trusted
                platform serving over 100,000 travelers worldwide. Every journey we organize is
                carefully curated to ensure you get the best experiences, local insights, and
                lasting memories.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Today, iTrap stands for quality, authenticity, and your complete travel satisfaction.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=500&fit=crop"
              alt="Travel"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Mission & Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-700">
                To empower travelers with curated experiences that transform perspectives and
                create lifelong memories while supporting local communities.
              </p>
            </div>

            {/* Authenticity */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Authenticity</h3>
              <p className="text-gray-700">
                We believe in genuine experiences. Every destination and activity is carefully
                selected to provide authentic local insights and cultural immersion.
              </p>
            </div>

            {/* Sustainability */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20H7m6-4v4m0-11v3m0 0h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainability</h3>
              <p className="text-gray-700">
                We're committed to responsible tourism that respects the environment and supports
                local communities for future generations to enjoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Journey
          </h2>

          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {timeline.length - idx}
                  </div>
                  {idx !== timeline.length - 1 && (
                    <div className="w-1 h-16 bg-blue-200 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-blue-600 font-semibold text-lg">{item.year}</p>
                  <h3 className="text-xl font-bold text-gray-900 mt-1">{item.title}</h3>
                  <p className="text-gray-600 mt-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Meet Our Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-blue-600 font-semibold text-sm mb-2">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">100K+</p>
              <p className="text-blue-100">Happy Travelers</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">50+</p>
              <p className="text-blue-100">Countries</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">200+</p>
              <p className="text-blue-100">Destinations</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">9+</p>
              <p className="text-blue-100">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
