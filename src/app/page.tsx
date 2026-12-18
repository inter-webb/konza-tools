import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Konza
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Sort it. Pay only when you use it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/login">
              Login
            </Button>
            <Button href="/register" variant="outline">
              Register
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
