import FinTwinAvatar from './FinTwinAvatar';
import ProjectionChart from './ProjectionChart';
import ProductRecommendation from './ProductRecommendation';

function renderMarkdown(text) {
  // Simple markdown-like rendering for bold
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
    return (
      <span key={i}>
        {parts}
        {i < text.split('\n').length - 1 && <br />}
      </span>
    );
  });
}

export default function ChatBubble({ message, onFollowUp }) {
  const isUser = message.type === 'user';

  return (
    <div className={`chat-bubble-wrapper ${isUser ? 'user' : 'bot'}`}>
      {!isUser && (
        <div className="chat-bubble-avatar">
          <FinTwinAvatar size={32} />
        </div>
      )}
      <div className={`chat-bubble ${isUser ? 'user' : 'bot'}`}>
        <div className="chat-bubble-text">
          {renderMarkdown(message.text)}
        </div>

        {message.chartData && (
          <ProjectionChart
            data={message.chartData}
            type={message.chartType}
            dataKeys={message.chartKeys}
            labels={message.chartLabels}
          />
        )}

        {message.recommendation && (
          <ProductRecommendation recommendation={message.recommendation} />
        )}

        {message.followUps && message.followUps.length > 0 && (
          <div className="chat-follow-ups">
            {message.followUps.map((followUp, i) => (
              <button
                key={i}
                className="chat-follow-up-chip"
                onClick={() => onFollowUp?.(followUp)}
              >
                {followUp}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
