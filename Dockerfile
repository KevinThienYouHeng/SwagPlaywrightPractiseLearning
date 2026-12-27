FROM mcr.microsoft.com/playwright:v1.66.1-noble

WORKDIR /app

# Build tools needed by better-sqlite3 (native addon)
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci

COPY . .

CMD ["npx", "playwright", "test"]