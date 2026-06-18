import { create } from 'zustand';
import { detectLifeEvents } from '../utils/lifeEventDetector';

const useUserStore = create((set, get) => ({
  // Profile data
  name: '',
  age: 30,
  city: '',
  employmentType: 'Salaried',
  income: 0,
  expenses: 0,
  existingEMI: 0,
  savings: 0,
  sipAmount: 0,
  riskAppetite: 'Medium',
  goals: [],
  lifeEvents: [],
  isProfileComplete: false,

  // Actions
  setBasicInfo: (info) => set((state) => ({ ...state, ...info })),

  setFinancialSnapshot: (snapshot) => set((state) => ({ ...state, ...snapshot })),

  setGoals: (goals) => {
    set((state) => {
      const updatedState = { ...state, goals };
      const events = detectLifeEvents(updatedState);
      return { ...updatedState, lifeEvents: events };
    });
  },

  completeProfile: () => {
    const state = get();
    const events = detectLifeEvents(state);
    set({ isProfileComplete: true, lifeEvents: events });
  },

  getProfile: () => {
    const state = get();
    return {
      name: state.name,
      age: state.age,
      city: state.city,
      employmentType: state.employmentType,
      income: state.income,
      expenses: state.expenses,
      existingEMI: state.existingEMI,
      savings: state.savings,
      sipAmount: state.sipAmount,
      riskAppetite: state.riskAppetite,
      goals: state.goals,
    };
  },

  resetProfile: () => set({
    name: '',
    age: 30,
    city: '',
    employmentType: 'Salaried',
    income: 0,
    expenses: 0,
    existingEMI: 0,
    savings: 0,
    sipAmount: 0,
    riskAppetite: 'Medium',
    goals: [],
    lifeEvents: [],
    isProfileComplete: false,
  }),
}));

export default useUserStore;
