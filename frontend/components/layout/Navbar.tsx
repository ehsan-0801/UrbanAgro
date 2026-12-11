'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Leaf, User, LogOut, ShoppingCart, Home, MapPin, Users } from 'lucide-react';
import toast from 'react-hot-toast';

export const Navbar: React.FC = () => {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    router.push('/');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1f7a4d] text-white shadow-sm">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="text-lg font-black tracking-tight text-black">Urban Farm</span>
            </Link>

            <div className="hidden md:flex ml-10 items-center gap-1">
              <Link
                href="/"
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#eef6ea]"
              >
                <Home className="h-4 w-4" />
                Home
              </Link>
              <Link
                href="/marketplace"
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#eef6ea]"
              >
                <ShoppingCart className="h-4 w-4" />
                Marketplace
              </Link>
              <Link
                href="/rental-spaces"
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#eef6ea]"
              >
                <MapPin className="h-4 w-4" />
                Rental Spaces
              </Link>
              <Link
                href="/community"
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#eef6ea]"
              >
                <Users className="h-4 w-4" />
                Community
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && user ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 rounded-lg border border-black/10 bg-[#f8fbf5] px-3 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#eef6ea]"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden md:inline">{user.name}</span>
                  <span className="rounded-md bg-[#dff3e4] px-2 py-1 text-xs font-bold text-black">
                    {user.role}
                  </span>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center space-x-1"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden md:inline">Logout</span>
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
