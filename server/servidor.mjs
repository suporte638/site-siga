// ============================================================
// API do formulário de contato no container da OCI.
// O nginx serve o site e encaminha /api/contato para cá (127.0.0.1:3001).
// Sem dependências: módulo http do Node.
// ============================================================
import { createServer } from 'node:http';

import { tratarContato } from './contato.mjs';

const PORTA = Number(process.env.API_PORTA || 3001);
const MAX_BYTES = 32 * 1024;

const responder = (res, status, corpo) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(corpo));
};

createServer((req, res) => {
  if (req.url !== '/api/contato') return responder(res, 404, { ok: false, mensagem: 'Não encontrado.' });
  if (req.method !== 'POST') return responder(res, 405, { ok: false, mensagem: 'Método não permitido.' });

  let tamanho = 0;
  const partes = [];
  req.on('data', (p) => {
    tamanho += p.length;
    if (tamanho > MAX_BYTES) {
      responder(res, 413, { ok: false, mensagem: 'Mensagem muito grande.' });
      req.destroy();
    } else partes.push(p);
  });
  req.on('end', async () => {
    if (res.writableEnded) return;
    let corpo;
    try {
      corpo = JSON.parse(Buffer.concat(partes).toString('utf8') || '{}');
    } catch {
      return responder(res, 400, { ok: false, mensagem: 'Dados inválidos.' });
    }
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const r = await tratarContato(corpo, { ip, origem: String(req.headers.host || 'oci') });
    responder(res, r.status, r.corpo);
  });
}).listen(PORTA, '127.0.0.1', () => console.log(`[contato] API ouvindo em 127.0.0.1:${PORTA}`));
