FROM node:24-alpine AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund

FROM node:24-alpine
WORKDIR /app
COPY --from=dependencies /app/node_modules/ical.js ./node_modules/ical.js
COPY package.json ./
COPY src/calendar.ts ./src/
COPY feed/*.ts ./feed/
USER node
EXPOSE 8080
CMD ["node", "feed/server.ts"]
