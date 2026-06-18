import { useNavigate } from 'react-router-dom';
import {
  IndianRupee, TrendingUp, PiggyBank, Calendar,
  Plus, Clock, MessageSquare, ChevronRight,
} from 'lucide-react';
import useUserStore from '../store/useUserStore';
import useChatStore from '../store/useChatStore';
import LifeEventBadge from '../components/LifeEventBadge';
import ScenarioCard from '../components/ScenarioCard';
import { formatINR } from '../utils/financialEngine';

const SCENARIOS = [
  {
    icon: '🏠',
    title: 'What if I take a ₹40L home loan?',
    description: 'See EMI impact, corpus reduction, and get product recommendations',
    message: 'What happens if I take a ₹40L home loan?',
  },
  {
    icon: '🎯',
    title: 'Can I retire at 55?',
    description: 'Calculate your retirement corpus gap and required savings',
    message: 'Can I retire at 55?',
  },
  {
    icon: '📈',
    title: 'Start a ₹10,000 SIP today',
    description: 'Project your wealth growth over 10, 20, and 30 years',
    message: 'What if I start a ₹10,000 SIP today?',
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const user = useUserStore();
  const chatStore = useChatStore();

  const handleScenarioClick = (message) => {
    chatStore.clearMessages();
    navigate('/chat', { state: { prefilled: message } });
  };

  const displayName = user.name || 'there';
  const monthlySavings = user.income - user.expenses - (user.existingEMI || 0);

  return (
    <div className="dashboard-page">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-profile-card">
          <div className="sidebar-profile-avatar">
            <span>{(user.name || 'U').charAt(0).toUpperCase()}</span>
          </div>
          <h3 className="sidebar-profile-name">{user.name || 'User'}</h3>
          <span className="sidebar-profile-meta">
            {user.age} yrs • {user.city || 'India'} • {user.employmentType}
          </span>

          <div className="sidebar-stats">
            <div className="sidebar-stat">
              <IndianRupee size={14} />
              <span className="sidebar-stat-label">Income</span>
              <span className="sidebar-stat-value">{formatINR(user.income)}/mo</span>
            </div>
            <div className="sidebar-stat">
              <PiggyBank size={14} />
              <span className="sidebar-stat-label">Savings</span>
              <span className="sidebar-stat-value">{formatINR(user.savings)}</span>
            </div>
            <div className="sidebar-stat">
              <TrendingUp size={14} />
              <span className="sidebar-stat-label">SIP</span>
              <span className="sidebar-stat-value">{formatINR(user.sipAmount)}/mo</span>
            </div>
            <div className="sidebar-stat">
              <Calendar size={14} />
              <span className="sidebar-stat-label">Free Cash</span>
              <span className="sidebar-stat-value">{formatINR(Math.max(0, monthlySavings))}/mo</span>
            </div>
          </div>
        </div>

        {/* Life Events */}
        {user.lifeEvents.length > 0 && (
          <div className="sidebar-section">
            <h4 className="sidebar-section-title">Detected Life Events</h4>
            <div className="sidebar-events">
              {user.lifeEvents.map((event, i) => (
                <LifeEventBadge key={i} event={event} />
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="sidebar-section">
          <h4 className="sidebar-section-title">Quick Actions</h4>
          <div className="sidebar-actions">
            <button
              className="sidebar-action-btn"
              onClick={() => {
                chatStore.clearMessages();
                navigate('/chat');
              }}
            >
              <Plus size={16} />
              New Simulation
            </button>
            <button
              className="sidebar-action-btn"
              onClick={() => navigate('/simulate')}
            >
              <TrendingUp size={16} />
              Scenario Simulator
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-welcome">
          <h1 className="dashboard-welcome-title">
            Your Financial Twin is ready, {displayName} 👋
          </h1>
          <p className="dashboard-welcome-subtitle">
            Explore scenarios below or start a conversation with your twin
          </p>
        </div>

        {/* Scenario Cards */}
        <section className="dashboard-section">
          <h2 className="dashboard-section-title">Try a Scenario</h2>
          <div className="scenario-cards-grid">
            {SCENARIOS.map((scenario, i) => (
              <ScenarioCard
                key={i}
                icon={scenario.icon}
                title={scenario.title}
                description={scenario.description}
                onClick={() => handleScenarioClick(scenario.message)}
              />
            ))}
          </div>
        </section>

        {/* Recent Simulations */}
        <section className="dashboard-section">
          <h2 className="dashboard-section-title">
            <Clock size={20} />
            Recent Simulations
          </h2>
          <div className="recent-simulations">
            {chatStore.sessions.map((session) => (
              <button
                key={session.id}
                className="recent-simulation-card"
                onClick={() => navigate('/chat')}
              >
                <div className="recent-sim-icon">
                  <MessageSquare size={18} />
                </div>
                <div className="recent-sim-content">
                  <h4 className="recent-sim-title">{session.title}</h4>
                  <p className="recent-sim-preview">{session.preview}</p>
                  <span className="recent-sim-meta">
                    {session.messageCount} messages • {new Date(session.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
                <ChevronRight size={18} className="recent-sim-arrow" />
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
