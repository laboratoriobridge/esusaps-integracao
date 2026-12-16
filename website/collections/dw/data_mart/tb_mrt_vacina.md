---
id: RF-EDW.tb_mrt_vacina
title: Tabela de vacinas
order: 8
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_vacina` materializa as aplicações de vacina **relevantes para as temáticas atendidas pelo :link{id=RF-EDW.data_mart}**, já com os dados do imunobiológico e da dose desnormalizados.

```
IMPORTANTE: esta tabela não é o histórico completo de vacinação do cidadão nem a representação
canônica de todas as aplicações registradas no DW. Sua população e seu conteúdo são recortados
pelas regras descritas abaixo.
```

Para consultar todas as aplicações de vacina processadas, utilize as tabelas fato de :link{id=RF-EDW.vacinacao}.

## 2. Regras

:nr Diferente das demais tabelas do Data Mart, o grão é próximo ao evento de aplicação: um registro por aplicação de vacina, com relacionamento **N:1** com a `tb_fat_cidadao_pec`.

:nr Somente são processados cidadãos pertencentes às temáticas, gestante e puérpera, pessoa idosa, saúde da mulher e desenvolvimento infantil, conforme os marcadores da :link{id=RF-EDW.tb_mrt_condicoes_saude}.

:nr Somente são considerados os imunobiológicos pertencentes aos grupos de interesse dessas temáticas.

:nr São aplicadas regras de janela específicas por imunobiológico antes da persistência. No caso da influenza, são mantidas apenas as aplicações dos últimos 12 meses.

:nr Os dados do imunobiológico e da dose são desnormalizados a partir da `tb_dim_imunobiologico` e da `tb_dim_dose_imunobiologico`.

:nr Esta tabela não possui a coluna `dt_atualizacao`, pois seus registros representam aplicações e são substituídos integralmente a cada processamento do cidadão.

## 3. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_seq\_mrt\_vacina | inteiro | Chave primária. Código sequencial da tabela |
| co\_fat\_cidadao\_pec | inteiro | Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| nu\_identificador\_imuno | inteiro | Identificador do imunobiológico. Campo `nu_identificador` da `tb_dim_imunobiologico` |
| no\_dose | texto | Nome da dose aplicada, por exemplo "Dose única" ou "1ª Dose" |
| nu\_ordem\_dose | inteiro | Ordem numérica da dose, utilizada para ordenação |
| dt\_vacina\_aplicada | data | Data de aplicação da vacina |
| no\_imunobiologico | texto | Nome do imunobiológico aplicado |
| sg\_imunobiologico | texto | Sigla do imunobiológico aplicado |
| nu\_idade\_gestacional\_semanas | inteiro | Idade gestacional, em semanas completas, na data de aplicação da dTpa durante a gestação, contada do início da gestação pela fonte vigente. Nula para os demais imunobiológicos ou quando não há início da gestação |
| dt\_proxima\_expiracao | data | Data em que a aplicação mais antiga sai da janela de relevância. Nulo quando não há dados na janela |

## 4. Origem dos dados

Os blocos de origem e os grupos de imunobiológicos citados abaixo estão descritos em :link{id=RF-EDW.data_mart.origem_dados}.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| dt\_vacina\_aplicada<br />nu\_identificador\_imuno | :link[Aplicação de imunobiológico]{id=RF-EDW.data_mart.origem_dados anchor=3-7-aplica-o-de-imunobiol-gico} | Aplicações pertencentes aos grupos de imunobiológicos de interesse das temáticas atendidas |
| no\_imunobiologico<br />sg\_imunobiologico | :link[Aplicação de imunobiológico]{id=RF-EDW.data_mart.origem_dados anchor=3-7-aplica-o-de-imunobiol-gico} | Nome e sigla desnormalizados da `tb_dim_imunobiologico` |
| nu\_idade\_gestacional\_semanas | :link[Aplicação de imunobiológico]{id=RF-EDW.data_mart.origem_dados anchor=3-7-aplica-o-de-imunobiol-gico}<br />:link{id=RF-EDW.tb_mrt_gestante_puerpera} | Idade gestacional na data de aplicação de cada dose de dTpa, calculada com a mesma fonte de idade gestacional da `tb_mrt_gestante_puerpera` (DUM ou ecografia obstétrica) |
| no\_dose<br />nu\_ordem\_dose | :link[Aplicação de imunobiológico]{id=RF-EDW.data_mart.origem_dados anchor=3-7-aplica-o-de-imunobiol-gico} | Dose aplicada, desnormalizada da `tb_dim_dose_imunobiologico`. A ordem numérica é utilizada para ordenação na exibição |

Os grupos de imunobiológicos persistidos e a temática que motiva cada um estão relacionados em :link{id=RF-EDW.data_mart.origem_dados}. Somente o grupo influenza aplica janela temporal, limitada aos últimos 12 meses.
