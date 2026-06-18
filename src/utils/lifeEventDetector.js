/**
 * Life Event Detection Engine
 * Infers life events and financial milestones from user profile data.
 */

const LIFE_EVENTS = {
  EARLY_WEALTH_BUILDER: {
    id: 'early_wealth_builder',
    emoji: '🚀',
    label: 'Early Wealth Builder',
    description: 'Starting early gives you the power of compounding. You\'re on the right track!',
    color: '#10B981',
  },
  HOME_PURCHASE_INTENT: {
    id: 'home_purchase_intent',
    emoji: '🏠',
    label: 'Home Purchase Intent',
    description: 'Planning to buy a home. Let\'s find the best financing strategy for you.',
    color: '#1A3C7A',
  },
  PLANNING_FOR_FAMILY: {
    id: 'planning_for_family',
    emoji: '👶',
    label: 'Planning for Family',
    description: 'Securing your child\'s future education is a smart financial move.',
    color: '#8B5CF6',
  },
  PRE_RETIREMENT: {
    id: 'pre_retirement',
    emoji: '🎯',
    label: 'Pre-Retirement Phase',
    description: 'Time to consolidate and secure your retirement corpus.',
    color: '#F59E0B',
  },
  ACTIVE_INVESTOR: {
    id: 'active_investor',
    emoji: '📈',
    label: 'Active Investor',
    description: 'You\'re actively investing through SIPs. Keep the momentum going!',
    color: '#3B82F6',
  },
  HIGH_SAVER: {
    id: 'high_saver',
    emoji: '💰',
    label: 'High Saver',
    description: 'Your savings rate is impressive. Let\'s make that money work harder.',
    color: '#059669',
  },
  DEBT_CONSCIOUS: {
    id: 'debt_conscious',
    emoji: '📋',
    label: 'Debt Conscious',
    description: 'You have existing EMIs. Let\'s optimise your debt strategy.',
    color: '#EF4444',
  },
  WEALTH_CREATOR: {
    id: 'wealth_creator',
    emoji: '✨',
    label: 'Wealth Creator',
    description: 'Your goal is wealth creation. Let\'s build a strategy for maximum growth.',
    color: '#6366F1',
  },
};

/**
 * Detect life events based on user profile
 * @param {Object} profile - User profile from store
 * @returns {Array} Array of detected life event objects
 */
export function detectLifeEvents(profile) {
  const events = [];

  if (!profile) return events;

  const { age, income, expenses, existingEMI, savings, sipAmount, goals, riskAppetite } = profile;

  // Early Wealth Builder: age < 30, no EMI, high savings rate
  const savingsRate = income > 0 ? (income - expenses - (existingEMI || 0)) / income : 0;
  if (age < 30 && (!existingEMI || existingEMI === 0) && savingsRate > 0.3) {
    events.push(LIFE_EVENTS.EARLY_WEALTH_BUILDER);
  }

  // Home Purchase Intent
  if (goals && goals.includes('Home Purchase')) {
    events.push(LIFE_EVENTS.HOME_PURCHASE_INTENT);
  }

  // Planning for Family
  if (goals && goals.includes('Child Education')) {
    events.push(LIFE_EVENTS.PLANNING_FOR_FAMILY);
  }

  // Pre-Retirement Phase
  if (age > 45 && goals && goals.includes('Retirement')) {
    events.push(LIFE_EVENTS.PRE_RETIREMENT);
  }

  // Active Investor
  if (sipAmount > 0) {
    events.push(LIFE_EVENTS.ACTIVE_INVESTOR);
  }

  // High Saver: savings rate > 40%
  if (savingsRate > 0.4) {
    events.push(LIFE_EVENTS.HIGH_SAVER);
  }

  // Debt Conscious
  if (existingEMI > 0) {
    events.push(LIFE_EVENTS.DEBT_CONSCIOUS);
  }

  // Wealth Creator
  if (goals && goals.includes('Wealth Creation')) {
    events.push(LIFE_EVENTS.WEALTH_CREATOR);
  }

  return events;
}

export { LIFE_EVENTS };
