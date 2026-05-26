const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const workTypes = [
  {
    id: 'clx1',
    name: 'Кладка перегородок',
    unit: 'м³',
    description: 'Кирпичная или блочная кладка внутренних перегородок'
  },
  {
    id: 'clx2',
    name: 'Монтаж опалубки',
    unit: 'м²',
    description: 'Установка опалубки для бетонных работ'
  },
  {
    id: 'clx3',
    name: 'Бетонирование',
    unit: 'м³',
    description: 'Заливка бетона в опалубку'
  },
  {
    id: 'clx4',
    name: 'Армирование',
    unit: 'т',
    description: 'Установка арматурных каркасов'
  },
  {
    id: 'clx5',
    name: 'Штукатурные работы',
    unit: 'м²',
    description: 'Нанесение штукатурки на стены и потолки'
  },
  {
    id: 'clx6',
    name: 'Малярные работы',
    unit: 'м²',
    description: 'Покраска поверхностей'
  },
  {
    id: 'clx7',
    name: 'Укладка плитки',
    unit: 'м²',
    description: 'Укладка керамической плитки'
  },
  {
    id: 'clx8',
    name: 'Монтаж электропроводки',
    unit: 'м',
    description: 'Прокладка электрических кабелей'
  },
  {
    id: 'clx9',
    name: 'Сантехнические работы',
    unit: 'шт',
    description: 'Установка сантехнического оборудования'
  },
  {
    id: 'clx10',
    name: 'Монтаж окон',
    unit: 'шт',
    description: 'Установка оконных блоков'
  }
];

async function main() {
  console.log('🌱 Seeding work types...');
  
  for (const workType of workTypes) {
    try {
      await prisma.workType.upsert({
        where: { id: workType.id },
        update: workType,
        create: workType,
      });
      console.log(`✅ Created/Updated: ${workType.name}`);
    } catch (error) {
      console.error(`❌ Error creating ${workType.name}:`, error.message);
    }
  }
  
  console.log('🎉 Seeding completed!');
}

main()
  .catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });