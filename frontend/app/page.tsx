import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Leaf, ShoppingCart, MapPin, Users, Award, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Grow Your Own Food in the City
            </h1>
            <p className="text-xl mb-8 text-green-100 max-w-3xl mx-auto">
              Join our urban farming community. Rent garden spaces, buy organic produce, 
              and learn sustainable farming techniques from local experts.
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/register">
                <Button size="lg" variant="outline" className="bg-white text-green-600 hover:bg-gray-100">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/marketplace">
                <Button size="lg" className="bg-green-900 hover:bg-green-950">
                  Explore Marketplace
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Urban Farming
            </h2>
            <p className="text-xl text-gray-600">
              A complete platform for sustainable urban agriculture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rent Garden Spaces</h3>
              <p className="text-gray-600">
                Find and rent garden plots in your neighborhood. Perfect for growing your own vegetables and herbs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <ShoppingCart className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Organic Marketplace</h3>
              <p className="text-gray-600">
                Buy fresh, locally grown organic produce directly from urban farmers in your area.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Forum</h3>
              <p className="text-gray-600">
                Connect with fellow gardeners, share tips, and learn sustainable farming techniques.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Plant Tracking</h3>
              <p className="text-gray-600">
                Monitor your plants`&apos; growth, health status, and get notifications for harvest times.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Certified Organic</h3>
              <p className="text-gray-600">
                All vendors are verified and certified for organic farming practices and sustainability.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Become a Vendor</h3>
              <p className="text-gray-600">
                List your farm spaces and sell your organic produce to the local community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ready to Start Your Urban Farming Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of urban farmers growing sustainable food in their communities
          </p>
          <Link href="/register">
            <Button size="lg">
              Create Your Free Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
