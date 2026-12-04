# syntax=docker/dockerfile:1

# ---------- Stage 1: build ----------
FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# Biến VITE_* được nhúng vào bundle lúc build, nên phải truyền qua build args
ARG VITE_API_BASE_URL=/api
ARG VITE_USE_MOCK=false
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_USE_MOCK=$VITE_USE_MOCK

RUN npm run build

# ---------- Stage 2: serve ----------
FROM nginx:1.28-alpine AS runtime

# Template được envsubst lúc container khởi động (/etc/nginx/templates -> conf.d)
COPY deploy/nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

# Backend mà nginx proxy /api tới; resolver mặc định là DNS nội bộ của Docker
ENV API_UPSTREAM=http://backend:8080 \
    NGINX_RESOLVER=127.0.0.11

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1
