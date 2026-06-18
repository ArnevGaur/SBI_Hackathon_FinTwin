import { Link, useLocation } from 'react-router-dom';
import { Home, MessageSquare, BarChart3, Settings, Sparkles } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/dashboard', icon: BarChart3, label: 'Dashboard' },
    { path: '/chat', icon: MessageSquare, label: 'Chat' },
    { path: '/simulate', icon: Sparkles, label: 'Simulate' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="navbar-logo">
            <span className="navbar-logo-text">FT</span>
          </div>
          <div className="navbar-brand-text">
            <span className="navbar-title">FinTwin</span>
            <span className="navbar-subtitle">by YONO SBI</span>
          </div>
        </Link>

        <div className="navbar-links">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`navbar-link ${isActive(path) ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <Link to="/setup" className="navbar-cta">
            <Settings size={16} />
            <span>Profile</span>
          </Link>
        </div>

        {/* Mobile bottom nav */}
        <div className="mobile-nav">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`mobile-nav-item ${isActive(path) ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
