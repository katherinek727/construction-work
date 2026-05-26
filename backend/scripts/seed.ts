import { PrismaClient } from '@prisma/client';
import { fakerRU as faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Check if work types already exist
  const existingWorkTypes = await prisma.workType.count();
  
  if (existingWorkTypes === 0) {
    console.log('Creating work types...');
    
    // Work types are already defined in the Prisma schema seed data
    // They will be created automatically when the database is initialized
    console.log('Work types will be created from Prisma schema seed data');
  } else {
    console.log(`Found ${existingWorkTypes} existing work types`);
  }

  // Check if work entries already exist
  const existingWorkEntries = await prisma.workEntry.count();
  
  if (existingWorkEntries === 0) {
    console.log('Creating sample work entries...');
    
    // Get all work types
    const workTypes = await prisma.workType.findMany();
    
    if (workTypes.length === 0) {
      console.error('No work types found. Please run database migrations first.');
      return;
    }
    
    // Create sample work entries for the past 30 days
    const sampleEntries = [];
    const workerNames = [
      'Иван Петров',
      'Сергей Иванов',
      'Алексей Смирнов',
      'Дмитрий Кузнецов',
      'Михаил Попов',
      'Андрей Васильев',
      'Александр Соколов',
      'Евгений Михайлов',
      'Владимир Новиков',
      'Павел Федоров'
    ];
    
    for (let i = 0; i < 50; i++) {
      const workType = faker.helpers.arrayElement(workTypes);
      const workDate = faker.date.recent({ days: 30 });
      const volume = faker.number.float({ min: 1, max: 100, fractionDigits: 2 });
      const workerName = faker.helpers.arrayElement(workerNames);
      
      sampleEntries.push({
        workDate,
        workTypeId: workType.id,
        volume,
        unit: workType.unit,
        workerName,
        description: faker.helpers.arrayElement([
          'Работы выполнены согласно плану',
          'Качество работ соответствует стандартам',
          'Использованы материалы согласно спецификации',
          'Работы выполнены в срок',
          'Дополнительные работы не требуются',
          'Проведен контроль качества',
          'Соблюдены все требования безопасности',
          'Использовано современное оборудование',
          'Работы выполнены квалифицированными специалистами',
          'Соблюден график работ'
        ]),
      });
    }
    
    // Create work entries in batches
    const batchSize = 10;
    for (let i = 0; i < sampleEntries.length; i += batchSize) {
      const batch = sampleEntries.slice(i, i + batchSize);
      await prisma.workEntry.createMany({
        data: batch,
      });
      console.log(`Created batch ${Math.floor(i / batchSize) + 1} of ${Math.ceil(sampleEntries.length / batchSize)}`);
    }
    
    console.log(`✅ Created ${sampleEntries.length} sample work entries`);
  } else {
    console.log(`Found ${existingWorkEntries} existing work entries`);
  }
  
  // Display summary
  const finalWorkTypes = await prisma.workType.count();
  const finalWorkEntries = await prisma.workEntry.count();
  
  console.log('\n📊 Database Summary:');
  console.log(`   Work Types: ${finalWorkTypes}`);
  console.log(`   Work Entries: ${finalWorkEntries}`);
  console.log('\n🎉 Seeding completed successfully!');
}

main()
  .catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });