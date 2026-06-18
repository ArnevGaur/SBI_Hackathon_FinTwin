import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Send, PanelRightOpen, PanelRightClose, Sparkles, X } from 'lucide-react';
import useUserStore from '../store/useUserStore';
import useChatStore from '../store/useChatStore';
import ChatBubble from '../components/ChatBubble';
import FinTwinAvatar from '../components/FinTwinAvatar';
import LifeEventBadge from '../components/LifeEventBadge';
import { generateResponse } from '../utils/mockAI';
import { formatINR } from '../utils/financialEngine';

export default function Chat() {
  const location = useLocation();
  const user = useUserStore();
  const chat = useChatStore();
  const [input, setInput] = useState('');
  const [sidePanelOpen, setSidePanelOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const hasProcessedPrefill = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat.messages, chat.isTyping]);

  // Handle prefilled message from scenario cards
  useEffect(() => {
    const prefilled = location.state?.prefilled;
    if (prefilled && !hasProcessedPrefill.current) {
      hasProcessedPrefill.current = true;
      handleSend(prefilled);
    }
  }, [location.state]);

  const handleSend = async (messageText) => {
    const text = messageText || input.trim();
    if (!text || chat.isTyping) return;

    setInput('');
    chat.addUserMessage(text);
    chat.setTyping(true);

    const profile = user.getProfile();
    // Set defaults if no profile
    const safeProfile = {
      name: profile.name || 'User',
      age: profile.age || 30,
      income: profile.income || 80000,
      expenses: profile.expenses || 35000,
      existingEMI: profile.existingEMI || 0,
      savings: profile.savings || 500000,
      sipAmount: profile.sipAmount || 10000,
      riskAppetite: profile.riskAppetite || 'Medium',
      goals: profile.goals || [],
    };

    try {
      const response = await generateResponse(text, safeProfile);
      chat.addBotMessage(response);
    } catch (err) {
      chat.addBotMessage({
        text: 'I encountered an error processing your request. Please try again.',
        followUps: ['Show my financial health', 'What if I start a SIP?'],
      });
    }
  };

  const handleFollowUp = (text) => {
    handleSend(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-page">
      {/* Chat Header */}
      <div className="chat-header">
        <div className="chat-header-left">
          <FinTwinAvatar size={36} />
          <div>
            <h2 className="chat-header-title">Financial Twin</h2>
            <span className="chat-header-status">
              <span className="status-dot" />
              Online • Personalised to your profile
            </span>
          </div>
        </div>
        <button
          className="chat-panel-toggle"
          onClick={() => setSidePanelOpen(!sidePanelOpen)}
        >
          {sidePanelOpen ? <PanelRightClose size={20} /> : <PanelRightOpen size={20} />}
        </button>
      </div>

      <div className="chat-body">
        {/* Messages Area */}
        <div className="chat-messages">
          {chat.messages.length === 0 && (
            <div className="chat-empty">
              <div className="chat-empty-icon">
                <Sparkles size={48} />
              </div>
              <h3>Start a conversation with your Financial Twin</h3>
              <p>Ask about loans, investments, retirement, or any financial scenario</p>
              <div className="chat-empty-suggestions">
                {[
                  'What happens if I take a ₹40L home loan?',
                  'Can I retire at 55?',
                  'What if I start a ₹10,000 SIP today?',
                  'How much emergency fund do I need?',
                ].map((suggestion, i) => (
                  <button
                    key={i}
                    className="chat-empty-suggestion"
                    onClick={() => handleSend(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {chat.messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message}
              onFollowUp={handleFollowUp}
            />
          ))}

          {chat.isTyping && (
            <div className="chat-bubble-wrapper bot">
              <div className="chat-bubble-avatar">
                <FinTwinAvatar size={32} />
              </div>
              <div className="chat-bubble bot">
                <div className="typing-indicator">
                  <span /><span /><span />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Side Panel */}
        <div className={`chat-side-panel ${sidePanelOpen ? 'open' : ''}`}>
          <div className="chat-panel-header">
            <h3>Twin Profile</h3>
            <button
              className="chat-panel-close"
              onClick={() => setSidePanelOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="chat-panel-content">
            <div className="chat-panel-section">
              <h4>Financial Summary</h4>
              <div className="chat-panel-stats">
                <div className="chat-panel-stat">
                  <span className="panel-stat-label">Monthly Income</span>
                  <span className="panel-stat-value">{formatINR(user.income || 80000)}</span>
                </div>
                <div className="chat-panel-stat">
                  <span className="panel-stat-label">Monthly Expenses</span>
                  <span className="panel-stat-value">{formatINR(user.expenses || 35000)}</span>
                </div>
                <div className="chat-panel-stat">
                  <span className="panel-stat-label">Current Savings</span>
                  <span className="panel-stat-value">{formatINR(user.savings || 500000)}</span>
                </div>
                <div className="chat-panel-stat">
                  <span className="panel-stat-label">Monthly SIP</span>
                  <span className="panel-stat-value">{formatINR(user.sipAmount || 10000)}</span>
                </div>
                <div className="chat-panel-stat">
                  <span className="panel-stat-label">Risk Profile</span>
                  <span className="panel-stat-value">{user.riskAppetite || 'Medium'}</span>
                </div>
              </div>
            </div>

            {user.goals && user.goals.length > 0 && (
              <div className="chat-panel-section">
                <h4>Goals</h4>
                <div className="chat-panel-goals">
                  {user.goals.map((goal, i) => (
                    <span key={i} className="chat-panel-goal-tag">{goal}</span>
                  ))}
                </div>
              </div>
            )}

            {user.lifeEvents && user.lifeEvents.length > 0 && (
              <div className="chat-panel-section">
                <h4>Life Events</h4>
                <div className="chat-panel-events">
                  {user.lifeEvents.map((event, i) => (
                    <LifeEventBadge key={i} event={event} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Input Bar */}
      <div className="chat-input-bar">
        <div className="chat-input-wrapper">
          <input
            ref={inputRef}
            type="text"
            className="chat-input"
            placeholder="Ask your Financial Twin anything..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={chat.isTyping}
          />
          <button
            className="chat-send-btn"
            onClick={() => handleSend()}
            disabled={!input.trim() || chat.isTyping}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
