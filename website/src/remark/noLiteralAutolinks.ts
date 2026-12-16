import type {Root, Link, Parent} from 'mdast';
import {visit, SKIP} from 'unist-util-visit';
import type {VFile} from 'vfile';

/**
 * Desfaz o "autolink literal" do GFM: URL solta no texto
 * (`https://exemplo.gov.br`, `www.exemplo.gov.br`, e-mail) volta a ser só
 * texto, como era no Jekyll. O kramdown não transforma URL solta em link,
 * e o conteúdo foi escrito contando com isso: em requisitos, o endereço
 * aparece entre aspas como especificação ("o botão deve abrir o endereço
 * X"), e não como link para o leitor seguir.
 *
 * O remark-gfm do Docusaurus não tem opção para desligar só essa parte, então
 * o link é desfeito depois do parse. Um link é literal quando o trecho do
 * fonte em que ele começa não abre com `[` (link Markdown) nem com `<`
 * (autolink `<https://...>`, que o kramdown também aceitava).
 *
 * Precisa rodar antes do resolveDocLinks: os links que ele cria a partir de
 * `:link[...]` herdam a posição da diretiva, que começa com `:`.
 */
export default function remarkNoLiteralAutolinks() {
  return (tree: Root, file: VFile) => {
    const fonte = String(file.value);
    visit(tree, 'link', (node: Link, index, parent: Parent | undefined) => {
      const inicio = node.position?.start.offset;
      if (parent == null || index == null || inicio == null) return;
      const primeiro = fonte[inicio];
      if (primeiro === '[' || primeiro === '<') return;
      parent.children.splice(index, 1, ...node.children);
      return [SKIP, index];
    });
  };
}
