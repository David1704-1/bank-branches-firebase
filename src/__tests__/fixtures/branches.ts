import { BankBranch } from '../../types';

export const mockBranch: BankBranch = {
  id: '12345678901234567890',
  name: 'Main Street Branch',
  address: '123 Main St',
  city: 'New York',
  workingHours: {
    monday: '9:00-17:00',
    tuesday: '9:00-17:00',
    wednesday: '9:00-17:00',
    thursday: '9:00-17:00',
    friday: '9:00-17:00',
  },
  coordinates: { lat: 40.7128, lon: -74.006 },
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

export const mockBranches: BankBranch[] = [
  mockBranch,
  {
    id: '12345678901234567891',
    name: 'Downtown Branch',
    address: '456 Broadway',
    city: 'New York',
    workingHours: {
      monday: '9:00-17:00',
      tuesday: '9:00-17:00',
      wednesday: '9:00-17:00',
      thursday: '9:00-17:00',
      friday: '9:00-17:00',
    },
    coordinates: { lat: 40.7589, lon: -73.9851 },
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
];
