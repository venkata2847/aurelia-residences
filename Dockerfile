
FROM oven/bun:1

WORKDIR /app

COPY backend/package.json ./package.json

RUN bun install

COPY backend/ ./

ENV PORT=10000

EXPOSE 10000

CMD ["bun", "run", "start"]