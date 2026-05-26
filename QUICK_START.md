# Biometric Verification Platform

Production-ready government digital identity and biometric verification system.

## Quick Links

- [Frontend README](./frontend/README.md)
- [Backend README](./backend/README.md)
- [Deployment Guide](./DEPLOYMENT.md)

## Features

✓ Real OTP Authentication  
✓ Face Verification  
✓ WebAuthn Biometrics  
✓ Scholarship Applications  
✓ Multi-language (EN/HI)  
✓ Dark Mode  
✓ Real Sensor Integration  
✓ 3D Visualizations  

## Setup

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- npm or yarn

### Installation

```bash
# Backend
cd backend
npm install
cp .env.example .env
npm run dev

# Frontend (new terminal)
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Visit: http://localhost:3000

## Deployment

Full deployment guide available in [README.md](./README.md)

Deploy frontend to Netlify, backend to Railway/Render
