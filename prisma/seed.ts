import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clean existing data
  await prisma.cartItem.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create Categories
  console.log('📁 Creating categories...');
  const electronics = await prisma.category.create({
    data: {
      name: 'Electronics',
    },
  });

  const books = await prisma.category.create({
    data: {
      name: 'Books',
    },
  });

  const clothing = await prisma.category.create({
    data: {
      name: 'Clothing',
    },
  });

  // Create Users
  console.log('👥 Creating users...');
  const adminUser = await prisma.user.create({
    data: {
      username: 'admin',
      email: 'admin@bookstore.com',
      password: '$2b$10$rOPrG7h3rN1bbB4f9S8h4uX6YKZKmL0aWF3wX2xC1D3C2F3G4H5I6', // hashed "admin123"
      role: 'admin',
    },
  });

  const regularUser = await prisma.user.create({
    data: {
      username: 'john_doe',
      email: 'john@example.com',
      password: '$2b$10$rOPrG7h3rN1bbB4f9S8h4uX6YKZKmL0aWF3wX2xC1D3C2F3G4H5I6', // hashed "user123"
      role: 'user',
    },
  });

  // Create Products
  console.log('📚 Creating products...');
  const product1 = await prisma.product.create({
    data: {
      name: 'TypeScript Handbook',
      description: 'Complete guide to TypeScript programming',
      price: 29.99,
      stock: 50,
      categoryId: books.id,
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: 'MacBook Pro',
      description: 'Apple MacBook Pro 14-inch with M3 chip',
      price: 1999.99,
      stock: 10,
      categoryId: electronics.id,
    },
  });

  const product3 = await prisma.product.create({
    data: {
      name: 'Clean Code',
      description: 'A Handbook of Agile Software Craftsmanship',
      price: 39.99,
      stock: 25,
      categoryId: books.id,
    },
  });

  const product4 = await prisma.product.create({
    data: {
      name: 'Wireless Headphones',
      description: 'Premium noise-cancelling wireless headphones',
      price: 299.99,
      stock: 15,
      categoryId: electronics.id,
    },
  });

  // Create Cart for regular user
  console.log('🛒 Creating cart...');
  const userCart = await prisma.cart.create({
    data: {
      userId: regularUser.id,
    },
  });

  // Add items to cart
  await prisma.cartItem.create({
    data: {
      cartId: userCart.id,
      productId: product1.id,
      quantity: 2,
    },
  });

  await prisma.cartItem.create({
    data: {
      cartId: userCart.id,
      productId: product3.id,
      quantity: 1,
    },
  });

  // Create sample order
  console.log('📦 Creating sample order...');
  const sampleOrder = await prisma.order.create({
    data: {
      userId: regularUser.id,
      status: 'pending',
    },
  });

  // Add items to order
  await prisma.orderItem.create({
    data: {
      orderId: sampleOrder.id,
      productId: product2.id,
      quantity: 1,
      unitPrice: 1999.99,
      currency: 'VND',
    },
  });

  await prisma.orderItem.create({
    data: {
      orderId: sampleOrder.id,
      productId: product4.id,
      quantity: 1,
      unitPrice: 299.99,
      currency: 'VND',
    },
  });

  console.log('✅ Database seeding completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`- Categories: 3`);
  console.log(`- Users: 2 (1 admin, 1 regular)`);
  console.log(`- Products: 4`);
  console.log(`- Cart: 1 with 2 items`);
  console.log(`- Orders: 1 with 2 items`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
