import { useState } from 'react';
import { Calculator, TrendingUp, IndianRupee, Calendar } from 'lucide-react';
import ProjectionChart from '../components/ProjectionChart';
import ProductRecommendation from '../components/ProductRecommendation';
import useUserStore from '../store/useUserStore';
import {
  formatINR,
  formatINRCompact,
  calculateEMI,
  sipFutureValue,
  generateProjectionData,
  generateLoanImpactData,
  generateCashflowData,
  totalInterest,
} from '../utils/financialEngine';

export default function Simulate() {
  const user = useUserStore();
  const [sipInput, setSipInput] = useState(user.sipAmount || 10000);
  const [loanAmount, setLoanAmount] = useState(4000000);
  const [years, setYears] = useState(20);
  const [hasCalculated, setHasCalculated] = useState(false);
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    const profile = {
      income: user.income || 80000,
      expenses: user.expenses || 35000,
      existingEMI: user.existingEMI || 0,
      savings: user.savings || 500000,
      sipAmount: sipInput,
      riskAppetite: user.riskAppetite || 'Medium',
    };

    const loanRate = 0.085;
    const loanTenure = 20;
    const sipRate = profile.riskAppetite === 'High' ? 0.14 : profile.riskAppetite === 'Medium' ? 0.12 : 0.10;

    const emi = calculateEMI(loanAmount, loanRate, loanTenure);
    const projectedWithout = profile.savings + sipFutureValue(sipInput, sipRate, years);
    const reducedSIP = Math.max(0, sipInput - emi);
    const projectedWith = profile.savings + sipFutureValue(reducedSIP, sipRate, years);
    const interestPaid = totalInterest(loanAmount, loanRate, loanTenure);

    const projectionData = generateLoanImpactData(profile, loanAmount, loanRate, loanTenure, sipRate, years);
    const cashflowData = generateCashflowData(profile, emi);
    const sipGrowthData = generateProjectionData(sipInput, sipRate, Math.min(years, 30));

    setResults({
      emi,
      projectedWithout,
      projectedWith,
      interestPaid,
      corpusDelta: projectedWith - projectedWithout,
      projectionData,
      cashflowData,
      sipGrowthData,
      sipRate,
    });
    setHasCalculated(true);
  };

  return (
    <div className="simulate-page">
      <div className="simulate-container">
        <div className="simulate-header">
          <div className="simulate-header-icon">
            <Calculator size={28} />
          </div>
          <h1 className="simulate-title">Scenario Simulator</h1>
          <p className="simulate-subtitle">
            Model different financial scenarios and see their long-term impact on your wealth
          </p>
        </div>

        {/* Input Panel */}
        <div className="simulate-inputs">
          <div className="simulate-input-card">
            <label className="simulate-label">
              <TrendingUp size={18} />
              Current Monthly SIP (₹)
            </label>
            <input
              type="number"
              className="form-input simulate-field"
              value={sipInput}
              onChange={e => setSipInput(parseInt(e.target.value) || 0)}
              placeholder="10000"
            />
            <span className="simulate-hint">{formatINR(sipInput)}/month</span>
          </div>

          <div className="simulate-input-card">
            <label className="simulate-label">
              <IndianRupee size={18} />
              Loan Amount (₹)
            </label>
            <input
              type="number"
              className="form-input simulate-field"
              value={loanAmount}
              onChange={e => setLoanAmount(parseInt(e.target.value) || 0)}
              placeholder="4000000"
            />
            <span className="simulate-hint">{formatINRCompact(loanAmount)}</span>
          </div>

          <div className="simulate-input-card slider-card">
            <label className="simulate-label">
              <Calendar size={18} />
              Years to Simulate: <strong>{years} years</strong>
            </label>
            <input
              type="range"
              className="simulate-slider"
              min={10}
              max={40}
              value={years}
              onChange={e => setYears(parseInt(e.target.value))}
            />
            <div className="simulate-slider-labels">
              <span>10 yrs</span>
              <span>25 yrs</span>
              <span>40 yrs</span>
            </div>
          </div>
        </div>

        <button className="btn-primary btn-lg simulate-btn" onClick={handleCalculate}>
          <Calculator size={18} />
          Calculate Projection
        </button>

        {/* Results */}
        {hasCalculated && results && (
          <div className="simulate-results animate-in">
            {/* Key Metrics */}
            <div className="simulate-metrics">
              <div className="simulate-metric">
                <span className="metric-label">Monthly EMI</span>
                <span className="metric-value">{formatINR(Math.round(results.emi))}</span>
                <span className="metric-sub">at 8.5% for 20 years</span>
              </div>
              <div className="simulate-metric">
                <span className="metric-label">Corpus Without Loan</span>
                <span className="metric-value text-green">{formatINRCompact(results.projectedWithout)}</span>
                <span className="metric-sub">at {(results.sipRate * 100).toFixed(0)}% returns</span>
              </div>
              <div className="simulate-metric">
                <span className="metric-label">Corpus With Loan</span>
                <span className="metric-value text-red">{formatINRCompact(results.projectedWith)}</span>
                <span className="metric-sub">reduced SIP due to EMI</span>
              </div>
              <div className="simulate-metric">
                <span className="metric-label">Total Interest Paid</span>
                <span className="metric-value">{formatINRCompact(results.interestPaid)}</span>
                <span className="metric-sub">over loan tenure</span>
              </div>
            </div>

            {/* Projection Chart */}
            <div className="simulate-chart-section">
              <h3 className="simulate-chart-title">
                <TrendingUp size={20} />
                Projected Corpus: With vs Without Loan
              </h3>
              <ProjectionChart
                data={results.projectionData}
                type="line"
                dataKeys={['withoutLoan', 'withLoan']}
                labels={['Without Loan', 'With Loan']}
              />
            </div>

            {/* Cashflow Chart */}
            <div className="simulate-chart-section">
              <h3 className="simulate-chart-title">
                <IndianRupee size={20} />
                EMI Impact on Monthly Cashflow
              </h3>
              <ProjectionChart
                data={results.cashflowData}
                type="bar"
                dataKeys={['amount']}
                labels={['Amount']}
              />
            </div>

            {/* SIP Growth Chart */}
            <div className="simulate-chart-section">
              <h3 className="simulate-chart-title">
                <TrendingUp size={20} />
                SIP Wealth Growth
              </h3>
              <ProjectionChart
                data={results.sipGrowthData}
                type="line"
                dataKeys={['invested', 'corpus']}
                labels={['Invested', 'Corpus Value']}
              />
            </div>

            {/* Product Recommendation */}
            <ProductRecommendation
              recommendation={{
                product: 'SBI MaxGain Home Loan',
                why: 'SBI MaxGain Home Loan lets you park surplus funds against your principal, reducing effective interest while keeping your money liquid. This can save you up to ' + formatINRCompact(results.interestPaid * 0.15) + ' in interest over the loan tenure.',
                cta: 'Learn More',
                icon: '🏠',
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
