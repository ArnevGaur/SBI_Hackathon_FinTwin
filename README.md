<p align="center">
  <img src="https://img.shields.io/badge/YONO-SBI-1A3C7A?style=for-the-badge&logoColor=white" alt="YONO SBI" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License" />
</p>

<h1 align="center">
  <br/>
  🏦 FinTwin — Your Financial Digital Twin
  <br/>
  <sub>Powered by YONO SBI</sub>
</h1>

<p align="center">
  <strong>FinTwin</strong> builds a living digital replica of a customer's financial life from their profile data. Customers chat with their "Financial Twin" to simulate future scenarios, detect life events, and receive grounded product recommendations — all designed for the <strong>YONO SBI</strong> ecosystem.
</p>

<p align="center">
  <em>"What happens to my savings if I take a ₹40L home loan at 35?"</em><br/>
  → FinTwin responds with personalised projections, EMI impact, retirement corpus delta, and a relevant SBI product recommendation.
</p>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🧠 **Financial Twin Chat** | Natural-language chat interface with context-aware AI responses, inline charts, and follow-up suggestions |
| 📊 **Scenario Simulation** | Standalone calculator to model SIP growth, loan EMI impact, and wealth projections over 10–40 years |
| 🎯 **Life Event Detection** | Automatically infers life stages (Home Purchase Intent, Pre-Retirement, Active Investor, etc.) from profile data |
| 💡 **SBI Product Recommendations** | Grounded, contextual product suggestions (MaxGain Home Loan, SBI Bluechip Fund, etc.) based on user queries |
| 📈 **Real Financial Math** | SIP compounding, EMI calculations, retirement corpus (25x rule), and Monte Carlo simulations — no hallucinations |
| 🏦 **YONO SBI Design Language** | Authentic SBI Blue palette, card-based layouts, and professional banking aesthetic |

---

## 🖥️ Pages

### 1. Landing Page (`/`)
Hero section with the core value proposition, feature cards, live stats, and a floating chat mockup demonstrating the FinTwin experience.

### 2. Profile Setup (`/setup`)
3-step wizard to capture the user's financial profile:
- **Step 1** — Basic Info: Name, age, city, employment type, monthly income
- **Step 2** — Financial Snapshot: Expenses, EMIs, savings, SIP amount, risk appetite
- **Step 3** — Life Goals: Multi-select from Home Purchase, Retirement, Child Education, Marriage, Emergency Fund, Wealth Creation

### 3. Dashboard (`/dashboard`)
Split-panel layout with:
- **Sidebar** — Profile summary with financial stats, detected life events, and quick-action buttons
- **Main Area** — Welcome banner, scenario cards (clickable pre-built prompts), and recent simulation history

### 4. Chat (`/chat`)
The core FinTwin experience:
- Chat bubbles with user/bot messages and FinTwin avatar
- Typing indicator animation (1.5s delay for realism)
- Inline **Recharts** charts inside bot responses (Line & Bar)
- SBI product recommendation cards embedded in responses
- Follow-up suggestion chips
- Collapsible side panel showing the user's Twin Profile

### 5. Scenario Simulator (`/simulate`)
Standalone financial modelling tool:
- Input fields for SIP amount and loan amount
- Year slider (10–40 years)
- Calculates and displays: EMI, corpus with/without loan, total interest, cashflow impact
- Three interactive charts: Corpus projection, cashflow breakdown, SIP growth

---

## 🧮 Financial Engine

All calculations are performed client-side with real financial formulas:

```
SIP Future Value    = P × [((1+r)^n − 1) / r] × (1+r)
Loan EMI            = P × r × (1+r)^n / ((1+r)^n − 1)
Retirement Corpus   = Monthly Expense × 12 × 25  (25x rule, inflation-adjusted)
Emergency Fund      = Monthly Expense × 6
Monte Carlo         = 100 iterations with ±2% variance on return rate
```

All currency values are displayed in **₹ with Indian number formatting** (`toLocaleString('en-IN')`).

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18 + Vite 8 |
| **Styling** | Vanilla CSS (custom YONO SBI design system) |
| **State Management** | Zustand |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Routing** | React Router v7 |
| **HTTP** | Axios (ready for backend integration) |

> **No backend required** — all API calls are mocked with realistic fake data and `setTimeout` delays.

---

## 📁 Project Structure

