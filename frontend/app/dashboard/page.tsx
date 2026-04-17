'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Leaf, ShoppingCart, MapPin, Users, Package, Award } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your urban farm
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">My Orders</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <ShoppingCart className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Rental Spaces</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">My Plants</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Leaf className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Community Posts</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Role-specific content */}
        {user.role === 'VENDOR' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2 text-green-600" />
                  My Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">You haven't listed any products yet.</p>
                <button className="mt-4 text-green-600 hover:text-green-700 font-medium">
                  + Add Your First Product
                </button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2 text-green-600" />
                  Certification Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    user.vendorProfile?.certificationStatus === 'APPROVED'
                      ? 'bg-green-100 text-green-800'
                      : user.vendorProfile?.certificationStatus === 'REJECTED'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {user.vendorProfile?.certificationStatus || 'NOT_SUBMITTED'}
                  </span>
                </div>
                {user.vendorProfile?.certificationStatus === 'PENDING' && (
                  <p className="text-sm text-gray-600 mt-2">
                    Your certification is under review
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left">
                <ShoppingCart className="h-6 w-6 text-green-600 mb-2" />
                <h3 className="font-semibold">Browse Marketplace</h3>
                <p className="text-sm text-gray-600">Find organic produce</p>
              </button>

              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left">
                <MapPin className="h-6 w-6 text-green-600 mb-2" />
                <h3 className="font-semibold">Rent a Space</h3>
                <p className="text-sm text-gray-600">Find garden plots</p>
              </button>

              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left">
                <Users className="h-6 w-6 text-green-600 mb-2" />
                <h3 className="font-semibold">Join Community</h3>
                <p className="text-sm text-gray-600">Share & learn</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
