# 🚀 Crypto Crash Game

A **real-time multiplayer crash betting game** where players place bets in USD using **BTC** or **ETH** and try to cash out before the multiplier crashes. Built with **React**, **Node.js**, **Socket.io**, and **Chart.js**.

---

## 🎯 Features

- 🕹 Real-time multiplayer crash game  
- 💱 USD → Crypto conversion (BTC/ETH)  
- ⚡ Live multiplier updates  
- 🔐 Provably Fair crash algorithm  
- 📊 Multiplier growth chart  
- 🚀 Animated rocket displaying multiplier  
- 💸 Cash out anytime before crash  

---

## 🗂 Project Structure

- crypto-crashgame/
  - frontend/   → React app
  - backend/    → Node.js + Express + MongoDB API
  - README.md   → Project documentation


---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, HTML, CSS, Bootstrap |
| Backend | Node.js, Express, MongoDB |
| Realtime | Socket.IO |
| Charts | Chart.js |
| State Management | React `useState`, `useEffect` |

---

## 🏗 Components (Frontend)

- **CrashGame** – Main game logic & real-time updates  
- **Rocket** – Animated rocket for multiplier  
- **MultiplierDisplay** – Shows current multiplier  
- **CrashChart** – Multiplier growth chart  
- **BetPanel** – Place bets in USD with BTC/ETH  
- **CashoutButton** – Cash out before crash  

---

## 💾 Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/pradeepafsd/crypto-crashgame.git
cd crypto-crashgame
```

### 2️⃣ Setup Backend
```bash
cd crashgame-be
npm install
```

Create a .env file in backend:
```env
MONGO_URI=<your_mongodb_connection>
CRYPTO_API_URL=<crypto_api_endpoint>
```

Start backend server:
```bash
npm start
```

### 3️⃣ Setup Frontend
```bash
cd crashgame-fe
npm install
```

Create a .env file in frontend:
```env
REACT_APP_API_URL=<backend_api_url>
```

Start frontend server:
```bash
npm start
```
---

## 🔌 API Endpoints (Backend)
Place a Bet

POST /api/bet
```json
{
  "playerId": "abc123",
  "usdAmount": 10,
  "cryptoType": "BTC"
}
```

Response
```json
{
  "message": "Bet placed successfully"
}
```

Cashout

POST /api/cashout
```json
{
  "playerId": "abc123"
}
```

Response
```json
{
  "playerId": "abc123",
  "usdValue": 61.1,
  "multiplier": 6.11
}
```
---

## 📡 WebSocket Events

| Event Name          | Payload Example                                           |
|--------------------|-----------------------------------------------------------|
| **roundStart**      | `{ "roundId": "timestamp", "crashPoint": 3.25 }`        |
| **multiplierUpdate**| `{ "multiplier": 2.45 }`                                 |
| **roundCrash**      | `{ crashPoint, totalBets, totalCashouts, allBets, allCashouts }` |
| **playerCashout**   | `{ playerId, cryptoAmount, multiplier, usdValue }`       |

---

## 🛡 Provably Fair Algorithm

Crash points are deterministically generated with SHA-256 to ensure fair gameplay:
```js
function generateCrashPoint(seed, roundId) {
  const hash = crypto.createHash("sha256").update(seed + roundId).digest("hex");
  const h = BigInt("0x" + hash.slice(0, 13));
  const e = BigInt(2) ** BigInt(52);
  if (h === BigInt(0)) return 1.0;
  return Math.min(120, Number((e * 100n) / (e - h)) / 100);
}
```
Server cannot manipulate results
Crash point capped at 120x

---

## 💱 USD → Crypto Conversion
cryptoAmount = usdAmount / cryptoPrice

Example: BTC = $50,000, bet $10 → 0.0002 BTC

---

## 🧠 Game Flow
1. Generate crash point
2. Accept player bets (10 seconds)
3. Start multiplier animation
4. Players cash out before crash
5. Round ends at crash point
6. Skip round if no bets

---

## 📄 License

MIT License © Pradeepa
