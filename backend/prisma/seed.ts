import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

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
  const vendors = [];
  for (let i = 1; i <= 10; i++) {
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
            certificationStatus: i % 3 === 0 ? 'APPROVED' : 'PENDING',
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

  let productCount = 0;
  for (const vendor of vendors) {
    for (let i = 0; i < 10; i++) {
      const category = categories[i % categories.length];
      const names = productNames[category as keyof typeof productNames];
      const name = names[i % names.length];

      await prisma.produce.create({
        data: {
          vendorId: vendor.vendorProfile!.id,
          name: `${name} - ${vendor.name}`,
          description: `Fresh organic ${name.toLowerCase()} from ${vendor.vendorProfile!.farmName}`,
          price: Math.random() * 50 + 5,
          category,
          certificationStatus: i % 2 === 0 ? 'APPROVED' : 'PENDING',
          availableQuantity: Math.floor(Math.random() * 100) + 10,
        },
      });
      productCount++;
    }
  }
  console.log(`✅ ${productCount} Products created`);

  // Create Rental Spaces
  for (const vendor of vendors) {
    for (let i = 0; i < 3; i++) {
      await prisma.rentalSpace.create({
        data: {
          vendorId: vendor.vendorProfile!.id,
          location: `${vendor.vendorProfile!.farmLocation} - Plot ${i + 1}`,
          size: ['Small (10x10)', 'Medium (20x20)', 'Large (30x30)'][i],
          price: [50, 100, 150][i],
          description: `A beautiful garden plot perfect for growing your own vegetables.`,
          isAvailable: true,
        },
      });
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
