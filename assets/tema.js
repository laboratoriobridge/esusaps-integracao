/*
 * Alternância de tema das páginas da raiz (landing e histórico).
 *
 * O estado inicial é aplicado por um script inline no <head> de cada página,
 * antes da primeira pintura; aqui ficam só a troca pelo botão e o
 * acompanhamento do sistema. Usa a mesma chave de localStorage e os mesmos
 * atributos do Docusaurus (`theme`, `data-theme`, `data-theme-choice`), então
 * a escolha vale também dentro da documentação.
 *
 * Três estados, na mesma ordem do botão do Docusaurus: sistema, claro,
 * escuro.
 */
(function () {
  'use strict';

  var CICLO = ['system', 'light', 'dark'];
  var RAIZ = document.documentElement;
  var botao = document.getElementById('theme-toggle');
  var midia = matchMedia('(prefers-color-scheme: dark)');

  if (!botao) {
    return;
  }

  var ROTULOS = {
    system: 'Tema: seguindo o sistema. Mudar para claro.',
    light: 'Tema: claro. Mudar para escuro.',
    dark: 'Tema: escuro. Mudar para o do sistema.'
  };

  function escolhaAtual() {
    var valor = RAIZ.getAttribute('data-theme-choice');
    return CICLO.indexOf(valor) === -1 ? 'system' : valor;
  }

  function aplicar(escolha) {
    RAIZ.setAttribute('data-theme-choice', escolha);
    RAIZ.setAttribute(
      'data-theme',
      escolha === 'system' ? (midia.matches ? 'dark' : 'light') : escolha
    );

    try {
      if (escolha === 'system') {
        localStorage.removeItem('theme');
      } else {
        localStorage.setItem('theme', escolha);
      }
    } catch (e) {
      // Storage indisponível: o tema vale para esta visita e pronto.
    }

    botao.setAttribute('title', ROTULOS[escolha]);
    botao.setAttribute('aria-label', ROTULOS[escolha]);
  }

  aplicar(escolhaAtual());

  botao.addEventListener('click', function () {
    aplicar(CICLO[(CICLO.indexOf(escolhaAtual()) + 1) % CICLO.length]);
  });

  // Só importa enquanto a escolha for "sistema": aí a troca de tema do SO
  // (ou o modo automático noturno) tem que refletir na página na hora.
  midia.addEventListener('change', function () {
    if (escolhaAtual() === 'system') {
      aplicar('system');
    }
  });
})();
