// ============================================================
// Formulário "Envie uma mensagem" do site SIGA.
// Valida os dados, monta o e-mail no padrão da marca e envia pelo Microsoft Graph
// (app no Entra ID com a permissão de aplicativo Mail.Send).
// Usado pela função da Vercel (api/contato.js) e pelo container da OCI (server/servidor.mjs).
//
// Variáveis de ambiente:
//   MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET  credenciais do app (obrigatórias)
//   CONTATO_REMETENTE  caixa que envia     (padrão contato@sigagestaointegrada.com.br)
//   CONTATO_DESTINO    quem recebe (vírgula separa vários; padrão = remetente)
//   SITE_URL           endereço do site, para o logo do e-mail (padrão https://sigagestaointegrada.com.br)
// Sem dependências: só fetch nativo (Node 18+).
// ============================================================

const EMAIL_SIGA = 'contato@sigagestaointegrada.com.br';

const cfg = () => ({
  tenantId: process.env.MS_TENANT_ID || '',
  clientId: process.env.MS_CLIENT_ID || '',
  clientSecret: process.env.MS_CLIENT_SECRET || '',
  remetente: process.env.CONTATO_REMETENTE || EMAIL_SIGA,
  destino: (process.env.CONTATO_DESTINO || process.env.CONTATO_REMETENTE || EMAIL_SIGA)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  siteUrl: (process.env.SITE_URL || 'https://sigagestaointegrada.com.br').replace(/\/+$/, ''),
});

// ---------- validação ----------

const LIMITES = { nome: 80, sobrenome: 80, email: 160, telefone: 30, mensagem: 4000 };
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

const limpar = (v, max) =>
  String(v ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);

/** @returns {{ ok: true, dados: object } | { ok: false, erro: string, robo?: boolean }} */
export function validar(corpo) {
  const b = corpo && typeof corpo === 'object' ? corpo : {};
  // Campo isca invisível: pessoas não preenchem, robôs sim.
  if (limpar(b.empresa_site, 200)) return { ok: false, robo: true, erro: 'Mensagem recusada.' };

  const dados = {
    nome: limpar(b.nome, LIMITES.nome).replace(/\s+/g, ' '),
    sobrenome: limpar(b.sobrenome, LIMITES.sobrenome).replace(/\s+/g, ' '),
    email: limpar(b.email, LIMITES.email).toLowerCase(),
    telefone: limpar(b.telefone, LIMITES.telefone),
    mensagem: limpar(b.mensagem, LIMITES.mensagem).replace(/\r\n?/g, '\n'),
  };
  if (!dados.nome) return { ok: false, erro: 'Informe seu nome.' };
  if (!EMAIL_RE.test(dados.email)) return { ok: false, erro: 'Informe um e-mail válido.' };
  if (dados.telefone.replace(/\D/g, '').length < 10) return { ok: false, erro: 'Informe um telefone com DDD.' };
  if (dados.mensagem.length < 3) return { ok: false, erro: 'Escreva sua mensagem.' };
  return { ok: true, dados };
}

// ---------- e-mail ----------

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const dataHora = (d) =>
  new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);

