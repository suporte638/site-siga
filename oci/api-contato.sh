#!/bin/sh
# Executado pelo entrypoint do nginx antes de subir o servidor:
# deixa a API do formulário rodando em segundo plano e a reinicia se cair.
(
  while true; do
    node /srv/api/servidor.mjs
    echo "[contato] API parou; reiniciando em 2 s" >&2
    sleep 2
  done
) &
