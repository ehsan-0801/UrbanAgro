import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import {
  Award,
  BarChart3,
  CheckCircle2,
  Leaf,
  MapPin,
  MessageSquare,
  Package,
  ShoppingCart,
  Sprout,
  TrendingUp,
  Users,
} from 'lucide-react';

const features = [
  {
    title: 'Rent Garden Spaces',
    description:
      'Find available plots from certified urban farms and reserve them in a few clicks.',
    icon: MapPin,
  },
  {
    title: 'Organic Marketplace',
    description:
      'Buy fresh produce directly from approved local growers with live inventory.',
    icon: ShoppingCart,
  },
  {
    title: 'Community Forum',
    description:
      'Share notes, questions, and seasonal advice with people growing nearby.',
    icon: MessageSquare,
  },
  {
    title: 'Plant Tracking',
    description:
      'Track plant health, growth stage, notes, and rental-linked growing records.',
    icon: Leaf,
  },
  {
    title: 'Certified Vendors',
    description:
      'Admin-reviewed certification keeps public listings clean and trustworthy.',
    icon: Award,
  },
  {
    title: 'Vendor Tools',
    description:
      'Manage products, spaces, orders, and certification requests from one dashboard.',
    icon: TrendingUp,
  },
];

const stats = [
  ['100+', 'Seeded products'],
  ['30', 'Garden spaces'],
  ['20', 'Community posts'],
];

export default function Home() {
  return (
    <div className="bg-[#f7faf4]">
      <section className="border-b border-black/10 bg-[#f7faf4]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2 text-sm font-bold text-black shadow-sm">
              <Sprout className="h-4 w-4 text-[#1f7a4d]" />
              Urban farming operations, all in one place
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight text-black sm:text-6xl">
              Grow, sell, rent, and track urban farms with confidence.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-black">
              Urban Farm connects customers, growers, and admins through a clean
              marketplace, rental workflow, certification system, and community hub.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/marketplace">
                <Button size="lg" className="w-full sm:w-auto">
                  <ShoppingCart className="h-5 w-5" />
                  Explore Marketplace
                </Button>
              </Link>
              <Link href="/rental-spaces">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <MapPin className="h-5 w-5" />
                  Find Garden Space
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {stats.map(([value, label]) => (
                <div key={label} className="rounded-lg border border-black/10 bg-white p-4 shadow-sm">
                  <p className="text-2xl font-black text-black">{value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-black">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-lg border border-black/10 bg-white p-4 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
              <div className="rounded-lg border border-black/10 bg-[#fbfdf8] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-black text-black">Today&apos;s Farm Desk</p>
                    <p className="text-xs font-semibold text-black">Live marketplace summary</p>
                  </div>
                  <span className="rounded-full bg-[#dff3e4] px-3 py-1 text-xs font-black text-black">
                    Active
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/10">
                    <Package className="mb-4 h-6 w-6 text-[#1f7a4d]" />
                    <p className="text-3xl font-black text-black">28</p>
                    <p className="text-sm font-semibold text-black">Approved listings</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/10">
                    <Users className="mb-4 h-6 w-6 text-[#1f7a4d]" />
                    <p className="text-3xl font-black text-black">15</p>
                    <p className="text-sm font-semibold text-black">Seed users</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/10">
                    <BarChart3 className="mb-4 h-6 w-6 text-[#1f7a4d]" />
                    <p className="text-3xl font-black text-black">8</p>
                    <p className="text-sm font-semibold text-black">Recent orders</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/10">
                    <CheckCircle2 className="mb-4 h-6 w-6 text-[#1f7a4d]" />
                    <p className="text-3xl font-black text-black">10</p>
                    <p className="text-sm font-semibold text-black">Certifications</p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg bg-black p-4">
                  <p className="text-sm font-bold text-white">Next best action</p>
                  <p className="mt-1 text-sm leading-6 text-white">
                    Review pending certifications, approve inventory, then open the
                    marketplace for customer orders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-wide text-[#1f7a4d]">
              Platform
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-black">
              Everything needed to run an urban farming network
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-lg border border-black/10 bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.07)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#dff3e4] text-[#1f7a4d]">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black text-black">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-black">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 bg-white py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="text-3xl font-black text-black">
              Ready to explore the seeded demo?
            </h2>
            <p className="mt-2 text-black">
              Sign in as a customer, vendor, or admin and walk through the full workflow.
            </p>
          </div>
          <Link href="/login">
            <Button size="lg" variant="secondary">
              Sign In
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
