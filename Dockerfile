# ============================================================
# Site SIGA na OCI: gera o site (Vite) e serve pelo nginx.
# O balanceador da OCI faz o HTTPS e encaminha para a porta 80 do container.
# ============================================================
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
ARG VERSAO=desconhecida
LABEL org.opencontainers.image.revision=$VERSAO
COPY oci/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
RUN mkdir -p /acme && echo "$VERSAO" > /usr/share/nginx/html/versao.txt
EXPOSE 80
