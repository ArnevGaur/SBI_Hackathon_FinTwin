import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Briefcase, MapPin, IndianRupee, PiggyBank, TrendingUp,
  Shield, Home, GraduationCap, Heart, Umbrella, Gem, ArrowRight,
  ArrowLeft, Check,
} from 'lucide-react';
import StepWizard from '../components/StepWizard';
import useUserStore from '../store/useUserStore';

const GOALS = [
  { id: 'Home Purchase', label: 'Home Purchase', icon: <Home size={24} />, emoji: '🏠' },
  { id: 'Child Education', label: 'Child Education', icon: <GraduationCap size={24} />, emoji: '🎓' },
  { id: 'Retirement', label: 'Retirement', icon: <Umbrella size={24} />, emoji: '🏖️' },
  { id: 'Marriage', label: 'Marriage', icon: <Heart size={24} />, emoji: '💒' },
  { id: 'Emergency Fund', label: 'Emergency Fund', icon: <Shield size={24} />, emoji: '🛡️' },
  { id: 'Wealth Creation', label: 'Wealth Creation', icon: <Gem size={24} />, emoji: '✨' },
];

const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow'];

export default function Setup() {
  const navigate = useNavigate();
  const store = useUserStore();
  const [step, setStep] = useState(1);

  // Step 1 state
  const [name, setName] = useState(store.name || '');
  const [age, setAge] = useState(store.age || 30);
  const [city, setCity] = useState(store.city || '');
  const [employmentType, setEmploymentType] = useState(store.employmentType || 'Salaried');
  const [income, setIncome] = useState(store.income || '');

  // Step 2 state
  const [expenses, setExpenses] = useState(store.expenses || '');
  const [existingEMI, setExistingEMI] = useState(store.existingEMI || '');
  const [savings, setSavings] = useState(store.savings || '');
  const [sipAmount, setSipAmount] = useState(store.sipAmount || '');
  const [riskAppetite, setRiskAppetite] = useState(store.riskAppetite || 'Medium');

  // Step 3 state
  const [selectedGoals, setSelectedGoals] = useState(store.goals || []);

  const toggleGoal = (goalId) => {
    setSelectedGoals(prev =>
      prev.includes(goalId) ? prev.filter(g => g !== goalId) : [...prev, goalId]
    );
  };

  const handleNext = () => {
    if (step === 1) {
      store.setBasicInfo({
        name,
        age: parseInt(age),
        city,
        employmentType,
        income: parseInt(income) || 0,
      });
      setStep(2);
    } else if (step === 2) {
      store.setFinancialSnapshot({
        expenses: parseInt(expenses) || 0,
        existingEMI: parseInt(existingEMI) || 0,
        savings: parseInt(savings) || 0,
        sipAmount: parseInt(sipAmount) || 0,
        riskAppetite,
      });
      setStep(3);
    } else if (step === 3) {
      store.setGoals(selectedGoals);
      store.completeProfile();
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const isStep1Valid = name && age && city && income;
  const isStep2Valid = expenses && savings;
  const isStep3Valid = selectedGoals.length > 0;

  return (
    <div className="setup-page">
      <div className="setup-container">
        <div className="setup-header">
          <h1 className="setup-title">Set Up Your Financial Twin</h1>
          <p className="setup-subtitle">
            Help us understand your financial profile to create accurate simulations
          </p>
        </div>

        <StepWizard
          currentStep={step}
          totalSteps={3}
          labels={['Basic Info', 'Financial Snapshot', 'Your Goals']}
        />

        <div className="setup-form">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="setup-step animate-in">
              <h2 className="setup-step-title">
                <User size={22} />
                Tell us about yourself
              </h2>

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="30"
                    min={18}
                    max={80}
                    value={age}
                    onChange={e => setAge(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <select
                    className="form-input"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                  >
                    <option value="">Select city</option>
                    {CITIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Employment Type</label>
                <div className="form-toggle-group">
                  {['Salaried', 'Self-employed', 'Business'].map(type => (
                    <button
                      key={type}
                      className={`form-toggle ${employmentType === type ? 'active' : ''}`}
                      onClick={() => setEmploymentType(type)}
                    >
                      <Briefcase size={16} />
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <IndianRupee size={16} />
                  Monthly Income (₹)
                </label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="e.g. 80000"
                  value={income}
                  onChange={e => setIncome(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 2: Financial Snapshot */}
          {step === 2 && (
            <div className="setup-step animate-in">
              <h2 className="setup-step-title">
                <PiggyBank size={22} />
                Your Financial Snapshot
              </h2>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Monthly Expenses (₹)</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="e.g. 40000"
                    value={expenses}
                    onChange={e => setExpenses(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Existing EMIs (₹/mo)</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="e.g. 15000"
                    value={existingEMI}
                    onChange={e => setExistingEMI(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Current Savings (₹)</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="e.g. 500000"
                    value={savings}
                    onChange={e => setSavings(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">SIP Amount (₹/mo)</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="e.g. 10000"
                    value={sipAmount}
                    onChange={e => setSipAmount(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <TrendingUp size={16} />
                  Risk Appetite
                </label>
                <div className="form-toggle-group">
                  {['Low', 'Medium', 'High'].map(level => (
                    <button
                      key={level}
                      className={`form-toggle risk-${level.toLowerCase()} ${riskAppetite === level ? 'active' : ''}`}
                      onClick={() => setRiskAppetite(level)}
                    >
                      <Shield size={16} />
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Goals */}
          {step === 3 && (
            <div className="setup-step animate-in">
              <h2 className="setup-step-title">
                <TrendingUp size={22} />
                Select Your Life Goals
              </h2>
              <p className="setup-step-desc">Choose all that apply to you</p>

              <div className="goals-grid">
                {GOALS.map(goal => (
                  <button
                    key={goal.id}
                    className={`goal-card ${selectedGoals.includes(goal.id) ? 'selected' : ''}`}
                    onClick={() => toggleGoal(goal.id)}
                  >
                    <div className="goal-card-check">
                      {selectedGoals.includes(goal.id) && <Check size={16} />}
                    </div>
                    <span className="goal-card-emoji">{goal.emoji}</span>
                    <span className="goal-card-label">{goal.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="setup-actions">
          {step > 1 && (
            <button className="btn-secondary" onClick={handleBack}>
              <ArrowLeft size={18} />
              Back
            </button>
          )}
          <button
            className="btn-primary"
            onClick={handleNext}
            disabled={
              (step === 1 && !isStep1Valid) ||
              (step === 2 && !isStep2Valid) ||
              (step === 3 && !isStep3Valid)
            }
          >
            {step === 3 ? 'Create My Twin' : 'Continue'}
            {step === 3 ? <Check size={18} /> : <ArrowRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
