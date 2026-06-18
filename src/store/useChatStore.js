import { create } from 'zustand';

const useChatStore = create((set, get) => ({
  // Current session messages
  messages: [],
  isTyping: false,

  // Chat sessions history
  sessions: [
    {
      id: 'session-1',
      title: 'Home Loan Analysis',
      preview: 'What happens if I take a ₹40L home loan?',
      timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
      messageCount: 4,
    },
    {
      id: 'session-2',
      title: 'Retirement Planning',
      preview: 'Can I retire at 55 with my current savings?',
      timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
      messageCount: 6,
    },
    {
      id: 'session-3',
      title: 'SIP Growth Projection',
      preview: 'Show me 20-year SIP projection at ₹15,000/month',
      timestamp: new Date(Date.now() - 86400000 * 7).toISOString(),
      messageCount: 3,
    },
  ],

  // Actions
  addUserMessage: (text) => {
    const message = {
      id: `msg-${Date.now()}`,
      type: 'user',
      text,
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      messages: [...state.messages, message],
    }));
  },

  addBotMessage: (response) => {
    const message = {
      id: `msg-${Date.now()}`,
      type: 'bot',
      text: response.text,
      chartData: response.chartData,
      chartType: response.chartType,
      chartKeys: response.chartKeys,
      chartLabels: response.chartLabels,
      recommendation: response.recommendation,
      followUps: response.followUps,
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      messages: [...state.messages, message],
      isTyping: false,
    }));
  },

  setTyping: (isTyping) => set({ isTyping }),

  clearMessages: () => set({ messages: [], isTyping: false }),

  startNewSession: () => {
    const state = get();
    if (state.messages.length > 0) {
      const firstMsg = state.messages.find(m => m.type === 'user');
      const newSession = {
        id: `session-${Date.now()}`,
        title: firstMsg ? firstMsg.text.slice(0, 30) + '...' : 'New Session',
        preview: firstMsg?.text || 'New conversation',
        timestamp: new Date().toISOString(),
        messageCount: state.messages.length,
      };
      set((state) => ({
        sessions: [newSession, ...state.sessions],
        messages: [],
        isTyping: false,
      }));
    } else {
      set({ messages: [], isTyping: false });
    }
  },
}));

export default useChatStore;
