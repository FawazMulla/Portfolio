FROM node:20-bookworm-slim
WORKDIR /app
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json* ./
RUN --mount=type=cache,target=/root/.npm npm install
COPY . .
RUN mkdir -p /app/.home && chown -R node:node /app
USER node
EXPOSE 3000
CMD ["sh", "-c", "npm install && ./node_modules/.bin/next dev --hostname 0.0.0.0 -p 3000"]
