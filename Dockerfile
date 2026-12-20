# ==============================
# INSTALL DEPENDENCIES
# ==============================

FROM node:26-slim AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --no-audit --no-fund


# ==============================
# BUILD STANDALONE OUTPUT
# ==============================
FROM node:26-slim AS builder

WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build


# ==============================
# RUN APPLICATION
# ==============================
FROM node:26-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=2328
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=builder --chown=node:node /app/public ./public

RUN mkdir -p .next && chown node:node .next

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node

EXPOSE 2328

CMD ["node", "server.js"]