/**
 * Mock AI Response Engine
 * Pattern-matches user messages and generates contextual financial responses
 * using the user's profile data and financial calculations.
 */

import {
  calculateEMI,
  sipFutureValue,
  retirementCorpus,
  emergencyFundTarget,
  educationFundProjection,
  formatINR,
  formatINRCompact,
  generateProjectionData,
  generateLoanImpactData,
  generateCashflowData,
} from './financialEngine';

/**
 * Parse loan amount from message (handles "40L", "40 lakh", "4000000", etc.)
 */
function parseLoanAmount(message) {
  const lakhMatch = message.match(/₹?\s*(\d+\.?\d*)\s*(l|lakh|lac)/i);
  if (lakhMatch) return parseFloat(lakhMatch[1]) * 100000;

  const croreMatch = message.match(/₹?\s*(\d+\.?\d*)\s*(cr|crore)/i);
  if (croreMatch) return parseFloat(croreMatch[1]) * 10000000;

  const numMatch = message.match(/₹?\s*(\d{5,})/);
  if (numMatch) return parseFloat(numMatch[1]);

  return 4000000; // default 40L
}

/**
 * Parse SIP amount from message
 */
function parseSIPAmount(message) {
  const match = message.match(/₹?\s*(\d{1,3}(?:,?\d{3})*)\s*(?:sip|monthly|per\s*month|\/?\s*mo)/i);
  if (match) return parseFloat(match[1].replace(/,/g, ''));

  const numMatch = message.match(/₹?\s*(\d{3,6})/);
  if (numMatch) return parseFloat(numMatch[1]);

  return 10000;
}

/**
 * Parse retirement age from message
 */
function parseRetirementAge(message) {
  const match = message.match(/(?:retire|retirement)\s*(?:at|by)?\s*(\d{2})/i);
  if (match) return parseInt(match[1]);

  const ageMatch = message.match(/at\s*(\d{2})/i);
  if (ageMatch) return parseInt(ageMatch[1]);

  return 60;
}

/**
 * Generate response for home loan queries
 */
function handleHomeLoan(message, profile) {
  const loanAmount = parseLoanAmount(message);
  const loanRate = 0.085; // 8.5% SBI home loan rate
  const loanTenure = 20;
  const emi = calculateEMI(loanAmount, loanRate, loanTenure);
  const monthlySavings = profile.income - profile.expenses - profile.existingEMI;
  const savingsAfterEMI = monthlySavings - emi;
  const sipRate = profile.riskAppetite === 'High' ? 0.14 : profile.riskAppetite === 'Medium' ? 0.12 : 0.10;

  const chartData = generateLoanImpactData(profile, loanAmount, loanRate, loanTenure, sipRate, 25);

  return {
    text: `Here's what a **${formatINR(loanAmount)} home loan** looks like for you:\n\n` +
      `📊 **EMI:** ${formatINR(Math.round(emi))}/month at 8.5% for ${loanTenure} years\n\n` +
      `💰 **Your current monthly savings:** ${formatINR(monthlySavings)}\n` +
      `📉 **Savings after new EMI:** ${formatINR(Math.round(savingsAfterEMI))}\n\n` +
      (savingsAfterEMI < 0
        ? `⚠️ **Warning:** This EMI exceeds your current surplus. You'd need to reduce expenses or increase income by ${formatINR(Math.abs(Math.round(savingsAfterEMI)))}/month.\n\n`
        : `✅ You can comfortably afford this EMI with ${formatINR(Math.round(savingsAfterEMI))} still left for savings and investments.\n\n`) +
      `The chart below shows your **projected wealth** with and without this loan over 25 years.`,
    chartData,
    chartType: 'line',
    chartKeys: ['withoutLoan', 'withLoan'],
    chartLabels: ['Without Loan', 'With Loan'],
    recommendation: {
      product: 'SBI MaxGain Home Loan',
      why: 'MaxGain lets you park surplus funds against your loan principal, reducing effective interest while keeping your money liquid. You save on interest without locking away your savings.',
      cta: 'Learn More',
      icon: '🏠',
    },
    followUps: [
      `Show me with a ₹${(loanAmount / 100000 - 10) > 0 ? (loanAmount / 100000 - 10) : 20}L loan instead`,
      'What SBI product helps reduce my interest burden?',
      'How does this affect my retirement corpus?',
    ],
  };
}

