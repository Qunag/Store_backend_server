import { PrismaClient } from '@prisma/client';

// Import domain entities
import { User } from './src/domain/entities/user';
import { Product } from './src/domain/entities/product';
import { Category } from './src/domain/entities/category';
import { Order } from './src/domain/entities/order';
import { Cart } from './src/domain/entities/cart';
import { Id } from './src/domain/value-objects/id';
import { Money } from './src/domain/value-objects/money';

const prisma = new PrismaClient();

async function testDomainEntityMapping() {
  console.log('🧪 Testing Domain Entity Mapping with Prisma...\n');

  try {
    // Test User mapping
    console.log('👤 Testing User Entity Mapping:');
    const prismaUsers = await prisma.user.findMany();
    console.log(`Found ${prismaUsers.length} users from database`);

    const firstUser = prismaUsers[0];
    if (firstUser) {
      const userEntity = User.create({
        id: firstUser.id,
        username: firstUser.username,
        email: firstUser.email,
        passwordHash: firstUser.password,
        role: firstUser.role as 'user' | 'admin',
      });
      console.log(
        `✅ User Entity: ${userEntity.username} (${userEntity.role})`,
      );
    }

    // Test Category mapping
    console.log('\n📁 Testing Category Entity Mapping:');
    const prismaCategories = await prisma.category.findMany();
    console.log(`Found ${prismaCategories.length} categories from database`);

    const firstCategory = prismaCategories[0];
    if (firstCategory) {
      const categoryEntity = Category.create({
        id: firstCategory.id,
        name: firstCategory.name,
      });
      console.log(`✅ Category Entity: ${categoryEntity.name}`);
    }

    // Test Product mapping
    console.log('\n📦 Testing Product Entity Mapping:');
    const prismaProducts = await prisma.product.findMany();
    console.log(`Found ${prismaProducts.length} products from database`);

    const firstProduct = prismaProducts[0];
    if (firstProduct) {
      const productEntity = Product.create({
        id: firstProduct.id,
        name: firstProduct.name,
        description: firstProduct.description,
        price: Money.of(firstProduct.price, 'USD'), // Default currency
        stock: firstProduct.stock,
        categoryId: firstProduct.categoryId,
      });
      console.log(
        `✅ Product Entity: ${firstProduct.name} - ${firstProduct.price} USD`,
      );
    }

    // Test Order mapping
    console.log('\n📋 Testing Order Entity Mapping:');
    const prismaOrders = await prisma.order.findMany({
      include: {
        items: true,
      },
    });
    console.log(`Found ${prismaOrders.length} orders from database`);

    const firstOrder = prismaOrders[0];
    if (firstOrder) {
      const orderEntity = Order.create({
        id: firstOrder.id,
        userId: firstOrder.userId,
      });
      console.log(
        `✅ Order Entity: ${orderEntity.id.value} for user ${orderEntity.userId}`,
      );
      console.log(`   Items: ${firstOrder.items.length} items`);
    }

    // Test Cart mapping
    console.log('\n🛒 Testing Cart Entity Mapping:');
    const prismaCarts = await prisma.cart.findMany({
      include: {
        items: true,
      },
    });
    console.log(`Found ${prismaCarts.length} carts from database`);

    const firstCart = prismaCarts[0];
    if (firstCart) {
      const cartEntity = Cart.create({
        id: firstCart.id,
        userId: firstCart.userId,
      });
      console.log(
        `✅ Cart Entity: ${cartEntity.id.value} for user ${cartEntity.userId}`,
      );
      console.log(`   Items: ${firstCart.items.length} items`);
    }

    // Test ID value object
    console.log('\n🔑 Testing ID Value Object:');
    const customId = Id.generate();
    console.log(`✅ Generated ID: ${customId}`);

    const parsedId = Id.create(firstUser?.id);
    console.log(`✅ Parsed ID from DB: ${parsedId.value}`);

    // Test Money value object
    console.log('\n💰 Testing Money Value Object:');
    const price1 = Money.of(29.99, 'USD');
    const price2 = Money.of(10.0, 'USD');
    const total = price1.add(price2);
    console.log(
      `✅ Money calculation: ${price1.amount} + ${price2.amount} = ${total.amount} ${total.currency}`,
    );

    console.log('\n🎉 All domain entity mappings work correctly!');
  } catch (error) {
    console.error('❌ Error testing domain entity mapping:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run test
testDomainEntityMapping()
  .then(() => {
    console.log('\n✨ Domain-Prisma integration test completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Domain-Prisma integration test failed:', error);
    process.exit(1);
  });
