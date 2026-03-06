export type User = {
  id: string;
  displayName: string;
  email: string;
  role: 'admin' | 'analyst';
  avatarUrl: string;
};

export type Transaction = {
  id: string;
  cardId: string;
  userId: string | null;
  amount: number;
  currency: string;
  time: Date;
  location: string;
  merchantCategory: string;
  fraudProbability?: number;
  isFraud?: boolean;
  status: 'low' | 'medium' | 'high';
};

export type FraudPrediction = {
  id: string;
  transactionId: string;
  fraudProbability: number;
  isFraud: boolean;
  modelVersion: string;
  explanations: { [featureName: string]: number };
  createdAt: Date;
};

export type AlertNote = {
  content: string;
  authorId: string;
  timestamp: Date;
};

export type Alert = {
  id: string;
  transactionId: string;
  fraudProbability: number;
  status: 'open' | 'reviewed' | 'dismissed';
  assignedTo: string | null; // user id
  notes: AlertNote[];
  createdAt: Date;
  updatedAt: Date;
};