/**
 * Generate response for retirement queries
 */
function handleRetirement(message, profile) {
  const targetAge = parseRetirementAge(message);
  const yearsToRetirement = Math.max(1, targetAge - profile.age);
  const sipRate = profile.riskAppetite === 'High' ? 0.14 : profile.riskAppetite === 'Medium' ? 0.12 : 0.10;

  const corpusNeeded = retirementCorpus(profile.expenses, 0.06, yearsToRetirement);
  const projectedCorpus = profile.savings + sipFutureValue(profile.sipAmount, sipRate, yearsToRetirement);
  const gap = corpusNeeded - projectedCorpus;

  const chartData = [];
  for (let year = 0; year <= yearsToRetirement; year++) {
    const projected = profile.savings + (year === 0 ? 0 : sipFutureValue(profile.sipAmount, sipRate, year));
    const needed = retirementCorpus(profile.expenses, 0.06, yearsToRetirement);
    chartData.push({
      year: `Age ${profile.age + year}`,
      yearNum: year,
      projected: Math.round(projected),
      target: Math.round(needed),
    });
  }

  return {
    text: `Let's look at your **retirement at age ${targetAge}** scenario:\n\n` +
      `🎯 **Corpus needed:** ${formatINRCompact(corpusNeeded)} (based on 25x annual expenses, adjusted for 6% inflation)\n\n` +
      `📈 **Your projected corpus:** ${formatINRCompact(projectedCorpus)} (current savings + SIP growth at ${(sipRate * 100).toFixed(0)}% returns)\n\n` +
      (gap > 0
        ? `⚠️ **Gap: ${formatINRCompact(gap)}** — You need to increase your monthly investments by approximately **${formatINR(Math.round(gap / ((Math.pow(1 + sipRate / 12, yearsToRetirement * 12) - 1) / (sipRate / 12))))}** to bridge this gap.\n\n`
        : `✅ **Great news!** You're on track to exceed your retirement corpus by ${formatINRCompact(Math.abs(gap))}.\n\n`) +
      `The chart shows your corpus growth vs. your retirement target.`,
    chartData,
    chartType: 'line',
    chartKeys: ['projected', 'target'],
    chartLabels: ['Your Corpus', 'Target Needed'],
    recommendation: gap > 0
      ? {
        product: 'SBI Retirement Benefit Fund',
        why: 'A dedicated retirement fund that balances equity and debt allocation based on your age, helping you systematically build your retirement corpus.',
        cta: 'Start Now',
        icon: '🎯',
      }
      : {
        product: 'SBI Magnum Balanced Fund',
        why: 'You\'re on track! Consider diversifying into a balanced fund for stable growth while maintaining your retirement timeline.',
        cta: 'Explore',
        icon: '📊',
      },
    followUps: [
      `What if I retire at ${targetAge - 5} instead?`,
      `Show me with a ₹5,000 SIP increase`,
      'What\'s the worst case scenario?',
    ],
  };
}

/**
 * Generate response for education-related queries
 */
