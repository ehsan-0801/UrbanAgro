'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Search, ShoppingCart, SlidersHorizontal } from 'lucide-react';
import toast from 'react-hot-toast';
import { platformApi } from '@/lib/api/platform';
import { getApiErrorMessage } from '@/lib/api/error';
import { useAuthStore } from '@/store/authStore';
import { Produce } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/StatusBadge';

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export default function MarketplacePage() {
  const { user, isAuthenticated } = useAuthStore();
  const [products, setProducts] = useState<Produce[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [orderingId, setOrderingId] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))).sort(),
    [products]
  );

  const loadProducts = async (params?: { search?: string; category?: string }) => {
    try {
      setIsLoading(true);
      const response = await platformApi.products({
        limit: 24,
        search: params?.search,
        category: params?.category,
      });
      setProducts(response.data?.data || []);
    } catch {
      toast.error('Could not load marketplace products');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    loadProducts({ search, category });
  };

  const handleOrder = async (product: Produce) => {
    if (!isAuthenticated || user?.role !== 'CUSTOMER') {
      toast.error('Sign in as a customer to place orders');
      return;
    }

    try {
      setOrderingId(product.id);
      await platformApi.createOrder({ produceId: product.id, quantity: 1 });
      toast.success('Order placed successfully');
      loadProducts({ search, category });
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not place order'));
    } finally {
      setOrderingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7faf4]">
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-[#1f7a4d]">
                Marketplace
              </p>
              <h1 className="mt-2 text-4xl font-black tracking-tight text-black">
                Certified local produce
              </h1>
              <p className="mt-2 max-w-2xl text-black">
                Browse approved products from verified urban farmers and place quick
                customer orders.
              </p>
            </div>

            <form
              onSubmit={handleSearch}
              className="grid gap-3 rounded-lg border border-black/10 bg-[#f7faf4] p-3 shadow-sm sm:grid-cols-[1fr_180px_auto]"
            >
              <Input
                aria-label="Search products"
                placeholder="Search produce, herbs, tools"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <select
                aria-label="Category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="min-h-11 rounded-lg border border-black/30 bg-white px-3 py-2 text-black shadow-sm focus:border-black focus:outline-none focus:ring-2 focus:ring-[#1f7a4d]/25"
              >
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <Button type="submit" className="flex items-center justify-center gap-2">
                <Search className="h-4 w-4" />
                Search
              </Button>
            </form>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-black">
          <SlidersHorizontal className="h-4 w-4 text-green-700" />
          {isLoading ? 'Loading products' : `${products.length} products shown`}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="flex h-full flex-col transition-transform duration-200 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <p className="mt-1 text-sm text-slate-500">{product.category}</p>
                  </div>
                  <StatusBadge value={product.certificationStatus} />
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <p className="line-clamp-3 text-sm text-slate-600">
                  {product.description}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-slate-500">Price</p>
                    <p className="font-semibold text-slate-950">
                      {money.format(product.price)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Available</p>
                    <p className="font-semibold text-slate-950">
                      {product.availableQuantity}
                    </p>
                  </div>
                </div>
                <div className="mt-5 border-t pt-4 text-sm text-slate-600">
                  {product.vendor?.farmName || 'Urban vendor'}
                </div>
                <Button
                  className="mt-4 flex w-full items-center justify-center gap-2"
                  onClick={() => handleOrder(product)}
                  isLoading={orderingId === product.id}
                  disabled={product.availableQuantity < 1}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Order One
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {!isLoading && products.length === 0 && (
          <div className="rounded-lg border border-dashed bg-white p-10 text-center text-slate-600">
            No approved products match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}
