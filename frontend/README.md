# Biometric Verification Frontend

## Setup

```bash
npm install
npm run dev
```

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Build

```bash
npm run build
npm start
```

## Features

- Real OTP login
- Face verification
- Scholarship applications
- Dark/Light mode
- Multi-language support
- 3D visualizations
- Mobile-optimized

## Deployment to Netlify

1. Push to GitHub
2. Connect Netlify
3. Build settings:
   - Command: `npm run build`
   - Publish: `.next`
4. Add env var: `NEXT_PUBLIC_API_URL`
