---
id: RF-EDW.tb_mrt_idoso
title: Tabela da pessoa idosa
order: 5
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_idoso` materializa o acompanhamento da pessoa idosa, consolidando o resultado do último IVCF-20 aplicado, as medições antropométricas e as visitas domiciliares relacionadas à temática.

## 2. Regras

:nr O grão é de um registro corrente por cidadão, com relacionamento 1:1 com a `tb_fat_cidadao_pec`.

:nr Somente possuem registro os cidadãos com `st_idoso` igual a 1 na :link{id=RF-EDW.tb_mrt_condicoes_saude}, ou seja, com idade maior ou igual a 60 anos.

:nr Os dados de IVCF-20 correspondem ao **último** registro aplicado ao cidadão e são obtidos da :link{id=RF-EDW.tb_fat_ivcf}.

:nr As colunas `st_sg_` indicam quais dimensões do IVCF-20 foram consideradas alteradas no último registro. O detalhamento de cada dimensão está descrito na :link{id=RF-EDW.tb_fat_ivcf}.

:nr A coluna `nu_medicoes_peso_altura_12m` contabiliza os dias, nos últimos 12 meses a partir da data de processamento, com registro de peso e de altura, no mesmo atendimento ou em atendimentos diferentes.

:nr As visitas domiciliares contabilizadas não possuem filtro de motivo e consideram uma janela de 36 meses a partir da data de processamento.

:nr São contabilizadas apenas as visitas domiciliares realizadas por ACS ou TACS (CBO 515105 ou 322255). A coluna de última visita guarda a visita mais recente, e a coluna de penúltima visita guarda a visita mais recente feita 30 ou mais dias antes da última. As visitas entre as duas não são guardadas como penúltima, mas entram na quantidade.

:nr A coluna `dt_ultima_consulta` considera o último registro do Modelo de informação do atendimento individual realizado por médico ou enfermeiro, sem filtro de CIAP ou CID e sem limite de período.

## 3. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Chave primária da tabela. Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| st\_ivcf | inteiro | Se o cidadão possui registro de IVCF-20 (0 - Não; 1 - Sim) |
| nu\_ivcf\_resultado | inteiro | Pontuação do último IVCF-20 aplicado, de 0 a 40 |
| dt\_ivcf\_resultado | data e hora | Data do registro do último IVCF-20 |
| st\_sg\_idade | inteiro | Dimensão "Idade" alterada |
| st\_sg\_percepcao\_saude | inteiro | Dimensão "Percepção da saúde" alterada |
| st\_sg\_avd\_instrumental | inteiro | Dimensão "AVD Instrumental" alterada |
| st\_sg\_avd\_basica | inteiro | Dimensão "AVD Básica" alterada |
| st\_sg\_cognicao | inteiro | Dimensão "Cognição" alterada |
| st\_sg\_humor | inteiro | Dimensão "Humor" alterada |
| st\_sg\_alcance\_preensao\_pinca | inteiro | Dimensão "Alcance, preensão e pinça", do grupo "Mobilidade", alterada |
| st\_sg\_cap\_aerobica\_muscular | inteiro | Dimensão "Capacidade aeróbica e/ou muscular", do grupo "Mobilidade", alterada |
| st\_sg\_marcha | inteiro | Dimensão "Marcha", do grupo "Mobilidade", alterada |
| st\_sg\_continencia | inteiro | Dimensão "Continência esfincteriana", do grupo "Mobilidade", alterada |
| st\_sg\_visao | inteiro | Dimensão "Visão", do grupo "Comunicação", alterada |
| st\_sg\_audicao | inteiro | Dimensão "Audição", do grupo "Comunicação", alterada |
| st\_sg\_comorbidade | inteiro | Dimensão "Comorbidade múltipla" alterada |
| nu\_medicoes\_peso\_altura\_12m | inteiro | Quantidade de dias com registro de peso e de altura nos últimos 12 meses |
| nu\_visitas\_dom\_idoso\_36\_meses | inteiro | Quantidade de visitas domiciliares de ACS/TACS nos últimos 36 meses |
| dt\_penultima\_visita\_dom\_idoso | data | Data da visita domiciliar de ACS/TACS mais recente feita 30 ou mais dias antes da última, nos últimos 36 meses |
| dt\_ultima\_visita\_dom\_idoso | data | Data da última visita domiciliar de ACS/TACS nos últimos 36 meses |
| dt\_ultima\_consulta | data | Data do último registro do Modelo de informação do atendimento individual realizado por médico ou enfermeiro |
| dt\_proxima\_expiracao | data | Data em que o dado mais antigo sai da janela. Nulo quando não há dados na janela |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro |

## 4. Origem dos dados

Os blocos de origem citados abaixo estão descritos em :link{id=RF-EDW.data_mart.origem_dados}.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| st\_ivcf<br />nu\_ivcf\_resultado<br />dt\_ivcf\_resultado<br />st\_sg\_idade e demais colunas st\_sg\_ | :link{id=RF-EDW.tb_fat_ivcf} | Último IVCF-20 aplicado ao cidadão. O IVCF-20 pode ser registrado no atendimento individual, no atendimento odontológico individual, no atendimento de procedimentos e na visita domiciliar e territorial |
| nu\_medicoes\_peso\_altura\_12m | :link[Medição de peso e de altura]{id=RF-EDW.data_mart.origem_dados anchor=3-4-medi-o-de-peso-e-de-altura} | Quantidade de dias com registro de peso e de altura nos últimos 12 meses a partir da data de processamento, que podem estar no mesmo atendimento ou em atendimentos diferentes |
| nu\_visitas\_dom\_idoso\_36\_meses<br />dt\_ultima\_visita\_dom\_idoso<br />dt\_penultima\_visita\_dom\_idoso | :link[Visita domiciliar]{id=RF-EDW.data_mart.origem_dados anchor=3-3-visita-domiciliar} | Visitas de ACS/TACS nos últimos 36 meses, sem filtro de motivo. São persistidas a quantidade, a data da última visita e a data da visita mais recente feita 30 ou mais dias antes da última |
| dt\_ultima\_consulta | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Último registro do Modelo de informação do atendimento individual com CBO de médico ou enfermeiro |

As aplicações de vacina influenza relevantes para esta temática não são persistidas nesta tabela. Elas estão na :link{id=RF-EDW.tb_mrt_vacina}, limitadas aos últimos 12 meses.
