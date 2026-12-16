---
id: RF-EDW.tb_mrt_gestante_puerpera
title: Tabela de gestante e puérpera
order: 3
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_gestante_puerpera` materializa o acompanhamento do pré-natal e do puerpério, consolidando as datas que delimitam a gestação, as consultas e medições realizadas no período e a situação dos exames de sífilis, HIV e hepatites B e C.

## 2. Regras

:nr O grão é de um registro corrente por cidadão, com relacionamento 1:1 com a `tb_fat_cidadao_pec`.

:nr Somente possuem registro os cidadãos com `st_gestante_puerpera` igual a 1 na :link{id=RF-EDW.tb_mrt_condicoes_saude}.

:nr A `dt_dpp_cronologica` é calculada como a data da última menstruação (DUM) somada a 280 dias.

:nr A `dt_fim_puerperio` é calculada como a data do desfecho da gestação somada a 42 dias.

:nr A coluna `tp_fonte_idade_gestacional` indica qual fonte foi utilizada para o cálculo da idade gestacional: `DUM` para a data da última menstruação ou `US` para a ecografia.

:nr As colunas de contagem de consultas, medições e visitas domiciliares consideram apenas os registros realizados dentro do período de gestação ou de puerpério, conforme indicado em cada coluna.

:nr As colunas de exames por trimestre (`st_sifilis_1_tri`, `st_hiv_1_tri` e demais) admitem três valores: 0 - Não; 1 - Sim; 2 - Não se aplica.

:nr A `dt_proxima_expiracao` é preenchida com o início do 3º trimestre (DUM somada a 196 dias) para gestações ativas no 1º ou 2º trimestre, permitindo que o processamento reavalie os exames do 3º trimestre quando o período for atingido. É nula após o desfecho da gestação ou quando a gestação já está no 3º trimestre.

## 3. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Chave primária da tabela. Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| dt\_ultima\_dum | data | Data da última menstruação (DUM) |
| dt\_desfecho\_gestacao | data | Data do desfecho da gestação |
| dt\_fim\_puerperio | data | Data de fim do puerpério, calculada como a data do desfecho somada a 42 dias |
| dt\_inicio\_gestacao\_eco | data | Data de início da gestação segundo a ecografia |
| st\_alto\_risco | inteiro | Se a gestação é de alto risco (0 - Risco habitual; 1 - Alto risco) |
| tp\_fonte\_idade\_gestacional | texto | Fonte utilizada para o cálculo da idade gestacional (`DUM` ou `US`) |
| dt\_dpp\_cronologica | data | Data provável do parto cronológica, calculada como a DUM somada a 280 dias |
| dt\_dpp\_ecografica | data | Data provável do parto segundo a ecografia |
| nu\_idade\_gestacional\_desfecho | inteiro | Idade gestacional, em dias, na data do desfecho da gestação, calculada a partir do início da gestação segundo a fonte indicada em `tp_fonte_idade_gestacional`. Nulo quando não há desfecho ou quando a fonte não possui data de início da gestação |
| nu\_consultas\_prim\_12\_sem | inteiro | Quantidade de consultas de pré-natal nas primeiras 12 semanas de gestação |
| nu\_consultas\_pre\_natal | inteiro | Total de consultas de pré-natal durante o período de gestação |
| nu\_consultas\_puerperio | inteiro | Quantidade de consultas com médico ou enfermeiro no período de puerpério, incluindo as consultas com os CID10 Z37 e Z38 |
| dt\_ult\_consulta\_pre\_natal | data | Data da última consulta de pré-natal durante o período de gestação |
| dt\_ult\_consulta\_puerperio | data | Data da última consulta no período de puerpério |
| nu\_medicoes\_pa | inteiro | Quantidade de medições de pressão arterial durante o período de gestação |
| nu\_medicoes\_peso\_altura | inteiro | Quantidade de dias com registro de peso e de altura durante o período de gestação |
| nu\_medicoes\_altura\_uterina | inteiro | Quantidade de medições de altura uterina durante o período de gestação |
| st\_sifilis\_1\_tri | inteiro | Situação do exame de sífilis no 1º trimestre (0 - Não; 1 - Sim; 2 - Não se aplica) |
| st\_sifilis\_3\_tri | inteiro | Situação do exame de sífilis no 3º trimestre (0 - Não; 1 - Sim; 2 - Não se aplica) |
| st\_hiv\_1\_tri | inteiro | Situação do exame de HIV no 1º trimestre (0 - Não; 1 - Sim; 2 - Não se aplica) |
| st\_hiv\_3\_tri | inteiro | Situação do exame de HIV no 3º trimestre (0 - Não; 1 - Sim; 2 - Não se aplica) |
| st\_hepatite\_b\_1\_tri | inteiro | Situação do exame de hepatite B no 1º trimestre (0 - Não; 1 - Sim; 2 - Não se aplica) |
| st\_hepatite\_c\_1\_tri | inteiro | Situação do exame de hepatite C no 1º trimestre (0 - Não; 1 - Sim; 2 - Não se aplica) |
| nu\_visitas\_dom\_pre\_natal | inteiro | Quantidade de visitas domiciliares de ACS/TACS com motivo gestante durante o período de gestação |
| nu\_visitas\_puerperio\_acs\_tacs | inteiro | Quantidade de visitas domiciliares de ACS/TACS com motivo puérpera no período de puerpério |
| nu\_consultas\_odonto\_cd\_tsb | inteiro | Quantidade de atendimentos odontológicos individuais de cirurgião-dentista ou TSB durante o período de gestação. Zero quando não há início da gestação |
| dt\_proxima\_expiracao | data | Data de reprocessamento automático, correspondente ao início do 3º trimestre. Nulo após o desfecho ou quando a gestação já está no 3º trimestre |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro |

## 4. Origem dos dados

Os blocos de origem e os grupos de códigos citados abaixo estão descritos em :link{id=RF-EDW.data_mart.origem_dados}.

Salvo indicação em contrário, todas as colunas consideram apenas os registros realizados dentro do período de gestação ou de puerpério, conforme a coluna.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| tp\_fonte\_idade\_gestacional | Registro de pré-natal do atendimento do Prontuário Eletrônico e-SUS APS | Fonte escolhida para o cálculo da idade gestacional: `DUM` ou `US`. Registrado em atendimentos de pré-natal do Prontuário Eletrônico e-SUS APS e no registro tardio |
| dt\_ultima\_dum<br />dt\_dpp\_cronologica | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Data da última menstruação registrada no atendimento individual. A DPP cronológica é calculada como DUM somada a 280 dias |
| dt\_inicio\_gestacao\_eco<br />dt\_dpp\_ecografica | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo ecografia obstétrica. A idade gestacional e a data provável do parto são obtidas do resultado do exame |
| dt\_desfecho\_gestacao<br />dt\_fim\_puerperio | Registro de pré-natal do atendimento do Prontuário Eletrônico e-SUS APS<br />:link{id=RF-EDW.tb_fat_problema_condicao} | Data de desfecho registrada no pré-natal. Na ausência dela, a data de fim do problema com CIAP2 ou CID10 do :link[grupo de desfecho de gestação]{id=RF-EDW.data_mart.origem_dados anchor=desfecho-de-gesta-o} e, na ausência desta, a própria data do atendimento. O fim do puerpério é calculado como o desfecho somado a 42 dias |
| nu\_idade\_gestacional\_desfecho | Calculada a partir de `dt_desfecho_gestacao` e da data de início da gestação | Diferença, em dias, entre a data de início da gestação, pela DUM ou pela ecografia conforme `tp_fonte_idade_gestacional`, e a data de desfecho da gestação |
| st\_alto\_risco | :link{id=RF-EDW.tb_fat_problema_condicao} | Avaliação de CIAP2 ou CID10 do :link[grupo de alto risco gestacional]{id=RF-EDW.data_mart.origem_dados anchor=alto-risco-gestacional} dentro do período da gestação |
| nu\_consultas\_pre\_natal<br />nu\_consultas\_prim\_12\_sem<br />dt\_ult\_consulta\_pre\_natal | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Consultas com CIAP2 ou CID10 de pré-natal. A coluna `nu_consultas_prim_12_sem` restringe a contagem às primeiras 12 semanas de gestação |
| nu\_consultas\_puerperio<br />dt\_ult\_consulta\_puerperio | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Consultas com CIAP2 ou CID10 do :link[grupo de desfecho de gestação]{id=RF-EDW.data_mart.origem_dados anchor=desfecho-de-gesta-o} ou com os CID10 Z370, Z371, Z372, Z373, Z374, Z375, Z376, Z377, Z379 e Z38, dentro do período de puerpério |
| nu\_medicoes\_altura\_uterina | Registro de pré-natal do atendimento do Prontuário Eletrônico e-SUS APS | Medições de altura uterina registradas em atendimentos de pré-natal do Prontuário Eletrônico e-SUS APS e no registro tardio |
| nu\_medicoes\_pa | :link[Medição de pressão arterial]{id=RF-EDW.data_mart.origem_dados anchor=3-5-medi-o-de-press-o-arterial} | Quantidade de medições de pressão arterial durante o período de gestação |
| nu\_medicoes\_peso\_altura | :link[Medição de peso e de altura]{id=RF-EDW.data_mart.origem_dados anchor=3-4-medi-o-de-peso-e-de-altura} | Quantidade de dias da gestação com registro de peso e de altura, que podem estar no mesmo atendimento ou em atendimentos diferentes. Dois atendimentos com peso e altura no mesmo dia contam uma vez |
| st\_hiv\_1\_tri<br />st\_hiv\_3\_tri | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo HIV, avaliado separadamente no 1º e no 3º trimestre |
| st\_sifilis\_1\_tri<br />st\_sifilis\_3\_tri | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo sífilis, avaliado separadamente no 1º e no 3º trimestre |
| st\_hepatite\_b\_1\_tri | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo hepatite B, avaliado no 1º trimestre |
| st\_hepatite\_c\_1\_tri | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo hepatite C, avaliado no 1º trimestre |
| nu\_visitas\_dom\_pre\_natal | :link[Visita domiciliar]{id=RF-EDW.data_mart.origem_dados anchor=3-3-visita-domiciliar} | Visitas de ACS/TACS com motivo gestante durante o período de gestação |
| nu\_visitas\_puerperio\_acs\_tacs | :link[Visita domiciliar]{id=RF-EDW.data_mart.origem_dados anchor=3-3-visita-domiciliar} | Visitas de ACS/TACS com motivo puérpera durante o período de puerpério |
| nu\_consultas\_odonto\_cd\_tsb | :link[Consulta odontológica]{id=RF-EDW.data_mart.origem_dados anchor=3-2-consulta-odontol-gica} | Atendimentos odontológicos individuais com CBO de cirurgião-dentista ou TSB durante o período de gestação |

O início da gestação é determinado pela avaliação de CIAP2 ou CID10 do :link[grupo de início de gestação]{id=RF-EDW.data_mart.origem_dados anchor=in-cio-de-gesta-o}. As aplicações de vacina dTpa relevantes para esta temática não são persistidas nesta tabela; elas estão na :link{id=RF-EDW.tb_mrt_vacina}.
