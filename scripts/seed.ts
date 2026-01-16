import { faker } from '@faker-js/faker';
import { initializeFirebase, getFirestore } from '../src/config/firebase';
import { BankBranch } from '../src/types';

const generateBankBranches = (count: number): Omit<BankBranch, 'id'>[] => {
  return Array.from({ length: count }).map(() => ({
    name: `${faker.company.name()} Bank Branch`,
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    workingHours: {
      monday: '9:00 AM - 5:00 PM',
      tuesday: '9:00 AM - 5:00 PM',
      wednesday: '9:00 AM - 5:00 PM',
      thursday: '9:00 AM - 5:00 PM',
      friday: '9:00 AM - 5:00 PM',
      saturday: '10:00 AM - 2:00 PM',
      sunday: 'Closed',
    },
    coordinates: {
      lat: faker.location.latitude(),
      lon: faker.location.longitude(),
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  }));
};

const seedDatabase = async () => {
  try {
    console.log('Starting database seed...');

    initializeFirebase();
    const db = getFirestore();

    const branches = generateBankBranches(100);
    console.log(`Generated ${branches.length} bank branches`);

    const batch = db.batch();
    const collectionRef = db.collection('bankBranches');

    branches.forEach((branch) => {
      const docRef = collectionRef.doc();
      batch.set(docRef, branch);
    });

    await batch.commit();
    console.log('Successfully seeded 100 bank branches!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
