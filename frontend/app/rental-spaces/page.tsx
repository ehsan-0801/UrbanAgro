'use client';

import { FormEvent, useEffect, useState } from 'react';
import { CalendarDays, MapPin, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { platformApi } from '@/lib/api/platform';
import { getApiErrorMessage } from '@/lib/api/error';
import { useAuthStore } from '@/store/authStore';
import { RentalSpace } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const today = new Date().toISOString().slice(0, 10);

export default function RentalSpacesPage() {
  const { user, isAuthenticated } = useAuthStore();
  const [spaces, setSpaces] = useState<RentalSpace[]>([]);
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [isLoading, setIsLoading] = useState(true);
  const [bookingId, setBookingId] = useState<string | null>(null);

  const loadSpaces = async (locationFilter?: string) => {
    try {
      setIsLoading(true);
      const response = await platformApi.rentalSpaces({
        limit: 24,
        location: locationFilter,
      });
      setSpaces(response.data?.data || []);
    } catch {
      toast.error('Could not load rental spaces');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSpaces();
  }, []);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    loadSpaces(location);
  };

  const handleBook = async (space: RentalSpace) => {
    if (!isAuthenticated || user?.role !== 'CUSTOMER') {
      toast.error('Sign in as a customer to rent a space');
      return;
    }

    try {
      setBookingId(space.id);
      await platformApi.bookRentalSpace(space.id, { startDate, endDate });
      toast.success('Garden space booked');
      loadSpaces(location);
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not book this space'));
    } finally {
      setBookingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7faf4]">
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-[#1f7a4d]">
                Garden rentals
              </p>
              <h1 className="mt-2 text-4xl font-black tracking-tight text-black">
                Book an available growing plot
              </h1>
              <p className="mt-2 max-w-2xl text-black">
                Search certified vendor spaces by location and reserve dates for
                customer rentals.
              </p>
            </div>

            <form onSubmit={handleSearch} className="rounded-lg border border-black/10 bg-[#f7faf4] p-3 shadow-sm">
              <div className="grid gap-3">
                <Input
                  aria-label="Location"
                  placeholder="Search by neighborhood or city"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="Start"
                    type="date"
                    value={startDate}
                    onChange={(event) => setStartDate(event.target.value)}
                  />
                  <Input
                    label="End"
                    type="date"
                    value={endDate}
                    onChange={(event) => setEndDate(event.target.value)}
                  />
                </div>
                <Button type="submit" className="flex items-center justify-center gap-2">
                  <Search className="h-4 w-4" />
                  Search Spaces
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {spaces.map((space) => (
            <Card key={space.id} className="transition-transform duration-200 hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="flex items-start gap-2 text-lg">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-green-700" />
                  <span>{space.location}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">
                  {space.description || 'Ready-to-grow urban garden plot.'}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-slate-500">Size</p>
                    <p className="font-semibold text-slate-950">{space.size}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Price</p>
                    <p className="font-semibold text-slate-950">
                      {money.format(space.price)}
                    </p>
                  </div>
                </div>
                <p className="mt-5 border-t pt-4 text-sm text-slate-600">
                  {space.vendor?.farmName || 'Certified vendor'}
                </p>
                <Button
                  className="mt-4 flex w-full items-center justify-center gap-2"
                  onClick={() => handleBook(space)}
                  isLoading={bookingId === space.id}
                >
                  <CalendarDays className="h-4 w-4" />
                  Book Space
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {!isLoading && spaces.length === 0 && (
          <div className="rounded-lg border border-dashed bg-white p-10 text-center text-slate-600">
            No available rental spaces match that search.
          </div>
        )}
      </div>
    </div>
  );
}
