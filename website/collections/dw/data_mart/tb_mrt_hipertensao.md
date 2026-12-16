---
id: RF-EDW.tb_mrt_hipertensao
title: Tabela de hipertensão
order: 4
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_hipertensao` materializa o acompanhamento dos cidadãos com hipertensão arterial, consolidando consultas, medições de pressão arterial e visitas domiciliares relacionadas à temática.

## 2. Regras

:nr O grão é de um registro corrente por cidadão, com relacionamento 1:1 com a `tb_fat_cidadao_pec`.

:nr Somente possuem registro os cidadãos com `st_hipertensao` igual a 1 na :link{id=RF-EDW.tb_mrt_condicoes_saude}.

:nr A coluna `st_problema_ativo` indica se hipertensão consta como problema **ativo** na lista de problemas e condições do cidadão, conforme a :link{id=RF-EDW.tb_fat_problema_condicao}.

:nr As consultas contabilizadas são as realizadas por médico ou enfermeiro **com CIAP ou CID de hipertensão** registrado.

:nr As visitas domiciliares contabilizadas são as que possuem **motivo** hipertensão.

:nr São contabilizadas apenas as visitas domiciliares realizadas por ACS ou TACS (CBO 515105 ou 322255). A coluna de última visita guarda a visita mais recente, e a coluna de penúltima visita guarda a visita mais recente feita 30 ou mais dias antes da última. As visitas entre as duas não são guardadas como penúltima, mas entram na quantidade.

:nr A coluna `nu_medicoes_pa_36_meses` contabiliza todas as medições de pressão arterial do cidadão, **sem filtro de CIAP ou CID**, originadas dos fatos de Procedimentos, Atendimento Individual, Atendimento Odontológico e Visita Domiciliar.

:nr As contagens e as datas de visita consideram uma janela de 36 meses a partir da data de processamento.

## 3. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Chave primária da tabela. Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| st\_problema\_ativo | inteiro | Se o cidadão possui hipertensão como problema ativo na lista de problemas e condições (0 - Não; 1 - Sim) |
| dt\_ultima\_consulta\_hipertensao | data | Data da última consulta com CIAP ou CID de hipertensão |
| nu\_consultas\_hipert\_36\_meses | inteiro | Quantidade de consultas com médico ou enfermeiro com CIAP ou CID de hipertensão nos últimos 36 meses |
| dt\_penultima\_visita\_dom\_hipert | data | Data da visita domiciliar de ACS/TACS com motivo hipertensão mais recente feita 30 ou mais dias antes da última, nos últimos 36 meses |
| dt\_ultima\_visita\_dom\_hipert | data | Data da última visita domiciliar de ACS/TACS com motivo hipertensão nos últimos 36 meses |
| nu\_visitas\_dom\_hipert\_36\_meses | inteiro | Quantidade de visitas domiciliares de ACS/TACS com motivo hipertensão nos últimos 36 meses |
| nu\_medicoes\_pa\_36\_meses | inteiro | Quantidade de medições de pressão arterial nos últimos 36 meses, sem filtro de CIAP ou CID |
| dt\_ultima\_medicao\_peso\_altura | data | Dia mais recente, nos últimos 12 meses a partir da data de processamento, com registro de peso e de altura, no mesmo atendimento ou em atendimentos diferentes |
| dt\_proxima\_expiracao | data | Data em que a consulta ou visita mais antiga sai da janela de 36 meses. Nulo quando não há dados na janela |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro |

## 4. Origem dos dados

Os blocos de origem e os grupos de códigos citados abaixo estão descritos em :link{id=RF-EDW.data_mart.origem_dados}.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| st\_problema\_ativo | :link{id=RF-EDW.tb_fat_problema_condicao} | Situação da evolução mais recente do problema, considerando o :link[grupo de condições de hipertensão]{id=RF-EDW.data_mart.origem_dados anchor=condi-es-de-hipertens-o} |
| dt\_ultima\_consulta\_hipertensao<br />nu\_consultas\_hipert\_36\_meses | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Consultas com CIAP2 ou CID10 do :link[grupo de condições de hipertensão]{id=RF-EDW.data_mart.origem_dados anchor=condi-es-de-hipertens-o}. A contagem considera os últimos 36 meses a partir da data de processamento |
| nu\_medicoes\_pa\_36\_meses | :link[Medição de pressão arterial]{id=RF-EDW.data_mart.origem_dados anchor=3-5-medi-o-de-press-o-arterial} | Todas as medições de pressão arterial dos últimos 36 meses, **sem filtro de CIAP ou CID** |
| dt\_ultima\_visita\_dom\_hipert<br />dt\_penultima\_visita\_dom\_hipert<br />nu\_visitas\_dom\_hipert\_36\_meses | :link[Visita domiciliar]{id=RF-EDW.data_mart.origem_dados anchor=3-3-visita-domiciliar} | Visitas de ACS/TACS com motivo hipertensão nos últimos 36 meses. São persistidas a quantidade, a data da última visita e a data da visita mais recente feita 30 ou mais dias antes da última |
| dt\_ultima\_medicao\_peso\_altura | :link[Medição de peso e de altura]{id=RF-EDW.data_mart.origem_dados anchor=3-4-medi-o-de-peso-e-de-altura} | Dia mais recente dos últimos 12 meses com registro de peso e de altura, que podem estar no mesmo atendimento ou em atendimentos diferentes |
