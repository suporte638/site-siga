// Função da Vercel: POST /api/contato (formulário "Envie uma mensagem").
// A lógica fica em server/contato.mjs, compartilhada com o container da OCI.
import { tratarContato } from '../server/contato.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, mensagem: 'Método não permitido.' });
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const { status, corpo } = await tratarContato(req.body, { ip, origem: req.headers.host || 'vercel' });
  return res.status(status).json(corpo);
}
