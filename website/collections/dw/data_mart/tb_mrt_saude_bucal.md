---
id: RF-EDW.tb_mrt_saude_bucal
title: Tabela de saúde bucal
order: 6
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_saude_bucal` materializa o acompanhamento da saúde bucal do cidadão, consolidando as datas dos atendimentos odontológicos mais relevantes e a quantidade de procedimentos realizados.

## 2. Regras

:nr O grão é de um registro corrente por cidadão, com relacionamento 1:1 com a `tb_fat_cidadao_pec`.

:nr Somente possuem registro os cidadãos com `st_saude_bucal` igual a 1 na :link{id=RF-EDW.tb_mrt_condicoes_saude}, ou seja, cidadãos que possuem atendimento odontológico.

:nr A `dt_primeira_consulta` corresponde à data do **último** atendimento registrado com o tipo de consulta "primeira consulta odontológica programática".

:nr A `dt_tratamento_concluido` corresponde à data do último atendimento odontológico com a conduta "tratamento concluído".

:nr A escovação dental supervisionada considera os registros realizados em atividade coletiva.

:nr Esta tabela não possui a coluna `dt_proxima_expiracao`, pois nenhuma de suas colunas utiliza janela temporal.

## 3. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Chave primária da tabela. Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| dt\_primeira\_consulta | data | Data do último atendimento com primeira consulta odontológica programática |
| dt\_tratamento\_concluido | data | Data do último atendimento odontológico com conduta tratamento concluído |
| dt\_ult\_trat\_rest\_atraumatico | data | Data do último tratamento restaurador atraumático |
| dt\_escovacao\_supervisionada\_ac | data | Data da última escovação dental supervisionada em atividade coletiva |
| nu\_procedimentos\_preventivos | inteiro | Quantidade de procedimentos odontológicos preventivos realizados |
| nu\_exodontias\_dentes | inteiro | Quantidade de exodontias de dentes permanentes realizadas |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro |

## 4. Origem dos dados

Os blocos de origem e os grupos de códigos citados abaixo estão descritos em :link{id=RF-EDW.data_mart.origem_dados}.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| dt\_primeira\_consulta | :link[Consulta odontológica]{id=RF-EDW.data_mart.origem_dados anchor=3-2-consulta-odontol-gica} | Grupo primeira consulta odontológica. É persistida a data do último atendimento com esse registro |
| dt\_tratamento\_concluido | :link[Consulta odontológica]{id=RF-EDW.data_mart.origem_dados anchor=3-2-consulta-odontol-gica} | Data do último atendimento odontológico com "Tratamento concluído" preenchido. Na importação pela MIAOI, corresponde ao campo `tiposEncamOdonto` com a opção 15 - Tratamento concluído |
| dt\_ult\_trat\_rest\_atraumatico<br />nu\_exodontias\_dentes<br />nu\_procedimentos\_preventivos | :link{id=RF-EDW.tb_fat_atend_odonto_proced} | Grupos tratamento restaurador atraumático, exodontia de dente permanente e procedimentos odontológicos preventivos. Registrados no campo Procedimentos do odontograma, ou no campo Procedimentos do atendimento odontológico do CDS. A orientação de higiene bucal é uma exceção: no Prontuário Eletrônico e-SUS APS é registrada no Plano, e não no odontograma |
| dt\_escovacao\_supervisionada\_ac | :link{id=RF-EDW.atividade_coletiva} | Grupo escovação dental supervisionada, ou o registro da prática em saúde "Escovação dental supervisionada". Pode ser registrado na atividade coletiva do Prontuário Eletrônico e-SUS APS e do CDS, no Aplicativo e-SUS Atividade Coletiva, na importação de um Prontuário Eletrônico e-SUS APS para outro e na importação pela MIAC |