/** Monta assunto, HTML e texto puro do e-mail que chega ao SIGA. */
export function montarEmail(d, { siteUrl = cfg().siteUrl, origem = '', agora = new Date() } = {}) {
  const nomeCompleto = `${d.nome} ${d.sobrenome}`.trim();
  const quando = dataHora(agora);
  const fone = d.telefone.replace(/\D/g, '');
  const foneBR = fone.length >= 12 ? fone : `55${fone}`;
  const assunto = `Novo contato pelo site SIGA: ${nomeCompleto}`;

  const linha = (rotulo, valor, ultima = false) => `
              <tr>
                <td style="padding:14px 0;${ultima ? '' : 'border-bottom:1px solid #e8ecf2;'}width:120px;vertical-align:top;font-size:12px;line-height:18px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#5e6a7c;">${rotulo}</td>
                <td style="padding:14px 0;${ultima ? '' : 'border-bottom:1px solid #e8ecf2;'}vertical-align:top;font-size:15px;line-height:22px;color:#13233d;">${valor}</td>
              </tr>`;

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(assunto)}</title>
</head>
<body style="margin:0;padding:0;background:#f4f6f9;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(nomeCompleto)} enviou uma mensagem pelo site do SIGA.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f4f6f9;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">

        <tr>
          <td style="background:#0d1a2e;border-radius:14px 14px 0 0;padding:28px 36px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
              <tr>
                <td style="vertical-align:middle;">
                  <img src="${esc(siteUrl)}/email/siga-logo.png" width="120" height="40" alt="SIGA · Gestão Integrada" style="display:block;border:0;outline:none;width:120px;height:auto;color:#ffffff;font-size:20px;font-weight:700;">
                </td>
                <td align="right" style="vertical-align:middle;font-size:12px;line-height:18px;color:#7fb0f5;letter-spacing:.8px;text-transform:uppercase;font-weight:600;">
                  Contato pelo site
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr><td style="height:4px;line-height:4px;font-size:0;background:#1f5fc4;">&nbsp;</td></tr>

        <tr>
          <td style="background:#ffffff;padding:36px 36px 8px;">
            <p style="margin:0 0 6px;font-size:13px;line-height:20px;color:#5e6a7c;">${esc(quando)} (horário de Brasília)</p>
            <h1 style="margin:0 0 10px;font-size:22px;line-height:30px;font-weight:700;color:#13233d;">Nova mensagem de ${esc(nomeCompleto)}</h1>
            <p style="margin:0;font-size:15px;line-height:24px;color:#3e4b5e;">Uma pessoa preencheu o formulário <strong>Envie uma mensagem</strong> no site do SIGA. Os dados estão abaixo; para responder, use o botão ou responda este e-mail.</p>
          </td>
        </tr>

        <tr>
          <td style="background:#ffffff;padding:20px 36px 4px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">${linha('Nome', esc(nomeCompleto))}${linha(
              'E-mail',
              `<a href="mailto:${esc(d.email)}" style="color:#1f5fc4;text-decoration:none;">${esc(d.email)}</a>`,
            )}${linha(
              'Telefone',
              `<a href="tel:+${esc(foneBR)}" style="color:#13233d;text-decoration:none;">${esc(d.telefone)}</a>`,
              true,
            )}
            </table>
          </td>
        </tr>

        <tr>
          <td style="background:#ffffff;padding:20px 36px 8px;">
            <p style="margin:0 0 10px;font-size:12px;line-height:18px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#5e6a7c;">Mensagem</p>
            <div style="background:#f4f6f9;border-left:4px solid #1f5fc4;border-radius:0 10px 10px 0;padding:18px 20px;font-size:15px;line-height:24px;color:#13233d;white-space:pre-wrap;word-break:break-word;">${esc(d.mensagem)}</div>
          </td>
        </tr>

        <tr>
          <td style="background:#ffffff;padding:24px 36px 36px;border-radius:0 0 14px 14px;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
              <tr>
                <td style="border-radius:999px;background:#1f5fc4;">
                  <a href="mailto:${esc(d.email)}?subject=${encodeURIComponent('Re: Contato SIGA')}" style="display:inline-block;padding:13px 26px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;">Responder por e-mail</a>
                </td>
                <td style="width:10px;">&nbsp;</td>
                <td style="border-radius:999px;border:1px solid #0d794f;">
                  <a href="https://wa.me/${esc(foneBR)}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:600;color:#0d794f;text-decoration:none;border-radius:999px;">Chamar no WhatsApp</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding:24px 36px 0;text-align:center;font-size:12px;line-height:19px;color:#5e6a7c;">
            <strong style="color:#13233d;">SIGA · Gestão Integrada</strong><br>
            Gestão de filas, ASO e agendamento integrada ao SOC<br>
            <a href="${esc(siteUrl)}" style="color:#1f5fc4;text-decoration:none;">${esc(siteUrl.replace(/^https?:\/\//, ''))}</a> · <a href="mailto:${EMAIL_SIGA}" style="color:#1f5fc4;text-decoration:none;">${EMAIL_SIGA}</a>
            <p style="margin:14px 0 0;font-size:11px;line-height:17px;color:#8a94a6;">Mensagem automática gerada pelo formulário de contato do site${origem ? ` (${esc(origem)})` : ''}.</p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  const texto = [
    `Nova mensagem pelo site do SIGA (${quando})`,
    '',
    `Nome: ${nomeCompleto}`,
    `E-mail: ${d.email}`,
    `Telefone: ${d.telefone}`,
    '',
    'Mensagem:',
    d.mensagem,
  ].join('\n');

  return { assunto, html, texto, nomeCompleto };
}

// ---------- Microsoft Graph ----------

let tokenCache = { valor: '', expira: 0 };

async function tokenGraph(c) {
  if (tokenCache.valor && Date.now() < tokenCache.expira) return tokenCache.valor;
  const resp = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(c.tenantId)}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: c.clientId,
      client_secret: c.clientSecret,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials',
    }),
    signal: AbortSignal.timeout(15000),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data.access_token) {
    throw new Error(`Graph: falha no token (${resp.status}): ${data.error_description || data.error || 'sem detalhes'}`);
  }
  tokenCache = { valor: data.access_token, expira: Date.now() + (Number(data.expires_in || 3600) - 300) * 1000 };
  return tokenCache.valor;
}

