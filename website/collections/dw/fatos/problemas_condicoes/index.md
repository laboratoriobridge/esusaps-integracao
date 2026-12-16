---
id: RF-EDW.problemas_condicoes
title: Problemas e condições
order: 16
parent: RF-EDW.fatos
---

## 1. Objetivo

Os problemas e condições registrados na lista de problemas do cidadão podem ter origem em mais de uma estratégia de negócio. Cada uma delas possui sua própria tabela fato:

- :link{id=RF-EDW.tb_fat_atd_ind_problemas};
- :link{id=RF-EDW.tb_fat_atend_odonto_problemas};
- :link{id=RF-EDW.tb_fat_atend_dom_prob_cond}.

Unindo essas três fontes, os registros são também reunidos em uma única tabela fato. Essa documentação tem como objetivo detalhar a estrutura do fato a seguir:

- :link{id=RF-EDW.tb_fat_problema_condicao}.

## 2. Convivência entre as tabelas

Atualmente as três tabelas fato específicas continuam sendo populadas em paralelo à tabela única. Um mesmo problema ou condição é gravado nas duas estruturas, e nenhum dado deixa de existir nas tabelas de origem.

```
IMPORTANTE: essa duplicidade é temporária. Futuramente os problemas e condições passarão a ser
registrados somente na tb_fat_problema_condicao, e as tabelas fato específicas de cada estratégia
de negócio serão descontinuadas.
```

Novas consultas e relatórios **DEVEM** utilizar a :link{id=RF-EDW.tb_fat_problema_condicao}, que já reúne as três origens e continuará disponível após a transição.