function handleEducation(message, profile) {
  const yearsUntilNeeded = profile.age < 35 ? 18 - Math.max(0, profile.age - 25) : 10;
  const currentAnnualCost = 1000000; // ₹10L current annual cost
  const futureCost = educationFundProjection(currentAnnualCost * 4, yearsUntilNeeded, 0.10); // 4 years of education
  const sipRate = 0.12;

  const chartData = [];
  for (let year = 0; year <= yearsUntilNeeded; year++) {
    const accumulated = year === 0 ? 0 : sipFutureValue(profile.sipAmount * 0.3, sipRate, year);
    const target = educationFundProjection(currentAnnualCost * 4, yearsUntilNeeded, 0.10);
    chartData.push({
      year: `Year ${year}`,
      yearNum: year,
      accumulated: Math.round(accumulated),
      target: Math.round(target),
    });
  }

  return {
    text: `Here's your **child's education fund** projection:\n\n` +
      `📚 **Estimated future cost** (4-year degree, ${yearsUntilNeeded} years from now): **${formatINRCompact(futureCost)}**\n` +
      `(Assuming current cost of ₹10L/year with 10% education inflation)\n\n` +
      `💰 **If you allocate 30% of your SIP** (${formatINR(Math.round(profile.sipAmount * 0.3))}/mo) towards this goal:\n` +
      `Projected accumulation: **${formatINRCompact(sipFutureValue(profile.sipAmount * 0.3, sipRate, yearsUntilNeeded))}**\n\n` +
      `The chart shows your accumulation trajectory vs. the target.`,
    chartData,
    chartType: 'line',
    chartKeys: ['accumulated', 'target'],
    chartLabels: ['Your Fund', 'Target Needed'],
    recommendation: {
      product: 'SBI Education Loan',
      why: 'SBI Education Loans offer competitive rates starting at 8.15% with flexible repayment options. Combined with your savings, this ensures your child\'s education is fully funded.',
      cta: 'Check Eligibility',
      icon: '🎓',
    },
    followUps: [
      'What if education costs rise 12% annually?',
      'Should I start a separate SIP for this?',
      'Show me SBI Sukanya Samriddhi Yojana details',
    ],
  };
}

/**
 * Generate response for SIP/investment queries
 */
function handleSIP(message, profile) {
  const sipAmount = parseSIPAmount(message) || profile.sipAmount || 10000;
  const sipRate = profile.riskAppetite === 'High' ? 0.14 : profile.riskAppetite === 'Medium' ? 0.12 : 0.10;
  const years = 20;

  const chartData = generateProjectionData(sipAmount, sipRate, years);
  const finalCorpus = sipFutureValue(sipAmount, sipRate, years);

  return {
    text: `Here's what a **${formatINR(sipAmount)}/month SIP** can grow into:\n\n` +
      `📈 **In 20 years at ${(sipRate * 100).toFixed(0)}% expected returns:**\n\n` +
      `💰 Total invested: **${formatINRCompact(sipAmount * 12 * years)}**\n` +
      `🎯 Projected corpus: **${formatINRCompact(finalCorpus)}**\n` +
      `✨ Wealth gained: **${formatINRCompact(finalCorpus - sipAmount * 12 * years)}**\n\n` +
      `That's the power of compounding! Your money grows **${(finalCorpus / (sipAmount * 12 * years)).toFixed(1)}x** over ${years} years.`,
    chartData,
    chartType: 'line',
    chartKeys: ['invested', 'corpus'],
    chartLabels: ['Amount Invested', 'Corpus Value'],
    recommendation: {
      product: 'SBI Bluechip Fund',
      why: `Based on your ${profile.riskAppetite?.toLowerCase() || 'medium'} risk appetite, SBI Bluechip Fund offers consistent large-cap returns with lower volatility, perfect for long-term wealth creation.`,
      cta: 'Start SIP',
      icon: '📊',
    },
    followUps: [
      `What if I increase to ${formatINR(sipAmount + 5000)}/month?`,
      'Compare this with a fixed deposit',
      'Show me with different risk levels',
    ],
  };
}

/**
 * Generate response for emergency fund queries
 */
