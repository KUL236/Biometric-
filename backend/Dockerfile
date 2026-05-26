FROM node:18-alpine

WORKDIR /app

# Copy backend files
COPY backend/package*.json ./

RUN npm ci --only=production && \
    npm run build

# Copy source
COPY backend/src ./dist/src

EXPOSE 5000

CMD ["node", "dist/index.js"]