/** Envia o e-mail montado. `destino` sobrescreve CONTATO_DESTINO (usado nos testes). */
export async function enviarEmail({ assunto, html, nomeCompleto }, dados, { destino } = {}) {
  const c = cfg();
  if (!c.tenantId || !c.clientId || !c.clientSecret) {
    throw new Error('Envio de e-mail não configurado (MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET).');
  }
  const para = destino ? [destino].flat() : c.destino;
  const token = await tokenGraph(c);
  const resp = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(c.remetente)}/sendMail`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: {
        subject: assunto,
        body: { contentType: 'HTML', content: html },
        from: { emailAddress: { address: c.remetente, name: 'Site SIGA' } },
        toRecipients: para.map((address) => ({ emailAddress: { address } })),
        replyTo: [{ emailAddress: { address: dados.email, name: nomeCompleto } }],
      },
      saveToSentItems: false,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (resp.status !== 202) {
    if (resp.status === 401) tokenCache = { valor: '', expira: 0 };
    const t = await resp.text().catch(() => '');
    throw new Error(`Graph: falha no envio (${resp.status}): ${t.slice(0, 300)}`);
  }
}

// ---------- limite por IP (memória do processo) ----------

const JANELA_MS = 10 * 60 * 1000;
const MAX_POR_JANELA = 5;
const acessos = new Map();

function excedeuLimite(ip) {
  const agora = Date.now();
  const lista = (acessos.get(ip) || []).filter((t) => agora - t < JANELA_MS);
  lista.push(agora);
  acessos.set(ip, lista);
  if (acessos.size > 5000) acessos.clear();
  return lista.length > MAX_POR_JANELA;
}

/**
 * Trata um POST do formulário. Independente de framework.
 * @returns {Promise<{ status: number, corpo: { ok: boolean, mensagem: string } }>}
 */
export async function tratarContato(corpo, { ip = '', origem = '' } = {}) {
  if (ip && excedeuLimite(ip)) {
    return { status: 429, corpo: { ok: false, mensagem: 'Muitas mensagens em pouco tempo. Tente de novo em alguns minutos.' } };
  }
  const v = validar(corpo);
  if (!v.ok) {
    // Robô: responde como sucesso para não dar pistas, mas não envia nada.
    if (v.robo) return { status: 200, corpo: { ok: true, mensagem: 'Mensagem enviada.' } };
    return { status: 400, corpo: { ok: false, mensagem: v.erro } };
  }
  try {
    const email = montarEmail(v.dados, { origem });
    await enviarEmail(email, v.dados);
    return { status: 200, corpo: { ok: true, mensagem: 'Mensagem enviada! Em breve entraremos em contato.' } };
  } catch (err) {
    console.error('[contato]', err instanceof Error ? err.message : err);
    return {
      status: 502,
      corpo: { ok: false, mensagem: 'Não foi possível enviar agora. Tente novamente ou escreva para ' + EMAIL_SIGA + '.' },
    };
  }
}