function handleEmergency(message, profile) {
  const target = emergencyFundTarget(profile.expenses);
  const currentSavings = profile.savings;
  const gap = target - currentSavings;

  const chartData = [
    { category: 'Current Savings', amount: currentSavings },
    { category: 'Emergency Target', amount: target },
    { category: gap > 0 ? 'Shortfall' : 'Surplus', amount: Math.abs(gap) },
  ];

  return {
    text: `Let's check your **emergency fund** status:\n\n` +
      `🛡️ **Recommended emergency fund:** ${formatINR(target)} (6 months of expenses)\n` +
      `💰 **Your current savings:** ${formatINR(currentSavings)}\n\n` +
      (gap > 0
        ? `⚠️ **Shortfall: ${formatINR(gap)}** — Consider setting aside ${formatINR(Math.round(gap / 6))}/month for 6 months to build this safety net.\n\n` +
        `An emergency fund should be in a **liquid, accessible** account — not locked in FDs or equity.`
        : `✅ **You're covered!** Your savings exceed the recommended 6-month emergency fund by ${formatINR(Math.abs(gap))}.`),
    chartData,
    chartType: 'bar',
    chartKeys: ['amount'],
    chartLabels: ['Amount'],
    recommendation: {
      product: 'SBI Liquid Fund',
      why: 'Park your emergency fund in SBI Liquid Fund for instant access with better returns than a savings account. No lock-in period.',
      cta: 'Invest Now',
      icon: '🛡️',
    },
    followUps: [
      'How much should I keep in savings vs liquid fund?',
      'What if my expenses increase by 20%?',
      'Show me my complete financial health',
    ],
  };
}

/**
 * Generate default financial health response
 */
function handleDefault(message, profile) {
  const monthlySavings = profile.income - profile.expenses - (profile.existingEMI || 0);
  const savingsRate = ((monthlySavings / profile.income) * 100).toFixed(1);
  const sipRate = 0.12;
  const sipProjection = sipFutureValue(profile.sipAmount, sipRate, 10);

  const chartData = [
    { category: 'Income', amount: profile.income },
    { category: 'Expenses', amount: profile.expenses },
    { category: 'EMIs', amount: profile.existingEMI || 0 },
    { category: 'SIP', amount: profile.sipAmount || 0 },
    { category: 'Free Cash', amount: Math.max(0, monthlySavings - (profile.sipAmount || 0)) },
  ];

  return {
    text: `Here's your **financial health snapshot:**\n\n` +
      `💰 **Monthly Income:** ${formatINR(profile.income)}\n` +
      `📊 **Savings Rate:** ${savingsRate}% (${monthlySavings > 0 ? 'healthy' : 'needs attention'})\n` +
      `📈 **SIP Projection (10yr):** ${formatINRCompact(sipProjection)}\n\n` +
      `Your financial twin has analysed your profile. Ask me about specific scenarios like home loans, retirement planning, or investment strategies!`,
    chartData,
    chartType: 'bar',
    chartKeys: ['amount'],
    chartLabels: ['Amount'],
    recommendation: {
      product: 'SBI YONO Financial Planning',
      why: 'Get a comprehensive financial plan tailored to your goals. YONO makes it easy to track and optimise your finances in one place.',
      cta: 'Explore YONO',
      icon: '📱',
    },
    followUps: [
      'What if I take a ₹40L home loan?',
      'Can I retire at 55?',
      'What if I start a ₹10,000 SIP today?',
    ],
  };
}

/**
 * Main mock AI response generator
 * @param {string} message - User's message
 * @param {Object} profile - User's financial profile
 * @returns {Promise<Object>} AI response object
 */
export async function generateResponse(message, profile) {
  const lowerMessage = message.toLowerCase();

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Pattern matching
  if (lowerMessage.match(/home\s*loan|housing\s*loan|property|flat|house|apartment/)) {
    return handleHomeLoan(message, profile);
  }

  if (lowerMessage.match(/retire|retirement|pension|old\s*age/)) {
    return handleRetirement(message, profile);
  }

  if (lowerMessage.match(/education|child|school|college|university|kid/)) {
    return handleEducation(message, profile);
  }

  if (lowerMessage.match(/sip|invest|mutual\s*fund|wealth|grow|compound/)) {
    return handleSIP(message, profile);
  }

  if (lowerMessage.match(/emergency|rainy\s*day|safety\s*net|contingency/)) {
    return handleEmergency(message, profile);
  }

  if (lowerMessage.match(/loan|emi|borrow|credit/)) {
    return handleHomeLoan(message, profile);
  }

  return handleDefault(message, profile);
}
