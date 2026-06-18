import { useNavigate } from 'react-router-dom';
import { Sparkles, Shield, Brain, ArrowRight, TrendingUp, Target, Zap } from 'lucide-react';

const features = [
  {
    icon: <Sparkles size={28} />,
    title: 'Scenario Simulation',
    description: 'Ask "What if?" questions about loans, investments, and life events. See real projections powered by financial models.',
    color: '#E31E24',
  },
  {
    icon: <Target size={28} />,
    title: 'Life Event Detection',
    description: 'FinTwin detects your financial life stage and tailors advice for home buying, retirement, education planning, and more.',
    color: '#1A1A2E',
  },
  {
    icon: <Shield size={28} />,
    title: 'Zero Hallucination AI',
    description: 'Every projection is grounded in real financial math — SIP compounding, EMI calculations, and Monte Carlo simulations.',
    color: '#B71C1C',
  },
];

const stats = [
  { value: '₹2.4 Cr+', label: 'Simulated Wealth', icon: <TrendingUp size={20} /> },
  { value: '50K+', label: 'Scenarios Run', icon: <Zap size={20} /> },
  { value: '99.2%', label: 'Projection Accuracy', icon: <Brain size={20} /> },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-gradient" />
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Powered by YONO SBI</span>
          </div>
          <h1 className="hero-title">
            Meet your
            <span className="hero-title-accent"> Financial Twin</span>
          </h1>
          <p className="hero-subtitle">
            Tell FinTwin about your financial life. It simulates your future,
            detects life events, and delivers grounded product recommendations
            — all within YONO SBI.
          </p>
          <div className="hero-actions">
            <button
              className="btn-primary btn-lg"
              onClick={() => navigate('/setup')}
            >
              Set Up My Twin
              <ArrowRight size={18} />
            </button>
            <button
              className="btn-secondary btn-lg"
              onClick={() => navigate('/dashboard')}
            >
              View Demo
            </button>
          </div>
          <div className="hero-stats">
            {stats.map((stat, i) => (
              <div key={i} className="hero-stat">
                <div className="hero-stat-icon">{stat.icon}</div>
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating mockup */}
        <div className="hero-visual">
          <div className="hero-mockup">
            <div className="hero-mockup-header">
              <div className="hero-mockup-dots">
                <span /><span /><span />
              </div>
              <span className="hero-mockup-title">FinTwin Chat</span>
            </div>
            <div className="hero-mockup-body">
              <div className="hero-mockup-msg user">
                What happens to my savings if I take a ₹40L home loan at 35?
              </div>
              <div className="hero-mockup-msg bot">
                <div className="hero-mockup-avatar">FT</div>
                <div>
                  <p>Your EMI would be ₹34,716/mo. With your current savings rate, your corpus at 60 would be ₹1.2Cr vs ₹2.1Cr without the loan.</p>
                  <div className="hero-mockup-chart">
                    <div className="hero-mockup-bar" style={{ height: '80%', background: '#E31E24' }} />
                    <div className="hero-mockup-bar" style={{ height: '45%', background: '#FF6B6B' }} />
                    <div className="hero-mockup-bar" style={{ height: '90%', background: '#1A1A2E' }} />
                    <div className="hero-mockup-bar" style={{ height: '60%', background: '#E31E24' }} />
                    <div className="hero-mockup-bar" style={{ height: '100%', background: '#1A1A2E' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why FinTwin?</h2>
          <p className="section-subtitle">
            Your personal financial simulation engine, backed by real mathematics
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card" style={{ '--accent': feature.color }}>
              <div className="feature-card-icon">{feature.icon}</div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-card">
          <h2 className="cta-title">Ready to meet your Financial Twin?</h2>
          <p className="cta-subtitle">
            Set up your profile in under 2 minutes and start simulating your financial future.
          </p>
          <button
            className="btn-primary btn-lg"
            onClick={() => navigate('/setup')}
          >
            Get Started Free
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
