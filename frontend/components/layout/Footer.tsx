import React from 'react';
import { Leaf } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-black/10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1f7a4d] text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="text-xl font-black text-black">Urban Farm</span>
            </div>
            <p className="mb-4 max-w-xl text-sm leading-6 text-black">
              Connecting urban communities through sustainable farming. Grow your own food, support local farmers, and build a greener future.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wide text-black mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/marketplace" className="text-sm font-semibold text-black hover:text-[#1f7a4d]">Marketplace</a></li>
              <li><a href="/rental-spaces" className="text-sm font-semibold text-black hover:text-[#1f7a4d]">Rental Spaces</a></li>
              <li><a href="/community" className="text-sm font-semibold text-black hover:text-[#1f7a4d]">Community</a></li>
              <li><a href="/about" className="text-sm font-semibold text-black hover:text-[#1f7a4d]">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wide text-black mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="/help" className="text-sm font-semibold text-black hover:text-[#1f7a4d]">Help Center</a></li>
              <li><a href="/contact" className="text-sm font-semibold text-black hover:text-[#1f7a4d]">Contact Us</a></li>
              <li><a href="/terms" className="text-sm font-semibold text-black hover:text-[#1f7a4d]">Terms of Service</a></li>
              <li><a href="/privacy" className="text-sm font-semibold text-black hover:text-[#1f7a4d]">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-black/10 mt-8 pt-8 text-center">
          <p className="text-sm font-medium text-black">&copy; {new Date().getFullYear()} Urban Farm Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