```
src/
├── pages/
│   ├── Landing.jsx          # Hero + features + CTA
│   ├── Setup.jsx            # 3-step profile wizard
│   ├── Dashboard.jsx        # Main dashboard with sidebar
│   ├── Chat.jsx             # Financial Twin chat interface
│   └── Simulate.jsx         # Standalone scenario simulator
├── components/
│   ├── Navbar.jsx           # Top navigation (desktop + mobile)
│   ├── ChatBubble.jsx       # Chat message with charts & recommendations
│   ├── FinTwinAvatar.jsx    # Circular avatar component
│   ├── ScenarioCard.jsx     # Clickable scenario prompt card
│   ├── ProductRecommendation.jsx  # SBI product banner
│   ├── ProjectionChart.jsx  # Recharts wrapper (Line & Bar)
│   ├── LifeEventBadge.jsx   # Detected life event display
│   └── StepWizard.jsx       # Progress indicator for setup
├── utils/
│   ├── financialEngine.js   # SIP, EMI, corpus, Monte Carlo calculations
│   ├── mockAI.js            # Pattern-matching AI response generator
│   └── lifeEventDetector.js # Profile-based life event inference
├── store/
│   ├── useUserStore.js      # Zustand: profile, goals, life events
│   └── useChatStore.js      # Zustand: chat history & sessions
├── App.jsx                  # Root component with routing
├── main.jsx                 # Entry point
└── index.css                # Complete YONO SBI design system
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/fintwin-yono-sbi.git
cd fintwin-yono-sbi

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173/**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎨 Design System — YONO SBI

The UI follows the authentic **State Bank of India** brand identity:

| Token | Value | Usage |
|-------|-------|-------|
| `--sbi-blue` | `#1A3C7A` | Primary brand blue — navbar, buttons, headings |
| `--sbi-blue-light` | `#2B5EA7` | Secondary blue — gradients, hover states |
| `--sbi-blue-vivid` | `#00B5EF` | Accent cerulean — highlights, icons, links |
| `--sbi-blue-deep` | `#0E2954` | Deep navy — hero backgrounds, CTA cards |
| `--yono-green` | `#10B981` | Success states, positive metrics |
| `--yono-red` | `#EF4444` | Warning states, negative metrics |

### Design Principles
- **Card-based layouts** for clear information hierarchy
- **Blue gradient headers** evoking trust and stability
- **Generous whitespace** for a clean, premium banking feel
- **Mobile-responsive** down to 375px width
- **Smooth transitions** and micro-animations throughout

---

## 🤖 Mock AI Logic

The chat responds to keywords using pattern matching:

| Keywords | Response |
|----------|----------|
| `home loan`, `housing`, `property` | EMI calculation, corpus impact chart, SBI MaxGain recommendation |
| `retire`, `retirement`, `pension` | Corpus needed vs projected, gap analysis, SBI Retirement Fund |
| `education`, `child`, `college` | Education fund projection, SBI Education Loan |
| `sip`, `invest`, `mutual fund` | SIP growth chart, SBI Bluechip Fund |
| `emergency`, `safety net` | Emergency fund analysis, SBI Liquid Fund |
| Default | Financial health snapshot with cashflow breakdown |

Each response includes: formatted text with ₹ figures, optional chart data, an SBI product recommendation card, and 3 follow-up suggestions.

---

## 📋 Life Event Detection

Events are inferred from the user's profile at setup:

| Condition | Detected Event |
|-----------|---------------|
| Age < 30, no EMIs, savings rate > 30% | 🚀 Early Wealth Builder |
| Goals include "Home Purchase" | 🏠 Home Purchase Intent |
| Goals include "Child Education" | 👶 Planning for Family |
| Age > 45, goals include "Retirement" | 🎯 Pre-Retirement Phase |
| SIP > 0 | 📈 Active Investor |
| Savings rate > 40% | 💰 High Saver |
| Existing EMIs > 0 | 📋 Debt Conscious |
| Goals include "Wealth Creation" | ✨ Wealth Creator |

---

## 🔮 Future Roadmap

- [ ] Backend integration with real SBI APIs
- [ ] Transaction history analysis for automated twin generation
- [ ] Voice-based interaction with FinTwin
- [ ] Multi-language support (Hindi, Tamil, Telugu, etc.)
- [ ] Push notifications for financial milestones
- [ ] Integration with SBI Mutual Fund and SBI Life platforms
- [ ] Advanced Monte Carlo with market regime detection

---

## 📄 License

This project is built for the **SBI Hackathon** and is intended for demonstration purposes.

---

<p align="center">
  <strong>Built with ❤️ for the YONO SBI Ecosystem</strong><br/>
  <sub>FinTwin — Simulate. Plan. Prosper.</sub>
</p>
