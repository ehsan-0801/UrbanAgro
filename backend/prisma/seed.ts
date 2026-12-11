import { OrderStatus, Prisma, PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

type SeedVendor = Prisma.UserGetPayload<{
  include: {
    vendorProfile: true;
  };
}>;

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clear existing data
  await prisma.plantTracking.deleteMany();
  await prisma.sustainabilityCert.deleteMany();
  await prisma.communityPost.deleteMany();
  await prisma.order.deleteMany();
  await prisma.rental.deleteMany();
  await prisma.produce.deleteMany();
  await prisma.rentalSpace.deleteMany();
  await prisma.vendorProfile.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Admin
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@urbanfarm.com',
      password: hashedPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  });
  console.log('✅ Admin created');

  // Create 10 Vendors
  const vendors: SeedVendor[] = [];
  for (let i = 1; i <= 10; i++) {
    const certificationStatus =
      i <= 4 ? 'APPROVED' : i <= 8 ? 'PENDING' : 'REJECTED';
    const vendor = await prisma.user.create({
      data: {
        name: `Vendor ${i}`,
        email: `vendor${i}@urbanfarm.com`,
        password: hashedPassword,
        role: 'VENDOR',
        status: 'ACTIVE',
        vendorProfile: {
          create: {
            farmName: `Urban Farm ${i}`,
            farmLocation: `Location ${i}, City`,
            certificationStatus,
            description: `A sustainable urban farm specializing in organic produce.`,
          },
        },
      },
      include: {
        vendorProfile: true,
      },
    });
    vendors.push(vendor);
  }
  console.log('✅ 10 Vendors created');

  // Create 5 Customers
  const customers = [];
  for (let i = 1; i <= 5; i++) {
    const customer = await prisma.user.create({
      data: {
        name: `Customer ${i}`,
        email: `customer${i}@urbanfarm.com`,
        password: hashedPassword,
        role: 'CUSTOMER',
        status: 'ACTIVE',
      },
    });
    customers.push(customer);
  }
  console.log('✅ 5 Customers created');

  // Create 100 Products
  const categories = ['Vegetables', 'Fruits', 'Herbs', 'Seeds', 'Tools'];
  const productNames = {
    Vegetables: ['Tomatoes', 'Lettuce', 'Carrots', 'Spinach', 'Kale'],
    Fruits: ['Strawberries', 'Blueberries', 'Apples', 'Oranges', 'Grapes'],
    Herbs: ['Basil', 'Mint', 'Rosemary', 'Thyme', 'Cilantro'],
    Seeds: ['Tomato Seeds', 'Lettuce Seeds', 'Herb Mix', 'Flower Seeds', 'Vegetable Mix'],
    Tools: ['Garden Trowel', 'Watering Can', 'Pruning Shears', 'Gloves', 'Rake'],
  };

  const products: Awaited<ReturnType<typeof prisma.produce.create>>[] = [];
  let productCount = 0;
  for (const vendor of vendors) {
    for (let i = 0; i < 10; i++) {
      const category = categories[i % categories.length];
      const names = productNames[category as keyof typeof productNames];
      const name = names[i % names.length];
      const vendorApproved =
        vendor.vendorProfile!.certificationStatus === 'APPROVED';

      const product = await prisma.produce.create({
        data: {
          vendorId: vendor.vendorProfile!.id,
          name: `${name} - ${vendor.name}`,
          description: `Fresh organic ${name.toLowerCase()} from ${vendor.vendorProfile!.farmName}`,
          price: Number((8 + i * 3.5 + productCount * 0.25).toFixed(2)),
          category,
          certificationStatus: vendorApproved && i < 7 ? 'APPROVED' : 'PENDING',
          availableQuantity: 25 + i * 5,
        },
      });
      products.push(product);
      productCount++;
    }
  }
  console.log(`✅ ${productCount} Products created`);

  // Create Rental Spaces
  const rentalSpaces = [];
  for (const vendor of vendors) {
    for (let i = 0; i < 3; i++) {
      const rentalSpace = await prisma.rentalSpace.create({
        data: {
          vendorId: vendor.vendorProfile!.id,
          location: `${vendor.vendorProfile!.farmLocation} - Plot ${i + 1}`,
          size: ['Small (10x10)', 'Medium (20x20)', 'Large (30x30)'][i],
          price: [50, 100, 150][i],
          description: `A beautiful garden plot perfect for growing your own vegetables.`,
          isAvailable: true,
        },
      });
      rentalSpaces.push(rentalSpace);
    }
  }
  console.log('✅ Rental Spaces created');

  // Create Sustainability Certifications
  for (const vendor of vendors) {
    await prisma.sustainabilityCert.create({
      data: {
        vendorId: vendor.vendorProfile!.id,
        certifyingAgency: 'Organic Certification Board',
        certificationDate: new Date(),
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        status: vendor.vendorProfile!.certificationStatus,
      },
    });
  }
  console.log('✅ Sustainability Certifications created');

  // Create Customer Orders and reduce stock to match purchase history
  const approvedProducts = products.filter(
    (product) => product.certificationStatus === 'APPROVED'
  );
  let orderCount = 0;
  for (let i = 0; i < 8; i++) {
    const customer = customers[i % customers.length];
    const product = approvedProducts[i % approvedProducts.length];
    const quantity = (i % 3) + 1;

    await prisma.order.create({
      data: {
        userId: customer.id,
        produceId: product.id,
        vendorId: product.vendorId,
        quantity,
        totalPrice: Number((product.price * quantity).toFixed(2)),
        status: [
          OrderStatus.PENDING,
          OrderStatus.CONFIRMED,
          OrderStatus.SHIPPED,
          OrderStatus.DELIVERED,
        ][i % 4],
      },
    });

    await prisma.produce.update({
      where: { id: product.id },
      data: {
        availableQuantity: {
          decrement: quantity,
        },
      },
    });
    orderCount++;
  }
  console.log(`✅ ${orderCount} Orders created`);

  // Create Booked Rentals and Plant Tracking records
  const approvedRentalSpaces = rentalSpaces.filter((space) =>
    vendors.some(
      (vendor) =>
        vendor.vendorProfile!.id === space.vendorId &&
        vendor.vendorProfile!.certificationStatus === 'APPROVED'
    )
  );
  const rentals = [];
  for (let i = 0; i < 5; i++) {
    const customer = customers[i % customers.length];
    const rentalSpace = approvedRentalSpaces[i];

    const rental = await prisma.rental.create({
      data: {
        userId: customer.id,
        rentalSpaceId: rentalSpace.id,
        startDate: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + (30 + i) * 24 * 60 * 60 * 1000),
        status: i === 4 ? 'PENDING' : 'ACTIVE',
      },
    });

    await prisma.rentalSpace.update({
      where: { id: rentalSpace.id },
      data: { isAvailable: false },
    });

    rentals.push(rental);
  }
  console.log(`✅ ${rentals.length} Rentals created`);

  const plantNames = [
    ['Cherry Tomato', 'Tomato'],
    ['Thai Basil', 'Herb'],
    ['Butter Lettuce', 'Lettuce'],
    ['Rainbow Carrot', 'Root vegetable'],
    ['Spinach Patch', 'Leafy green'],
  ];

  for (let i = 0; i < rentals.length; i++) {
    await prisma.plantTracking.create({
      data: {
        rentalId: rentals[i].id,
        plantName: plantNames[i][0],
        plantType: plantNames[i][1],
        plantedDate: new Date(Date.now() - (12 + i) * 24 * 60 * 60 * 1000),
        healthStatus: i === 3 ? 'NEEDS_ATTENTION' : 'HEALTHY',
        growthStage: ['SEEDLING', 'VEGETATIVE', 'FLOWERING', 'VEGETATIVE', 'SEEDLING'][i],
        notes: `Sample tracking note for ${plantNames[i][0]}.`,
      },
    });
  }
  console.log(`✅ ${rentals.length} Plant Tracking records created`);

  // Create Community Posts
  for (let i = 0; i < 20; i++) {
    const user = i % 2 === 0 ? vendors[i % vendors.length] : customers[i % customers.length];
    await prisma.communityPost.create({
      data: {
        userId: user.id,
        postContent: `This is a community post #${i + 1} about urban farming tips and sustainable practices.`,
      },
    });
  }
  console.log('✅ Community Posts created');

  console.log('🎉 Database seeding completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`- 1 Admin`);
  console.log(`- 10 Vendors`);
  console.log(`- 5 Customers`);
  console.log(`- ${productCount} Products`);
  console.log(`- 30 Rental Spaces`);
  console.log(`- 10 Certifications`);
  console.log(`- ${orderCount} Orders`);
  console.log(`- ${rentals.length} Rentals`);
  console.log(`- ${rentals.length} Plant Tracking records`);
  console.log(`- 20 Community Posts`);
  console.log('\n🔑 Login Credentials:');
  console.log('Admin: admin@urbanfarm.com / password123');
  console.log('Vendor: vendor1@urbanfarm.com / password123');
  console.log('Customer: customer1@urbanfarm.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
