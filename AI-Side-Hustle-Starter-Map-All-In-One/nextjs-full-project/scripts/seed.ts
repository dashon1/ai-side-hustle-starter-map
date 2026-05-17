import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Upsert products (idempotent)
  const products = [
    {
      slug: 'starter',
      name: 'AI Side Hustle Starter Map - Starter',
      description: 'Get started with the core guide',
      price: 3700, // $37
      tier: 'starter',
      featured: false,
      features: [
        'Complete 22-page PDF guide',
        'All 10 core sections',
        'Service Idea Scorecard',
        'Client Outreach Scripts',
        '7-Day Launch Map',
      ],
    },
    {
      slug: 'professional',
      name: 'AI Side Hustle Starter Map - Professional',
      description: 'Complete package with templates',
      price: 6700, // $67
      tier: 'professional',
      featured: true,
      features: [
        'Complete 22-page PDF guide',
        'All 10 core sections',
        'Service Idea Scorecard',
        'Client Outreach Scripts',
        '7-Day Launch Map',
        'Premium Templates',
        '30 Ready-to-Use Scripts',
        'Sample Service Packages',
      ],
    },
    {
      slug: 'agency',
      name: 'AI Side Hustle Starter Map - Agency',
      description: 'Everything + video training + support',
      price: 14700, // $147
      tier: 'agency',
      featured: false,
      features: [
        'Everything in Professional',
        'Video Training Course',
        'Private Community Access',
        'Unlimited Downloads',
        'Bonus: Multi-Service Templates',
        'Bonus: Pricing Calculator',
        'Lifetime Updates',
        'Priority Email Support',
      ],
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
    console.log(`Upserted product: ${product.slug}`);
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });