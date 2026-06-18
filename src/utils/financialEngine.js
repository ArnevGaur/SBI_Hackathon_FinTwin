/**
 * FinTwin Financial Engine
 * All core financial calculations for SIP, EMI, retirement, and Monte Carlo simulations.
 */

/**
 * Format a number in Indian currency format (₹)
 */
export function formatINR(amount) {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0';
  const absAmount = Math.abs(Math.round(amount));
  const formatted = absAmount.toLocaleString('en-IN');
  return amount < 0 ? `-₹${formatted}` : `₹${formatted}`;
}

/**
 * Format large numbers in lakhs/crores
 */
export function formatINRCompact(amount) {
  const abs = Math.abs(amount);
  if (abs >= 1_00_00_000) {
    return `₹${(amount / 1_00_00_000).toFixed(2)} Cr`;
  }
  if (abs >= 1_00_000) {
    return `₹${(amount / 1_00_000).toFixed(2)} L`;
  }
  return formatINR(amount);
}

/**
 * SIP Future Value
 * monthlyAmount: monthly SIP amount
 * annualRate: annual return rate (e.g., 0.12 for 12%)
 * years: number of years
 */
export function sipFutureValue(monthlyAmount, annualRate, years) {
  if (monthlyAmount <= 0 || years <= 0) return 0;
  const r = annualRate / 12;
  const n = years * 12;
  if (r === 0) return monthlyAmount * n;
  return monthlyAmount * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
}

/**
 * Calculate EMI for a loan
 * principal: loan amount
 * annualRate: annual interest rate (e.g., 0.085 for 8.5%)
 * tenureYears: loan tenure in years
 */
export function calculateEMI(principal, annualRate, tenureYears) {
  if (principal <= 0 || tenureYears <= 0) return 0;
  const r = annualRate / 12;
  const n = tenureYears * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

/**
 * Total interest paid on a loan
 */
export function totalInterest(principal, annualRate, tenureYears) {
  const emi = calculateEMI(principal, annualRate, tenureYears);
  return emi * tenureYears * 12 - principal;
}

/**
 * Retirement corpus needed (25x rule)
 * monthlyExpense: current monthly expenses
 * inflationRate: assumed inflation rate
 * yearsToRetirement: years until retirement
 */
export function retirementCorpus(monthlyExpense, inflationRate = 0.06, yearsToRetirement = 20) {
  const futureMonthlyExpense = monthlyExpense * Math.pow(1 + inflationRate, yearsToRetirement);
  return futureMonthlyExpense * 12 * 25;
}

/**
 * Emergency fund target (6x monthly expenses)
 */
export function emergencyFundTarget(monthlyExpense) {
  return monthlyExpense * 6;
}

/**
 * Education fund projection
 * currentCost: current annual cost of education
 * yearsUntilNeeded: years until the education expense
 * inflationRate: education inflation rate (typically 10%)
 */
export function educationFundProjection(currentCost, yearsUntilNeeded, inflationRate = 0.10) {
  return currentCost * Math.pow(1 + inflationRate, yearsUntilNeeded);
}

/**
 * Monte Carlo simulation for SIP projections
 * Runs multiple iterations with variance on return rate
 * Returns { median, best, worst, iterations }
 */
export function monteCarloSIP(monthlyAmount, baseAnnualRate, years, numIterations = 100) {
  const results = [];

  for (let i = 0; i < numIterations; i++) {
    // Add ±2% variance to the annual rate
    const variance = (Math.random() - 0.5) * 0.04; // -2% to +2%
    const adjustedRate = baseAnnualRate + variance;
    const fv = sipFutureValue(monthlyAmount, adjustedRate, years);
    results.push(fv);
  }

  results.sort((a, b) => a - b);

  return {
    worst: results[Math.floor(numIterations * 0.05)],  // 5th percentile
    median: results[Math.floor(numIterations * 0.5)],   // 50th percentile
    best: results[Math.floor(numIterations * 0.95)],    // 95th percentile
    iterations: results,
  };
}

/**
 * Generate year-by-year projection data for charts
 */
export function generateProjectionData(monthlyAmount, annualRate, years) {
  const data = [];
  for (let year = 0; year <= years; year++) {
    const invested = monthlyAmount * 12 * year;
    const corpus = year === 0 ? 0 : sipFutureValue(monthlyAmount, annualRate, year);
    data.push({
      year: `Year ${year}`,
      yearNum: year,
      invested: Math.round(invested),
      corpus: Math.round(corpus),
      returns: Math.round(corpus - invested),
    });
  }
  return data;
}

/**
 * Generate projection data comparing with and without a loan
 */
export function generateLoanImpactData(profile, loanAmount, loanRate, loanTenure, sipRate, years) {
  const emi = calculateEMI(loanAmount, loanRate, loanTenure);
  const data = [];

  for (let year = 0; year <= years; year++) {
    const withoutLoan = year === 0 ? profile.savings : profile.savings + sipFutureValue(profile.sipAmount, sipRate, year);
    const reducedSIP = Math.max(0, profile.sipAmount - emi);
    const withLoan = year === 0
      ? profile.savings
      : profile.savings + sipFutureValue(reducedSIP, sipRate, year);

    data.push({
      year: `Year ${year}`,
      yearNum: year,
      withoutLoan: Math.round(withoutLoan),
      withLoan: Math.round(withLoan),
    });
  }

  return data;
}

/**
 * Generate monthly cashflow breakdown with loan EMI impact
 */
export function generateCashflowData(profile, emi) {
  const savings = profile.income - profile.expenses - profile.existingEMI;
  const savingsWithLoan = savings - emi;

  return [
    { category: 'Income', amount: profile.income, type: 'income' },
    { category: 'Expenses', amount: profile.expenses, type: 'expense' },
    { category: 'Existing EMIs', amount: profile.existingEMI, type: 'expense' },
    { category: 'New EMI', amount: Math.round(emi), type: 'expense' },
    { category: 'Savings (Before)', amount: Math.max(0, savings), type: 'savings' },
    { category: 'Savings (After)', amount: Math.max(0, savingsWithLoan), type: 'savings' },
  ];
}
