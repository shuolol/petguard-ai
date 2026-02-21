export interface Pet {
  id: string;
  name: string;
  type: string; // 'Dog' | 'Cat' etc
  breed: string;
  age: number; // in years
  weight: number; // in kg
  imageUrl: string;
  conditions: string[];
  allergies: string[];
  vaccinations: {
    name: string;
    date: string;
    expiry: string;
  }[];
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isTyping?: boolean;
  attachments?: {
    type: 'image' | 'video';
    url: string;
  }[];
}

export enum RiskLevel {
  STABLE = 'Stable',
  WARNING = 'Warning',
  CRITICAL = 'Critical'
}

export interface AssessmentReport {
  riskLevel: RiskLevel;
  summary: string;
  potentialCauses: {
    name: string;
    probability: number; // 0-100
    description: string;
  }[];
  actionPlan: {
    id: string;
    text: string;
    type: 'monitor' | 'check' | 'visit' | 'medication';
  }[];
  recommendedProducts?: {
    name: string;
    price: string;
    imageUrl: string;
  }[];
}
