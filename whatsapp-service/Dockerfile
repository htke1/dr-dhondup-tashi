# Multi-stage production build for WhatsApp Notification Microservice
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json tsconfig.json ./
RUN npm ci

COPY src ./src
RUN npm run build

# Production runtime image
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001

COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/dist ./dist

# Create persistent session folder
RUN mkdir -p /app/auth_info_baileys

EXPOSE 3001

VOLUME ["/app/auth_info_baileys"]

CMD ["node", "dist/index.js"]

