# ============================================================
# Site SIGA na OCI: gera o site (Vite) e serve pelo nginx.
# O balanceador da OCI faz o HTTPS e encaminha para a porta 80 do container.
# A API do formulário de contato roda junto (Node), com as variáveis de /opt/siga/site/.env:
#   MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET (e opcionais CONTATO_DESTINO, SITE_URL).
# ============================================================
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
# Node só para a API do formulário de contato (/api/contato -> 127.0.0.1:3001)
RUN apk add --no-cache nodejs
ARG VERSAO=desconhecida
LABEL org.opencontainers.image.revision=$VERSAO
COPY oci/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
COPY server/contato.mjs server/servidor.mjs /srv/api/
COPY oci/api-contato.sh /docker-entrypoint.d/40-api-contato.sh
RUN mkdir -p /acme && echo "$VERSAO" > /usr/share/nginx/html/versao.txt
EXPOSE 80
