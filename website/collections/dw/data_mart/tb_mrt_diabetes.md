---
id: RF-EDW.tb_mrt_diabetes
title: Tabela de diabetes
order: 2
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_diabetes` materializa o acompanhamento dos cidadãos com diabetes mellitus, consolidando consultas, exames de hemoglobina glicada, avaliação dos pés e visitas domiciliares relacionadas à temática.

## 2. Regras

:nr O grão é de um registro corrente por cidadão, com relacionamento 1:1 com a `tb_fat_cidadao_pec`.

:nr Somente possuem registro os cidadãos com `st_diabetes` igual a 1 na :link{id=RF-EDW.tb_mrt_condicoes_saude}.

:nr A coluna `st_problema_ativo` indica se diabetes consta como problema **ativo** na lista de problemas e condições do cidadão, conforme a :link{id=RF-EDW.tb_fat_problema_condicao}.

:nr As datas de exame e de solicitação de hemoglobina glicada são consolidadas a partir do Modelo de Informação de Procedimentos, do Modelo de Informação de Atendimento Individual e dos exames do atendimento individual, considerando o procedimento SIGTAP `02.02.01.050-3`.

:nr As consultas contabilizadas são as realizadas por médico ou enfermeiro **com CIAP ou CID de diabetes** registrado.

:nr As visitas domiciliares contabilizadas são as que possuem **motivo** diabetes.

:nr São contabilizadas apenas as visitas domiciliares realizadas por ACS ou TACS (CBO 515105 ou 322255). A coluna de última visita guarda a visita mais recente, e a coluna de penúltima visita guarda a visita mais recente feita 30 ou mais dias antes da última. As visitas entre as duas não são guardadas como penúltima, mas entram na quantidade.

:nr As contagens e as datas de visita consideram uma janela de 36 meses a partir da data de processamento.

## 3. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Chave primária da tabela. Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| vl\_hemoglobina\_glicada | decimal | Valor do último exame de hemoglobina glicada, em % |
| dt\_exame\_hemoglobina\_glicada | data | Data do último exame de hemoglobina glicada |
| dt\_solicitacao\_hemoglobin\_glcd | data | Data da última solicitação do exame de hemoglobina glicada |
| dt\_avaliacao\_pes | data | Data da última avaliação dos pés |
| st\_problema\_ativo | inteiro | Se o cidadão possui diabetes como problema ativo na lista de problemas e condições (0 - Não; 1 - Sim) |
| dt\_ultima\_consulta\_diabetes | data | Data da última consulta com CIAP ou CID de diabetes |
| nu\_consultas\_diabetes\_36\_meses | inteiro | Quantidade de consultas com médico ou enfermeiro com CIAP ou CID de diabetes nos últimos 36 meses |
| dt\_penultima\_visita\_dom\_diabts | data | Data da visita domiciliar de ACS/TACS com motivo diabetes mais recente feita 30 ou mais dias antes da última, nos últimos 36 meses |
| dt\_ultima\_visita\_dom\_diabetes | data | Data da última visita domiciliar de ACS/TACS com motivo diabetes nos últimos 36 meses |
| nu\_visitas\_dom\_diabetes\_36\_mss | inteiro | Quantidade de visitas domiciliares de ACS/TACS com motivo diabetes nos últimos 36 meses |
| dt\_ultima\_medicao\_peso\_altura | data | Dia mais recente, nos últimos 12 meses a partir da data de processamento, com registro de peso e de altura, no mesmo atendimento ou em atendimentos diferentes |
| dt\_proxima\_expiracao | data | Data em que a consulta ou visita mais antiga sai da janela de 36 meses. Nulo quando não há dados na janela |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro |

## 4. Origem dos dados

Os blocos de origem e os grupos de códigos citados abaixo estão descritos em :link{id=RF-EDW.data_mart.origem_dados}.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| st\_problema\_ativo | :link{id=RF-EDW.tb_fat_problema_condicao} | Situação da evolução mais recente do problema, considerando o :link[grupo de condições de diabetes]{id=RF-EDW.data_mart.origem_dados anchor=condi-es-de-diabetes} |
| dt\_ultima\_consulta\_diabetes<br />nu\_consultas\_diabetes\_36\_meses | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Consultas com CIAP2 ou CID10 do :link[grupo de condições de diabetes]{id=RF-EDW.data_mart.origem_dados anchor=condi-es-de-diabetes}. A contagem considera os últimos 36 meses a partir da data de processamento |
| vl\_hemoglobina\_glicada | :link{id=RF-EDW.tb_fat_atd_ind_exames} | Valor do último resultado de hemoglobina glicada avaliado |
| dt\_exame\_hemoglobina\_glicada<br />dt\_solicitacao\_hemoglobin\_glcd | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo hemoglobina glicada, distinguindo a data da última avaliação da data da última solicitação |
| dt\_avaliacao\_pes | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo avaliação dos pés |
| dt\_ultima\_visita\_dom\_diabetes<br />dt\_penultima\_visita\_dom\_diabts<br />nu\_visitas\_dom\_diabetes\_36\_mss | :link[Visita domiciliar]{id=RF-EDW.data_mart.origem_dados anchor=3-3-visita-domiciliar} | Visitas de ACS/TACS com motivo diabetes nos últimos 36 meses. São persistidas a quantidade, a data da última visita e a data da visita mais recente feita 30 ou mais dias antes da última |
| dt\_ultima\_medicao\_peso\_altura | :link[Medição de peso e de altura]{id=RF-EDW.data_mart.origem_dados anchor=3-4-medi-o-de-peso-e-de-altura} | Dia mais recente dos últimos 12 meses com registro de peso e de altura, que podem estar no mesmo atendimento ou em atendimentos diferentes |
