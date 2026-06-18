import { ArrowRight } from 'lucide-react';

export default function ScenarioCard({ icon, title, description, onClick }) {
  return (
    <button className="scenario-card" onClick={onClick}>
      <div className="scenario-card-icon">{icon}</div>
      <div className="scenario-card-content">
        <h3 className="scenario-card-title">{title}</h3>
        <p className="scenario-card-desc">{description}</p>
      </div>
      <ArrowRight size={18} className="scenario-card-arrow" />
    </button>
  );
}
