import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';

export default function ServerErrorPage() {
  return (
    <>
      <Head>
        <title>Server Error | iTrap</title>
      </Head>

      <Header />

      <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-gray-900 mb-4">500</h1>
            <p className="text-2xl font-bold text-gray-900 mb-2">Server Error</p>
            <p className="text-gray-600 mb-8">
              Something went wrong on our end. Our team has been notified and is working on fixing it.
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
              href="/contact"
              className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200"
            >
              Contact Support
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
                d="M12 9v2m0 4v2m0 4v2M6.343 3.665c.886-.887 2.318-.887 3.535 0l6.364 6.364c.617.617.617 1.618 0 2.235l-6.364 6.364c-.617.617-1.618.617-2.235 0L3.808 12.4c-.887-.887-.887-2.318 0-3.535l2.535-2.2z"
              />
            </svg>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
