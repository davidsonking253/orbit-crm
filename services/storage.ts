import { AppState } from '../types';

const STORAGE_KEY = 'simple_crm_lite_v1';

const INITIAL_STATE: AppState = {
  clients: [],
  interactions: [],
  userSettings: {
    name: '',
    isPro: false,
    isOnboarded: false,
    dailyRevenueGoal: 500,
    streak: 0,
    lastVisit: new Date().toISOString().split('T')[0]
  }
};

export const loadState = (): AppState => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return INITIAL_STATE;
    return JSON.parse(serialized);
  } catch (e) {
    console.error("Failed to load state", e);
    return INITIAL_STATE;
  }
};

export const saveState = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save state", e);
  }
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};