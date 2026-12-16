---
id: RF-EDW.fatos
title: Fatos
order: 2
parent: dw
---

## 1. Fatos

O nome das tabelas **Fato** é formado pelo prefixo "**tb\_fat\_**" seguido do nome do respectivo fato, por exemplo: **tb\_fat\_cid\_individual**. As tabelas Fato consistem em métricas ou medidas referentes a uma determinada **estratégia de negócio** a ser analisada. Apresentam colunas que armazenam os fatos propriamente dito e outras que fazem a ligação com as tabelas Dimensão. Para identificar as tabelas **dimensão** responsáveis por contextualizar os identificadores, basta verificar a *Foreign Key* (FK) da respectiva coluna.

Os Fatos fazem referência para as dimensões, formando assim um esquema de estrela, onde o fato é a tabela central. Algumas estratégias de negócio podem ser formadas por mais de um fato, adquirindo o formato de constelação de fatos.

Na perspectiva do sistema, alguns modelos de informação podem ter mais de um registro de atendimento vinculado a eles. Na estrutura do DW, este cenário é representado de maneira linear, ou seja, cada registro corresponde a uma tupla na respectiva tabela.

Neste contexto, a estrutura das tabelas pode ser diferente da estrutura do :link{id=ledi}, principalmente no que diz respeito aos campos onde é permitido selecionar mais de uma opção. Para estes cenários, o DW apresenta uma coluna para cada opção do campo, sendo que se o valor for "1" indica que a respectiva opção foi selecionada e se o valor for "0" indica que não foi selecionada. Estes casos serão explicados de acordo com cada estratégia de negócio do e-SUS APS PEC:

- :link{id=RF-EDW.cadastro_individual};
- :link{id=RF-EDW.cadastro_domiciliar};
- :link{id=RF-EDW.atendimento_individual};
- :link{id=RF-EDW.atendimento_odontologico_individual};
- :link{id=RF-EDW.atividade_coletiva};
- :link{id=RF-EDW.procedimentos};
- :link{id=RF-EDW.visita_domiciliar};
- :link{id=RF-EDW.marcadores_consumo_alimentar};
- :link{id=RF-EDW.avaliacao_elegibilidade};
- :link{id=RF-EDW.atendimento_domiciliar};
- :link{id=RF-EDW.ficha_complementar};
- :link{id=RF-EDW.vacinacao};
- :link{id=RF-EDW.cuidado_compartilhado};
- :link{id=RF-EDW.ivcf};
- :link{id=RF-EDW.oci}.

Quando uma mesma informação pode ser registrada em mais de uma estratégia de negócio, os fatos de cada origem também são unificados em uma tabela fato única, que preserva o grão e a natureza dos dados de origem:

- :link{id=RF-EDW.problemas_condicoes}.

Existem algumas tabelas Fato que foram criadas com o objetivo de organizar e pré-processar as informações apresentadas nos relatórios existentes no e-SUS APS PEC, conforme apresentadas na Tabela 1. Porém, elas podem ser utilizadas também para construir relatórios dinâmicos, caso necessário.

Nome da Tabela | Descrição |
-------------- | --------- |
tb\_fat\_fichas | Utilizada apenas para registrar os modelos de informação presentes no DW |
tb\_fat\_cidadao | Utilizada nos relatórios consolidados de cadastro |
tb\_fat\_familia | Utilizada nos relatórios consolidados de cadastro |
tb\_fat\_cidadao\_pec | Utilizada nos relatórios operacionais |
tb\_fat\_consolidado\_cidadao\_fao | Utilizada nos relatórios operacionais |
tb\_fat\_consolidado\_cidadao\_fp | Utilizada nos relatórios operacionais |
*Tabela 1 - Tabelas criadas para organização dos relatórios do PEC*
