FROM oven/bun:1.3.13-alpine AS bun-runtime

FROM node:24-alpine AS builder
WORKDIR /usr/src/app

COPY --from=bun-runtime /usr/local/bin/bun /usr/local/bin/bun
COPY bun.lock package.json ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

FROM nginx:1.30.6-alpine
RUN rm /etc/nginx/conf.d/default.conf \
 && mkdir -p /var/cache/nginx /var/run \
 && chown -R 1001:0 /var/cache/nginx /var/run /tmp /usr/share/nginx/html

COPY --from=builder --chown=1001:0 /usr/src/app/out /usr/share/nginx/html
COPY --chown=1001:0 nginx.conf /etc/nginx/nginx.conf

USER 1001
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
