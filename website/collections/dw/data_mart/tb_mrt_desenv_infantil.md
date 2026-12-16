---
id: RF-EDW.tb_mrt_desenv_infantil
title: Tabela de desenvolvimento infantil
order: 1
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_desenv_infantil` materializa o acompanhamento do desenvolvimento infantil das crianças com menos de 60 meses de idade, consolidando consultas, medições antropométricas, visitas domiciliares e suplementação de Vitamina A.

## 2. Regras

:nr O grão é de um registro corrente por cidadão, com relacionamento 1:1 com a `tb_fat_cidadao_pec`.

:nr Somente possuem registro os cidadãos com `st_desenvolvimento_infantil` igual a 1 na :link{id=RF-EDW.tb_mrt_condicoes_saude}, ou seja, com idade menor que 60 meses.

:nr As consultas consideradas são aquelas realizadas por profissional médico ou enfermeiro até os 24 meses de idade.

:nr A coluna `nu_medicoes_peso_altura_24m` contabiliza os dias antes dos 24 meses de idade com registro de peso e de altura, no mesmo atendimento ou em atendimentos diferentes. Dois atendimentos com peso e altura no mesmo dia contam uma vez.

:nr As visitas domiciliares consideradas são as que possuem motivo "criança" ou "recém-nascido", até os 24 meses de idade, realizadas por ACS ou TACS.

:nr As colunas `dt_30_dias_vida` e `dt_6_meses_vida` correspondem à data de nascimento somada a 30 dias e a 6 meses, respectivamente. São os prazos das boas práticas de primeira consulta e de visitas domiciliares do indicador C2.

:nr A coluna `dt_primeira_conslt_presencial` considera apenas a consulta presencial de médico ou enfermeiro. Consultas por chamada de vídeo e consultas sem a participação do cidadão não são consideradas.

:nr As colunas `dt_primeira_visita_acs_tacs` e `dt_segunda_visita_acs_tacs` consideram apenas as visitas realizadas por ACS ou TACS (CBO 515105 ou 322255), com motivo "criança" ou "recém-nascido".

:nr A suplementação de Vitamina A é identificada pelo procedimento SIGTAP `0101040059`.

:nr As idades são decompostas em três colunas: anos, meses e dias.

## 3. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Chave primária da tabela. Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| nu\_idade\_primeira\_conslt\_anos | inteiro | Componente anos da idade na data da primeira consulta |
| nu\_idade\_primeira\_conslt\_meses | inteiro | Componente meses da idade na data da primeira consulta |
| nu\_idade\_primeira\_conslt\_dias | inteiro | Componente dias da idade na data da primeira consulta |
| nu\_consultas\_ate\_24m | inteiro | Quantidade de consultas com médico ou enfermeiro até 24 meses de idade |
| nu\_medicoes\_peso\_altura\_24m | inteiro | Quantidade de dias com registro de peso e de altura até 24 meses de idade |
| nu\_visitas\_dom\_24m | inteiro | Quantidade de visitas domiciliares de ACS/TACS com motivo criança ou recém-nascido até 24 meses de idade |
| dt\_ultima\_suplementacao\_vit\_a | data | Data da última suplementação de Vitamina A |
| nu\_idade\_ult\_supl\_vit\_a\_anos | inteiro | Componente anos da idade na data da última suplementação de Vitamina A |
| nu\_idade\_ult\_supl\_vit\_a\_meses | inteiro | Componente meses da idade na data da última suplementação de Vitamina A |
| nu\_idade\_ult\_supl\_vit\_a\_dias | inteiro | Componente dias da idade na data da última suplementação de Vitamina A |
| nu\_doses\_vit\_a\_6a11m | inteiro | Quantidade de doses de Vitamina A administradas entre 6 e 11 meses de idade |
| nu\_doses\_vit\_a\_12a23m | inteiro | Quantidade de doses de Vitamina A administradas entre 12 e 23 meses de idade |
| nu\_doses\_vit\_a\_24a59m | inteiro | Quantidade de doses de Vitamina A administradas entre 24 e 59 meses de idade |
| dt\_30\_dias\_vida | data | Data em que a criança completa 30 dias de vida. Prazo da primeira consulta e da primeira visita domiciliar |
| dt\_6\_meses\_vida | data | Data em que a criança completa 6 meses de vida. Prazo da segunda visita domiciliar |
| dt\_primeira\_conslt\_presencial | data | Data da primeira consulta presencial de médico ou enfermeiro |
| dt\_primeira\_visita\_acs\_tacs | data | Data da primeira visita domiciliar de ACS ou TACS com motivo criança ou recém-nascido |
| dt\_segunda\_visita\_acs\_tacs | data | Data da segunda visita domiciliar de ACS ou TACS com motivo criança ou recém-nascido |
| dt\_proxima\_expiracao | data | Data em que o dado mais antigo dentro da janela sai da janela. Nulo quando não há dados na janela |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro |

## 4. Origem dos dados

Os blocos de origem citados na coluna "Origem" estão descritos em :link{id=RF-EDW.data_mart.origem_dados}, que detalha os fatos consultados e os locais do sistema onde a informação pode ser registrada.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| nu\_idade\_primeira\_conslt\_anos<br />nu\_idade\_primeira\_conslt\_meses<br />nu\_idade\_primeira\_conslt\_dias | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Idade na data da primeira consulta realizada até os 24 meses de idade, de qualquer tipo. A idade é calculada a partir da data de nascimento e persistida decomposta em três colunas: anos, meses e dias |
| nu\_consultas\_ate\_24m | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Quantidade de consultas realizadas até os 24 meses de idade |
| nu\_medicoes\_peso\_altura\_24m | :link[Medição de peso e de altura]{id=RF-EDW.data_mart.origem_dados anchor=3-4-medi-o-de-peso-e-de-altura} | Quantidade de dias com registro de peso e de altura antes dos 24 meses de idade, que podem estar no mesmo atendimento ou em atendimentos diferentes |
| nu\_visitas\_dom\_24m | :link[Visita domiciliar]{id=RF-EDW.data_mart.origem_dados anchor=3-3-visita-domiciliar} | Visitas de ACS ou TACS com motivo criança ou recém-nascido realizadas até os 24 meses de idade |
| dt\_ultima\_suplementacao\_vit\_a<br />nu\_idade\_ult\_supl\_vit\_a\_anos<br />nu\_idade\_ult\_supl\_vit\_a\_meses<br />nu\_idade\_ult\_supl\_vit\_a\_dias | :link{id=RF-EDW.procedimentos} | Última aplicação do procedimento SIGTAP 01.01.04.005-9 - Administração de Vitamina A. A idade na data da aplicação é calculada a partir da data de nascimento e persistida decomposta em anos, meses e dias |
| dt\_30\_dias\_vida<br />dt\_6\_meses\_vida | Data de nascimento do cadastro do cidadão | Data de nascimento somada a 30 dias e a 6 meses |
| dt\_primeira\_conslt\_presencial | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Primeira consulta presencial de médico ou enfermeiro |
| dt\_primeira\_visita\_acs\_tacs<br />dt\_segunda\_visita\_acs\_tacs | :link[Visita domiciliar]{id=RF-EDW.data_mart.origem_dados anchor=3-3-visita-domiciliar} | Primeira e segunda visitas de ACS ou TACS com motivo criança ou recém-nascido |
| nu\_doses\_vit\_a\_6a11m<br />nu\_doses\_vit\_a\_12a23m<br />nu\_doses\_vit\_a\_24a59m | :link{id=RF-EDW.procedimentos} | Quantidade de aplicações do procedimento SIGTAP 01.01.04.005-9, agrupadas pela idade do cidadão na data de cada aplicação |

A suplementação de Vitamina A pode ser registrada no Atendimento individual e no Atendimento de procedimentos do Prontuário Eletrônico e-SUS APS, no Atendimento de procedimentos do CDS, na importação de um Prontuário Eletrônico e-SUS APS para outro e na importação pela MIP.

As vacinas de interesse do desenvolvimento infantil não são persistidas nesta tabela. Elas estão na :link{id=RF-EDW.tb_mrt_vacina}.
