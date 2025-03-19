
FROM rockylinux/rockylinux:9-ubi-init AS builder
WORKDIR /app

RUN dnf -y update && \
    dnf -y install dnf-plugins-core && \
    dnf -y module enable nodejs:18 && \
    dnf -y install nodejs npm && \
    dnf clean all

WORKDIR /app

COPY package*.json ./
RUN npm install


COPY . .
RUN npm run build

FROM rockylinux/rockylinux:9-ubi-init  AS runner

RUN dnf -y update && \
    dnf -y install dnf-plugins-core && \
    dnf -y module enable nodejs:18 && \
    dnf -y install nodejs && \
    dnf clean all

RUN groupadd -g 1001 nodegroup && \
    useradd -m -g nodegroup -u 1001 nodeuser
    
WORKDIR /app

ENV HOME=/home/nodeuser
ENV NODE_ENV=production

COPY package*.json ./
RUN npm install --production

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./

RUN mkdir -p /home/nodeuser/.npm /home/nodeuser/.cache && \
    chown -R nodeuser:nodegroup /app /home/nodeuser/.npm /home/nodeuser/.cache

USER nodeuser

EXPOSE 3000

CMD ["npm", "start"]
