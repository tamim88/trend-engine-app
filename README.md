# Trend-to-Market Engine (Multi-Agent MERN Stack)

The **Trend-to-Market Engine** is an intelligent commerce dashboard designed to automate the lifecycle of spotting trends, calculating international logistics, and presenting retail-ready products. It employs a "Squad" of specialized agents to handle specific domains of the supply chain.

## 🤖 The Squad: Multi-Agent Architecture

### 1. Trend Hunter Agent 🕵️‍♂️ (Backend Service)
*   **Role**: Sourcing & discovery.
*   **function**: Scours global marketplaces (simulated via **Trend Hunter Service**) to identify high-potential "Hot" gadgets.
*   **Automation**: Runs a **daily cron job** (`node-cron`) at midnight to fetch fresh products and update the catalog (`products.json`).
*   **Manual Override**: Can be triggered instantly via API (`POST /api/trends/refresh`).

### 2. Logistics Agent 📦 (Express Logic)
*   **Role**: Cross-border pricing & profitability.
*   **Function**: Enriches raw product data with precise landed cost calculations for the Canadian market.
*   **Logic**:
    *   **Currency Conversion**: CNY → CAD (Fixed 0.19 rate).
    *   **Duty Calculation**: Applies a **13%** import duty.
        *   $$Duty = BaseCost_{CAD} \times 0.13$$
    *   **Profit Margin**: Targets a **40% Gross Margin**.
        *   $$SellingPrice = \frac{BaseCost_{CAD} + Duty}{1 - 0.40}$$

### 3. Localization Agent 🇨🇦 (React Dashboard)
*   **Role**: Presentation & decision support.
*   **Function**: A premium, dark-mode dashboard (Vite + React) that displays the final "Market-Ready" product cards.
*   **UX**: Real-time breakdown of costs and projected profit in CAD.

---

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm

### Installation
Clone the repository and install dependencies for both Client and Server workspaces:

```bash
npm install
```

### Running the Engine
Start both the Backend (Port 3000) and Frontend (Port 5173+) concurrently:

```bash
npm start
```

*   **Dashboard**: [http://localhost:5173](http://localhost:5173) (or next available port)
*   **API**: [http://localhost:3000](http://localhost:3000)

## 🎮 Testing the Agents

### Trigger Trend Hunter
To force a search for new trends without waiting for the daily cron job:

```powershell
# PowerShell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/trends/refresh
```

```bash
# Curl
curl -X POST http://localhost:3000/api/trends/refresh
```

Refesh your dashboard to see the new gadget discoveries!

---
*Built with MERN Stack (MongoDB*, Express, React, Node) & Agentic Logic.*
*(*Note: JSON used as lightweight DB)*
