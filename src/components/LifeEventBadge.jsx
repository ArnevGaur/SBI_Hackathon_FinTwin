export default function LifeEventBadge({ event }) {
  return (
    <div
      className="life-event-badge"
      style={{ '--event-color': event.color }}
    >
      <span className="life-event-emoji">{event.emoji}</span>
      <div className="life-event-content">
        <span className="life-event-label">{event.label}</span>
        <span className="life-event-desc">{event.description}</span>
      </div>
    </div>
  );
}
