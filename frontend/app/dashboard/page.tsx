'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Award,
  ClipboardList,
  Leaf,
  MapPin,
  Package,
  Plus,
  ShoppingCart,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { platformApi } from '@/lib/api/platform';
import { getApiErrorMessage } from '@/lib/api/error';
import { useAuthStore } from '@/store/authStore';
import {
  Order,
  PlantTracking,
  Produce,
  Rental,
  SustainabilityCert,
  VendorProfile,
} from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/StatusBadge';

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const today = new Date().toISOString().slice(0, 10);

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, loadUser } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [plants, setPlants] = useState<PlantTracking[]>([]);
  const [products, setProducts] = useState<Produce[]>([]);
  const [certifications, setCertifications] = useState<SustainabilityCert[]>([]);
  const [vendors, setVendors] = useState<VendorProfile[]>([]);
  const [busy, setBusy] = useState(false);

  const [vendorProfile, setVendorProfile] = useState({
    farmName: '',
    farmLocation: '',
    description: '',
  });
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    availableQuantity: '',
  });
  const [spaceForm, setSpaceForm] = useState({
    location: '',
    size: '',
    price: '',
    description: '',
  });
  const [certForm, setCertForm] = useState({
    certifyingAgency: '',
    certificationDate: today,
    expiryDate: '',
    documentUrl: '',
  });
  const [plantForm, setPlantForm] = useState({
    rentalId: '',
    plantName: '',
    plantType: '',
    plantedDate: today,
    healthStatus: 'HEALTHY',
    growthStage: 'SEEDLING',
    notes: '',
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (!user) {
      return;
    }

    setVendorProfile({
      farmName: user.vendorProfile?.farmName || '',
      farmLocation: user.vendorProfile?.farmLocation || '',
      description: user.vendorProfile?.description || '',
    });

    const loadDashboard = async () => {
      try {
        if (user.role === 'CUSTOMER') {
          const [orderRes, rentalRes, plantRes] = await Promise.all([
            platformApi.orders({ limit: 5 }),
            platformApi.rentalHistory({ limit: 5 }),
            platformApi.plants({ limit: 5 }),
          ]);
          setOrders(orderRes.data?.data || []);
          setRentals(rentalRes.data?.data || []);
          setPlants(plantRes.data?.data || []);
        }

        if (user.role === 'VENDOR') {
          const [productRes, orderRes, certRes, plantRes] = await Promise.all([
            platformApi.myProducts({ limit: 8 }),
            platformApi.orders({ limit: 5 }),
            platformApi.managedCertifications({ limit: 5 }),
            platformApi.plants({ limit: 5 }),
          ]);
          setProducts(productRes.data?.data || []);
          setOrders(orderRes.data?.data || []);
          setCertifications(certRes.data?.data || []);
          setPlants(plantRes.data?.data || []);
        }

        if (user.role === 'ADMIN') {
          const [orderRes, certRes, vendorRes] = await Promise.all([
            platformApi.orders({ limit: 5 }),
            platformApi.managedCertifications({ limit: 10 }),
            platformApi.vendors({ limit: 10 }),
          ]);
          setOrders(orderRes.data?.data || []);
          setCertifications(certRes.data?.data || []);
          setVendors(vendorRes.data?.data || []);
        }
      } catch {
        toast.error('Could not load dashboard data');
      }
    };

    loadDashboard();
  }, [user]);

  const submitVendorProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setBusy(true);
      if (user?.vendorProfile) {
        await platformApi.updateVendorProfile(vendorProfile);
      } else {
        await platformApi.createVendorProfile(vendorProfile);
      }
      toast.success('Vendor profile saved');
      await loadUser();
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not save vendor profile'));
    } finally {
      setBusy(false);
    }
  };

  const submitProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setBusy(true);
      await platformApi.createProduct({
        name: productForm.name,
        description: productForm.description,
        price: Number(productForm.price),
        category: productForm.category,
        availableQuantity: Number(productForm.availableQuantity),
      });
      setProductForm({
        name: '',
        description: '',
        price: '',
        category: '',
        availableQuantity: '',
      });
      const productRes = await platformApi.myProducts({ limit: 8 });
      setProducts(productRes.data?.data || []);
      toast.success('Product submitted for approval');
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not create product'));
    } finally {
      setBusy(false);
    }
  };

  const submitRentalSpace = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setBusy(true);
      await platformApi.createRentalSpace({
        location: spaceForm.location,
        size: spaceForm.size,
        price: Number(spaceForm.price),
        description: spaceForm.description,
      });
      setSpaceForm({ location: '', size: '', price: '', description: '' });
      toast.success('Rental space created');
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not create rental space'));
    } finally {
      setBusy(false);
    }
  };

  const submitCertification = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setBusy(true);
      await platformApi.submitCertification({
        certifyingAgency: certForm.certifyingAgency,
        certificationDate: certForm.certificationDate,
        expiryDate: certForm.expiryDate || undefined,
        documentUrl: certForm.documentUrl || undefined,
      });
      const certRes = await platformApi.managedCertifications({ limit: 5 });
      setCertifications(certRes.data?.data || []);
      toast.success('Certification submitted');
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not submit certification'));
    } finally {
      setBusy(false);
    }
  };

  const submitPlant = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setBusy(true);
      await platformApi.createPlant({
        ...plantForm,
        notes: plantForm.notes || undefined,
      });
      const plantRes = await platformApi.plants({ limit: 5 });
      setPlants(plantRes.data?.data || []);
      toast.success('Plant tracking record created');
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not create plant record'));
    } finally {
      setBusy(false);
    }
  };

  const approveCertification = async (
    certification: SustainabilityCert,
    status: SustainabilityCert['status']
  ) => {
    try {
      await platformApi.updateCertificationStatus(certification.id, status);
      setCertifications((current) =>
        current.map((item) =>
          item.id === certification.id ? { ...item, status } : item
        )
      );
      toast.success(`Certification ${status.toLowerCase()}`);
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not update certification'));
    }
  };

  const manageVendor = async (
    vendor: VendorProfile,
    certificationStatus: VendorProfile['certificationStatus']
  ) => {
    try {
      await platformApi.manageVendor(vendor.id, { certificationStatus });
      setVendors((current) =>
        current.map((item) =>
          item.id === vendor.id ? { ...item, certificationStatus } : item
        )
      );
      toast.success(`Vendor ${certificationStatus.toLowerCase()}`);
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not update vendor'));
    }
  };

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7faf4]">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-green-600" />
      </div>
    );
  }

  const stats = [
    { label: 'Orders', value: orders.length, icon: ShoppingCart },
    { label: 'Rentals', value: rentals.length, icon: MapPin },
    { label: 'Plants', value: plants.length, icon: Leaf },
    {
      label: user.role === 'ADMIN' ? 'Vendors' : 'Products',
      value: user.role === 'ADMIN' ? vendors.length : products.length,
      icon: user.role === 'ADMIN' ? Users : Package,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7faf4] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-black">
              Welcome back, {user.name}
            </h1>
            <p className="mt-2 text-black">
              {user.role} workspace for Urban Farm operations.
            </p>
          </div>
          <StatusBadge value={user.role} />
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-black">{stat.label}</p>
                  <p className="mt-1 text-3xl font-black text-black">
                    {stat.value}
                  </p>
                </div>
                <stat.icon className="h-7 w-7 text-green-700" />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="grid gap-6">
            {user.role === 'VENDOR' && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Vendor Profile</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={submitVendorProfile} className="grid gap-3 md:grid-cols-2">
                      <Input
                        label="Farm name"
                        value={vendorProfile.farmName}
                        onChange={(event) =>
                          setVendorProfile((current) => ({
                            ...current,
                            farmName: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Farm location"
                        value={vendorProfile.farmLocation}
                        onChange={(event) =>
                          setVendorProfile((current) => ({
                            ...current,
                            farmLocation: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Description"
                        value={vendorProfile.description}
                        onChange={(event) =>
                          setVendorProfile((current) => ({
                            ...current,
                            description: event.target.value,
                          }))
                        }
                        className="md:col-span-2"
                      />
                      <Button type="submit" isLoading={busy} className="md:col-span-2">
                        Save Profile
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Plus className="h-5 w-5 text-green-700" />
                      Add Product
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={submitProduct} className="grid gap-3 md:grid-cols-2">
                      <Input
                        label="Name"
                        value={productForm.name}
                        onChange={(event) =>
                          setProductForm((current) => ({
                            ...current,
                            name: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Category"
                        value={productForm.category}
                        onChange={(event) =>
                          setProductForm((current) => ({
                            ...current,
                            category: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={productForm.price}
                        onChange={(event) =>
                          setProductForm((current) => ({
                            ...current,
                            price: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Quantity"
                        type="number"
                        min="0"
                        value={productForm.availableQuantity}
                        onChange={(event) =>
                          setProductForm((current) => ({
                            ...current,
                            availableQuantity: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Description"
                        value={productForm.description}
                        onChange={(event) =>
                          setProductForm((current) => ({
                            ...current,
                            description: event.target.value,
                          }))
                        }
                        className="md:col-span-2"
                        required
                      />
                      <Button type="submit" isLoading={busy} className="md:col-span-2">
                        Submit Product
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Create Rental Space</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={submitRentalSpace} className="grid gap-3 md:grid-cols-2">
                      <Input
                        label="Location"
                        value={spaceForm.location}
                        onChange={(event) =>
                          setSpaceForm((current) => ({
                            ...current,
                            location: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Size"
                        value={spaceForm.size}
                        onChange={(event) =>
                          setSpaceForm((current) => ({
                            ...current,
                            size: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={spaceForm.price}
                        onChange={(event) =>
                          setSpaceForm((current) => ({
                            ...current,
                            price: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Description"
                        value={spaceForm.description}
                        onChange={(event) =>
                          setSpaceForm((current) => ({
                            ...current,
                            description: event.target.value,
                          }))
                        }
                      />
                      <Button type="submit" isLoading={busy} className="md:col-span-2">
                        Create Space
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Submit Certification</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={submitCertification} className="grid gap-3 md:grid-cols-2">
                      <Input
                        label="Agency"
                        value={certForm.certifyingAgency}
                        onChange={(event) =>
                          setCertForm((current) => ({
                            ...current,
                            certifyingAgency: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Certification date"
                        type="date"
                        value={certForm.certificationDate}
                        onChange={(event) =>
                          setCertForm((current) => ({
                            ...current,
                            certificationDate: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Expiry date"
                        type="date"
                        value={certForm.expiryDate}
                        onChange={(event) =>
                          setCertForm((current) => ({
                            ...current,
                            expiryDate: event.target.value,
                          }))
                        }
                      />
                      <Input
                        label="Document URL"
                        type="url"
                        value={certForm.documentUrl}
                        onChange={(event) =>
                          setCertForm((current) => ({
                            ...current,
                            documentUrl: event.target.value,
                          }))
                        }
                      />
                      <Button type="submit" isLoading={busy} className="md:col-span-2">
                        Submit Certification
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Create Plant Tracking</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={submitPlant} className="grid gap-3 md:grid-cols-2">
                      <Input
                        label="Rental ID"
                        value={plantForm.rentalId}
                        onChange={(event) =>
                          setPlantForm((current) => ({
                            ...current,
                            rentalId: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Plant name"
                        value={plantForm.plantName}
                        onChange={(event) =>
                          setPlantForm((current) => ({
                            ...current,
                            plantName: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Plant type"
                        value={plantForm.plantType}
                        onChange={(event) =>
                          setPlantForm((current) => ({
                            ...current,
                            plantType: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Planted date"
                        type="date"
                        value={plantForm.plantedDate}
                        onChange={(event) =>
                          setPlantForm((current) => ({
                            ...current,
                            plantedDate: event.target.value,
                          }))
                        }
                        required
                      />
                      <Input
                        label="Notes"
                        value={plantForm.notes}
                        onChange={(event) =>
                          setPlantForm((current) => ({
                            ...current,
                            notes: event.target.value,
                          }))
                        }
                        className="md:col-span-2"
                      />
                      <Button type="submit" isLoading={busy} className="md:col-span-2">
                        Add Plant Record
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </>
            )}

            {user.role === 'ADMIN' && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-green-700" />
                      Certification Review
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    {certifications.map((certification) => (
                      <div
                        key={certification.id}
                        className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="font-black text-black">
                            {certification.certifyingAgency}
                          </p>
                          <p className="text-sm font-semibold text-black">
                            {certification.vendor?.farmName || certification.vendorId}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <StatusBadge value={certification.status} />
                          <Button
                            size="sm"
                            onClick={() => approveCertification(certification, 'APPROVED')}
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => approveCertification(certification, 'REJECTED')}
                          >
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Vendor Management</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    {vendors.map((vendor) => (
                      <div
                        key={vendor.id}
                        className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="font-black text-black">
                            {vendor.farmName}
                          </p>
                          <p className="text-sm font-semibold text-black">{vendor.farmLocation}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <StatusBadge value={vendor.certificationStatus} />
                          <Button
                            size="sm"
                            onClick={() => manageVendor(vendor, 'APPROVED')}
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => manageVendor(vendor, 'REJECTED')}
                          >
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            )}

            {user.role === 'CUSTOMER' && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent Rentals</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3">
                  {rentals.map((rental) => (
                    <div key={rental.id} className="rounded-lg border p-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-black text-black">
                          {rental.rentalSpace?.location || rental.rentalSpaceId}
                        </p>
                        <StatusBadge value={rental.status} />
                      </div>
                      <p className="mt-1 text-sm font-semibold text-black">
                        {new Date(rental.startDate).toLocaleDateString()} to{' '}
                        {new Date(rental.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                  {rentals.length === 0 && (
                    <p className="text-sm font-semibold text-black">
                      No rentals yet. Browse available garden spaces.
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-green-700" />
                  Recent Orders
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-black text-black">
                        {order.produce?.name || order.produceId}
                      </p>
                      <p className="text-sm font-semibold text-black">
                        Qty {order.quantity} · {money.format(order.totalPrice)}
                      </p>
                    </div>
                    <StatusBadge value={order.status} />
                  </div>
                ))}
                {orders.length === 0 && (
                  <p className="text-sm font-semibold text-black">No orders found.</p>
                )}
              </CardContent>
            </Card>
          </div>

          <aside className="grid content-start gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                <Link
                  href="/marketplace"
                  className="rounded-lg border border-black/10 bg-white p-3 text-sm font-black text-black shadow-sm transition-colors hover:border-[#1f7a4d] hover:bg-[#eef6ea]"
                >
                  Browse marketplace
                </Link>
                <Link
                  href="/rental-spaces"
                  className="rounded-lg border border-black/10 bg-white p-3 text-sm font-black text-black shadow-sm transition-colors hover:border-[#1f7a4d] hover:bg-[#eef6ea]"
                >
                  Find rental spaces
                </Link>
                <Link
                  href="/community"
                  className="rounded-lg border border-black/10 bg-white p-3 text-sm font-black text-black shadow-sm transition-colors hover:border-[#1f7a4d] hover:bg-[#eef6ea]"
                >
                  Open community
                </Link>
              </CardContent>
            </Card>

            {user.role === 'VENDOR' && (
              <Card>
                <CardHeader>
                  <CardTitle>My Products</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3">
                  {products.map((product) => (
                    <div key={product.id} className="rounded-lg border p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-black text-black">
                            {product.name}
                          </p>
                          <p className="text-sm font-semibold text-black">
                            {money.format(product.price)} · {product.availableQuantity} left
                          </p>
                        </div>
                        <StatusBadge value={product.certificationStatus} />
                      </div>
                    </div>
                  ))}
                  {products.length === 0 && (
                    <p className="text-sm font-semibold text-black">
                      Add a product to start selling after approval.
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Plant Tracking</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                {plants.map((plant) => (
                  <div key={plant.id} className="rounded-lg border p-3">
                    <p className="font-black text-black">{plant.plantName}</p>
                    <p className="text-sm font-semibold text-black">{plant.plantType}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <StatusBadge value={plant.healthStatus} />
                      <StatusBadge value={plant.growthStage} />
                    </div>
                  </div>
                ))}
                {plants.length === 0 && (
                  <p className="text-sm font-semibold text-black">
                    Plant records appear here when linked to rentals.
                  </p>
                )}
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
