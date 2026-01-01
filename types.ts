
export enum ClientStatus {
  LEAD = 'Lead',
  ACTIVE = 'Active',
  FORMER = 'Former',
  ARCHIVED = 'Archived'
}

export enum InteractionType {
  EMAIL = 'Email',
  CALL = 'Call',
  MEETING = 'Meeting',
  WHATSAPP = 'WhatsApp',
  NOTE = 'Note'
}

export interface Interaction {
  id: string;
  type: InteractionType;
  date: string; // ISO String
  notes: string;
  clientId: string;
}

export interface Client {
  id: string;
  name: string;
  company?: string;
  email?: string;
  phone?: string;
  status: ClientStatus;
  tags: string[];
  revenuePotential: number; // For "Lost Income" calculation
  lastContactDate?: string; // ISO String
  nextFollowUpDate?: string; // ISO String
  notes?: string;
  createdAt: string;
}

export interface AppState {
  clients: Client[];
  interactions: Interaction[];
  userSettings: {
    name: string;
    isPro: boolean;
    isOnboarded: boolean;
    dailyRevenueGoal?: number;
    streak: number;
    lastVisit: string; // ISO Date string (YYYY-MM-DD)
  };
}

export type ViewState = 
  | { type: 'LANDING' }
  | { type: 'DASHBOARD' }
  | { type: 'CLIENT_LIST' }
  | { type: 'CLIENT_DETAIL'; clientId: string }
  | { type: 'SETTINGS' }
  | { type: 'ONBOARDING' };
