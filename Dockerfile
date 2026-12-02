# Sachak Data Platform — static landing site served by nginx (non-root)

# ── Stage 1: collect site files, drop anything not meant to be served ──
FROM alpine:3.20.3 AS site
COPY . /site
RUN rm -rf /site/docker

# ── Stage 2: runtime ──
FROM nginxinc/nginx-unprivileged:1.27.5-alpine

LABEL org.opencontainers.image.title="sdp-landing-website" \
      org.opencontainers.image.description="Sachak Data Platform landing website"

# Server config (replaces the default site)
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

# Site content (read-only for the nginx user)
COPY --from=site /site /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
