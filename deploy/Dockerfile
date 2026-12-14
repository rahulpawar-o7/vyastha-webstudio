# Vyastha WebStudio: build the static site, then serve it with the zero-dependency Node server.
FROM node:22-alpine AS build
WORKDIR /app
COPY . .
# SITE_URL / CONTACT_EMAIL / WHATSAPP_NUMBER are baked into the pages at build time.
ARG SITE_URL=https://webstudio.vyastha.in
ARG CONTACT_EMAIL=vyastha.official@gmail.com
ARG WHATSAPP_NUMBER=919826880544
ENV NODE_ENV=production SITE_URL=$SITE_URL CONTACT_EMAIL=$CONTACT_EMAIL WHATSAPP_NUMBER=$WHATSAPP_NUMBER
RUN npm test && npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0 DATA_DIR=/data TRUST_PROXY=1
COPY --from=build /app/dist ./dist
COPY --from=build /app/server ./server
COPY --from=build /app/data ./data
COPY --from=build /app/site.config.js /app/package.json ./
RUN mkdir -p /data && chown node:node /data
USER node
VOLUME ["/data"]
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1
CMD ["node", "server/server.js"]
