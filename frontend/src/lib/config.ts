// Environment configuration - Frontend only (browser safe)
const env = {
  NODE_ENV: 'production',
  FRONTEND_URL: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000',
  BACKEND_URL: 'http://localhost:5000/api',
  API_TIMEOUT: 10000,
};

export default env;
