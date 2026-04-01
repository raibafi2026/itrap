import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>Page Not Found | iTrap</title>
      </Head>

      <Header />

      <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
            <p className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</p>
            <p className="text-gray-600 mb-8">
              Oops! It seems the page you're looking for doesn't exist. Let's get you back on track!
            </p>
          </div>

          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Go Home
            </Link>
            <Link
              href="/destinations"
              className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200"
            >
              Explore Destinations
            </Link>
          </div>

          {/* Illustration */}
          <div className="mt-12">
            <svg
              className="w-48 h-48 mx-auto text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={0.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
