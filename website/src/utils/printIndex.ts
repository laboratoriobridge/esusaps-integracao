// `import type` é apagado na build do client (nunca puxa scripts/contentGraph.ts,
// que usa `fs`/`path` — só existe em Node). O dado em si chega pelo
// print-index-plugin (src/plugins/printIndex), via useGlobalData.
import type {PrintNode} from '../../scripts/contentGraph';

export type {PrintNode};

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, '') || '/';
}

/**
 * Converte o pathname do browser (que inclui o baseUrl da versão, ex.
 * `/6.0/Atual/docs/pec/`) para o formato dos `url` do índice de impressão,
 * que scripts/contentGraph.ts calcula relativo à raiz do site (`/docs/pec`),
 * sem saber em qual prefixo o build vai ser publicado.
 *
 * Sem isso, `findPrintNodeByUrl` só funciona no `npm run start` local
 * (baseUrl `/`): em produção a página atual nunca era encontrada e a opção
 * "Imprimir esta página e subpáginas" sumia do menu.
 */
export function stripBaseUrl(pathname: string, baseUrl: string): string {
  if (baseUrl === '/' || !pathname.startsWith(baseUrl)) return pathname;
  return `/${pathname.slice(baseUrl.length)}`;
}

export function findPrintNodeByUrl(nodes: PrintNode[], url: string): PrintNode | undefined {
  const target = normalizeUrl(url);
  for (const node of nodes) {
    if (normalizeUrl(node.url) === target) return node;
    const found = findPrintNodeByUrl(node.children, url);
    if (found) return found;
  }
  return undefined;
}

export interface PrintTarget {
  // URL pronta pra carregar no browser, já com o baseUrl da versão (ver
  // `withBaseUrl` nos chamadores) — diferente de `PrintNode.url`, que é
  // relativa à raiz do site.
  url: string;
  title: string;
}

export function flattenPrintNode(node: PrintNode): PrintNode[] {
  return [node, ...node.children.flatMap(flattenPrintNode)];
}

export function buildNodeIndex(nodes: PrintNode[]): Map<string, PrintNode> {
  const map = new Map<string, PrintNode>();
  function visit(node: PrintNode) {
    map.set(node.id, node);
    node.children.forEach(visit);
  }
  nodes.forEach(visit);
  return map;
}

export function collectSubtreeIds(node: PrintNode): string[] {
  return [node.id, ...node.children.flatMap(collectSubtreeIds)];
}
