
# 🔗 Historical Token Price Oracle

## 🚀 Tech Stack
- Frontend: Next.js + Tailwind + Zustand
- Backend: Express.js + BullMQ + Redis + MongoDB
- Web3: Alchemy SDK

## 🧠 Features
- Query historical token price (exact or interpolated)
- Schedule job to fetch full daily price history
- Redis cache (5m TTL) + MongoDB persistence
- Interpolation logic for missing price points

## 🧪 Run Tests
```bash
cd backend
npm install --save-dev jest
npx jest utils/interpolate.test.js
```

## 🐳 Docker Compose
```bash
docker-compose up --build
```

## 📦 Deployment Ready:
- Frontend: Vercel
- Backend: Render / Railway
