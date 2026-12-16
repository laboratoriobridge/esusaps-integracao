#!/usr/bin/env node
/**
 * Verifica os links externos do site gerado (build/), no mesmo espírito do
 * html-proofer que o `rake test` do Jekyll rodava:
 *
 * - só erro 4xx reprova o link (equivale ao `only_4xx: true`): servidor
 *   fora do ar, timeout e 5xx viram aviso, para uma instabilidade alheia não
 *   travar os PRs;
 * - os domínios de IGNORAR são os do `url_ignore` do Jekyll, mais o próprio
 *   domínio da documentação (atrás de Cloudflare, responde 403 a robôs).
 *
 * O Docusaurus já verifica os links internos no build (onBrokenLinks); este
 * script cuida só de http(s) para fora.
 *
 * Uso: node scripts/checkExternalLinks.mjs [pasta do build]
 */
import {readdir, readFile} from 'node:fs/promises';
import {join, relative} from 'node:path';

const PASTA = process.argv[2] ?? 'build';

// O url_ignore do docs/Rakefile, com a mesma semântica: o padrão pode
// aparecer em qualquer ponto da URL (por isso "github.com/" pega também
// help.github.com). Os da segunda parte são novos.
const IGNORAR = [
  /github\.com\//, // repositórios privados
  /doc\.agendamentosus\.ufsc\.br\//, // documentação interna
  /doc\.esusaps\.ufsc\.br\//, // domínio antigo da documentação
  /integracao\.esusaps\.bridge\.ufsc\.tech\//, // documentação interna
  /wiki\.bridge\.ufsc\.br\//, // interno
  /docs\.google\.com\//, // exige login (401)
  /drive\.google\.com\//, // exige login (401)
  /currentmillis\.com\//, // bloqueia robôs (403)
  /prosus\.hmg\.saude\.gov\.br/, // instável
  /docagendamento\.esusaps\.bridge\.ufsc\.tech\//, // bloqueia robôs (403)

  // Novos no Docusaurus:
  /^https?:\/\/(www\.)?github\.com\/?$/, // a raiz, sem barra, escapa do padrão acima
  /doc\.esusaps\.bridge\.ufsc\.tech\//, // esta documentação (Cloudflare, 403 a robôs)
  /esusaps\.bridge\.ufsc\.br(\/|$)/, // site do e-SUS APS (Cloudflare, 403 a robôs)
  /suporte\.esusaps\.bridge\.ufsc\.tech(\/|$)/, // suporte (Cloudflare, 403 a robôs)
  /jacc\.org\//, // editora bloqueia robôs (403)
  /ehr-services(-hmg)?\.saude\.gov\.br/, // endereço base da API da RNDS, não é página
];

const CONCORRENCIA = 8;
const TIMEOUT_MS = 20_000;
const CABECALHOS = {
  'User-Agent': 'Mozilla/5.0 (compatible; verificador-de-links)',
  Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
};

// Atributos de <a href> e <img src>, com ou sem aspas (o HTML sai minificado).
const ATRIBUTO =
  /<(a|img)\b[^>]*?\s(?:href|src)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;

async function* arquivosHtml(pasta) {
  for (const entrada of await readdir(pasta, {withFileTypes: true})) {
    const caminho = join(pasta, entrada.name);
    if (entrada.isDirectory()) yield* arquivosHtml(caminho);
    else if (entrada.name.endsWith('.html')) yield caminho;
  }
}

function normalizar(bruto) {
  const url = bruto.replace(/&amp;/g, '&').split('#')[0];
  return /^https?:\/\/[^/]+/i.test(url) ? url : null;
}

async function coletar() {
  /** @type {Map<string, Set<string>>} */
  const paginasPorUrl = new Map();
  for await (const arquivo of arquivosHtml(PASTA)) {
    const html = await readFile(arquivo, 'utf8');
    for (const m of html.matchAll(ATRIBUTO)) {
      const url = normalizar(m[2] ?? m[3] ?? m[4] ?? '');
      if (!url || IGNORAR.some((re) => re.test(url))) continue;
      if (!paginasPorUrl.has(url)) paginasPorUrl.set(url, new Set());
      paginasPorUrl.get(url).add('/' + relative(PASTA, arquivo));
    }
  }
  return paginasPorUrl;
}

async function requisitar(url, method) {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), TIMEOUT_MS);
  try {
    const resp = await fetch(url, {
      method,
      headers: CABECALHOS,
      redirect: 'follow',
      signal: controle.signal,
    });
    await resp.body?.cancel();
    return resp.status;
  } finally {
    clearTimeout(timer);
  }
}

/** @returns {Promise<{status: number|null, erro?: string}>} */
async function verificar(url) {
  try {
    // HEAD é mais leve, mas muitos servidores respondem 4xx/405 a ele: só
    // um GET confirma que o link está quebrado.
    const head = await requisitar(url, 'HEAD');
    if (head < 400) return {status: head};
    return {status: await requisitar(url, 'GET')};
  } catch (e) {
    return {status: null, erro: e?.cause?.code ?? e?.name ?? String(e)};
  }
}

async function main() {
  const paginasPorUrl = await coletar();
  const urls = [...paginasPorUrl.keys()].sort();
  console.log(`Verificando ${urls.length} links externos únicos...`);

  const quebrados = [];
  const avisos = [];
  let proximo = 0;
  async function trabalhador() {
    while (proximo < urls.length) {
      const url = urls[proximo++];
      const r = await verificar(url);
      // 429 é limite de requisições do servidor, não link quebrado.
      if (r.status !== null && r.status >= 400 && r.status < 500 && r.status !== 429) {
        quebrados.push({url, ...r});
      } else if (r.status === null || r.status >= 400) {
        avisos.push({url, ...r});
      }
    }
  }
  await Promise.all(Array.from({length: CONCORRENCIA}, trabalhador));

  const paginas = (url) => {
    const lista = [...paginasPorUrl.get(url)];
    const resto = lista.length > 3 ? ` (+${lista.length - 3})` : '';
    return lista.slice(0, 3).join(', ') + resto;
  };

  for (const a of avisos.sort((x, y) => x.url.localeCompare(y.url))) {
    console.log(`[aviso] ${a.status ?? a.erro} ${a.url}\n         em ${paginas(a.url)}`);
  }
  for (const q of quebrados.sort((x, y) => x.url.localeCompare(y.url))) {
    console.log(`[quebrado] ${q.status} ${q.url}\n         em ${paginas(q.url)}`);
  }

  console.log(
    `\n${urls.length} links externos: ${quebrados.length} quebrados (4xx), ` +
      `${avisos.length} com aviso (fora do ar, timeout, 5xx ou 429).`,
  );
  if (quebrados.length > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});
