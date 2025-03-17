
FROM node:20-alpine AS builder
WORKDIR /app


COPY package*.json ./
RUN npm install


COPY . .
RUN npm run build

FROM node:20-alpine

RUN addgroup -g 1001 nodegroup && \
    adduser -D -h /home/nodeuser -G nodegroup -u 1001 nodeuser

WORKDIR /app

ENV HOME=/home/nodeuser
ENV NODE_ENV=production

COPY package*.json ./
RUN npm install --production

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./

RUN chown -R nodeuser:nodegroup /app

USER nodeuser

EXPOSE 3000

CMD ["npm", "start"]
