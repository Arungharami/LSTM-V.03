import type { User, Transaction, Alert, AlertNote } from '@/lib/types';

export const mockUser: User = {
  id: 'user-1',
  displayName: 'Alex Wolfe',
  email: 'alex.wolfe@example.com',
  role: 'admin',
  avatarUrl: 'https://picsum.photos/seed/1/40/40',
};

export const mockUsers: User[] = [
  mockUser,
  {
    id: 'user-2',
    displayName: 'Samira Khan',
    email: 'samira.khan@example.com',
    role: 'analyst',
    avatarUrl: 'https://picsum.photos/seed/2/40/40',
  },
  {
    id: 'user-3',
    displayName: 'David Chen',
    email: 'david.chen@example.com',
    role: 'analyst',
    avatarUrl: 'https://picsum.photos/seed/3/40/40',
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: 'txn_1',
    cardId: '**** **** **** 1234',
    userId: 'user-1',
    amount: 150.75,
    currency: 'USD',
    time: new Date('2024-05-22T14:30:00Z'),
    location: 'New York, NY',
    merchantCategory: 'Electronics',
    fraudProbability: 0.92,
    isFraud: true,
    status: 'high',
  },
  {
    id: 'txn_2',
    cardId: '**** **** **** 5678',
    userId: 'user-2',
    amount: 25.5,
    currency: 'USD',
    time: new Date('2024-05-22T14:28:10Z'),
    location: 'Online',
    merchantCategory: 'Groceries',
    fraudProbability: 0.1,
    isFraud: false,
    status: 'low',
  },
  {
    id: 'txn_3',
    cardId: '**** **** **** 9012',
    userId: 'user-3',
    amount: 450.0,
    currency: 'EUR',
    time: new Date('2024-05-22T14:25:45Z'),
    location: 'Paris, FR',
    merchantCategory: 'Travel',
    fraudProbability: 0.65,
    isFraud: false,
    status: 'medium',
  },
  {
    id: 'txn_4',
    cardId: '**** **** **** 3456',
    userId: 'user-1',
    amount: 12.99,
    currency: 'USD',
    time: new Date('2024-05-22T14:22:30Z'),
    location: 'San Francisco, CA',
    merchantCategory: 'Cafes',
    fraudProbability: 0.05,
    isFraud: false,
    status: 'low',
  },
  {
    id: 'txn_5',
    cardId: '**** **** **** 7890',
    userId: null,
    amount: 2500,
    currency: 'GBP',
    time: new Date('2024-05-22T14:20:15Z'),
    location: 'London, UK',
    merchantCategory: 'Luxury Goods',
    fraudProbability: 0.98,
    isFraud: true,
    status: 'high',
  },
];

export const mockAlerts: Alert[] = [
  {
    id: 'alert_1',
    transactionId: 'txn_1',
    fraudProbability: 0.92,
    status: 'open',
    assignedTo: 'user-2',
    notes: [
      {
        content: 'Unusual location and high amount for this user.',
        authorId: 'user-2',
        timestamp: new Date('2024-05-22T14:30:05Z'),
      },
    ],
    createdAt: new Date('2024-05-22T14:30:05Z'),
    updatedAt: new Date('2024-05-22T14:30:05Z'),
  },
  {
    id: 'alert_2',
    transactionId: 'txn_5',
    fraudProbability: 0.98,
    status: 'open',
    assignedTo: null,
    notes: [],
    createdAt: new Date('2024-05-22T14:20:20Z'),
    updatedAt: new Date('2024-05-22T14:20:20Z'),
  },
  {
    id: 'alert_3',
    transactionId: 'txn_6_generated_high_risk',
    fraudProbability: 0.88,
    status: 'reviewed',
    assignedTo: 'user-3',
    notes: [
      {
        content: 'User confirmed the transaction was legitimate. False positive.',
        authorId: 'user-3',
        timestamp: new Date('2024-05-21T11:30:00Z'),
      },
    ],
    createdAt: new Date('2024-05-21T10:00:00Z'),
    updatedAt: new Date('2024-05-21T11:30:00Z'),
  },
];

export const mockPrediction = {
  id: 'pred_1',
  transactionId: 'txn_1',
  fraudProbability: 0.92,
  isFraud: true,
  modelVersion: 'lstm-v1.2.3',
  explanations: {
    'High Amount': 0.4,
    'Unusual Location': 0.3,
    'Time of Day (Night)': 0.15,
    'Merchant Category (Electronics)': 0.05,
    'Recent Transaction Frequency': 0.02,
    'User History': -0.1,
  },
  createdAt: new Date(),
};
