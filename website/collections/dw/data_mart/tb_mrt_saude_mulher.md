---
id: RF-EDW.tb_mrt_saude_mulher
title: Tabela de saúde da mulher
order: 7
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_saude_mulher` materializa o acompanhamento da saúde da mulher, consolidando as datas dos exames de infecções sexualmente transmissíveis e o rastreamento de câncer de colo de útero e de mama.

## 2. Regras

:nr O grão é de um registro corrente por cidadão, com relacionamento 1:1 com a `tb_fat_cidadao_pec`.

:nr Somente possuem registro os cidadãos com `st_saude_mulher` igual a 1 na :link{id=RF-EDW.tb_mrt_condicoes_saude}.

:nr A coluna `dt_ultima_consulta` considera as consultas com CIAP2 ou CID10 do :link[grupo de saúde sexual e reprodutiva]{id=RF-EDW.data_mart.origem_dados anchor=sa-de-sexual-e-reprodutiva}.

:nr As colunas `dt_hiv`, `dt_sifilis`, `dt_hepatite_b` e `dt_hepatite_c` correspondem à data mais recente entre o registro de exame e o registro de procedimento equivalente.

:nr O rastreamento é registrado em dois momentos distintos: a **solicitação** do exame e a **avaliação** do resultado, cada um com sua própria data.

:nr As colunas `ds_proc_solic_colo_ut` e `ds_proc_aval_colo_ut` armazenam a descrição do procedimento correspondente, obtida do campo `ds_proced` da `tb_dim_procedimento`.

:nr As colunas `dt_ult_solic_hpv_colo_ut` e `dt_ult_aval_hpv_colo_ut` consideram apenas o procedimento SIGTAP 02.02.10.025-1 - Exame molecular de detecção de HPV, que tem janela de 60 meses na boa prática de rastreamento do câncer do colo do útero do indicador C7. Esse procedimento não preenche as colunas `dt_ult_solic_ca_colo_ut` e `dt_ult_aval_ca_colo_ut`, cujos procedimentos têm janela de 36 meses.

:nr Esta tabela não possui a coluna `dt_proxima_expiracao`, pois nenhuma de suas colunas utiliza janela temporal.

## 3. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Chave primária da tabela. Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| dt\_ultima\_consulta | data | Data da última consulta com CIAP2 ou CID10 do :link[grupo de saúde sexual e reprodutiva]{id=RF-EDW.data_mart.origem_dados anchor=sa-de-sexual-e-reprodutiva} |
| dt\_hiv | data | Data mais recente entre exame e procedimento de HIV |
| dt\_sifilis | data | Data mais recente entre exame e procedimento de sífilis |
| dt\_hepatite\_b | data | Data mais recente entre exame e procedimento de hepatite B |
| dt\_hepatite\_c | data | Data mais recente entre exame e procedimento de hepatite C |
| dt\_ult\_solic\_ca\_colo\_ut | data | Data da última solicitação de exame de câncer de colo de útero |
| ds\_proc\_solic\_colo\_ut | texto | Descrição do procedimento solicitado de câncer de colo de útero. Campo `ds_proced` da `tb_dim_procedimento` |
| dt\_ult\_aval\_ca\_colo\_ut | data | Data da última avaliação de exame de câncer de colo de útero |
| ds\_proc\_aval\_colo\_ut | texto | Descrição do procedimento avaliado de câncer de colo de útero. Campo `ds_proced` da `tb_dim_procedimento` |
| dt\_ult\_solic\_hpv\_colo\_ut | data | Data da última solicitação do exame molecular de detecção de HPV (02.02.10.025-1) |
| dt\_ult\_aval\_hpv\_colo\_ut | data | Data da última avaliação do exame molecular de detecção de HPV (02.02.10.025-1) |
| dt\_ult\_solic\_ca\_mama | data | Data da última solicitação de mamografia |
| dt\_ult\_aval\_ca\_mama | data | Data da última avaliação de mamografia |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro |

## 4. Origem dos dados

Os blocos de origem e os grupos de códigos citados abaixo estão descritos em :link{id=RF-EDW.data_mart.origem_dados}.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| dt\_ultima\_consulta | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Última consulta com CIAP2 ou CID10 do :link[grupo de saúde sexual e reprodutiva]{id=RF-EDW.data_mart.origem_dados anchor=sa-de-sexual-e-reprodutiva} |
| dt\_hiv | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo HIV. É persistida a data mais recente entre o exame avaliado e o procedimento registrado |
| dt\_sifilis | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo sífilis. É persistida a data mais recente entre o exame avaliado e o procedimento registrado |
| dt\_hepatite\_b | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo hepatite B. É persistida a data mais recente entre o exame avaliado e o procedimento registrado |
| dt\_hepatite\_c | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo hepatite C. É persistida a data mais recente entre o exame avaliado e o procedimento registrado |
| dt\_ult\_solic\_ca\_colo\_ut<br />ds\_proc\_solic\_colo\_ut | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo rastreio de câncer de colo de útero, considerando a **solicitação** do exame. São persistidas a data e a descrição do procedimento solicitado |
| dt\_ult\_aval\_ca\_colo\_ut<br />ds\_proc\_aval\_colo\_ut | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo rastreio de câncer de colo de útero, considerando a **avaliação** do resultado. São persistidas a data e a descrição do procedimento avaliado |
| dt\_ult\_solic\_hpv\_colo\_ut<br />dt\_ult\_aval\_hpv\_colo\_ut | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo exame molecular de HPV, considerando separadamente a **solicitação** do exame e a **avaliação** do resultado |
| dt\_ult\_solic\_ca\_mama | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo rastreio de câncer de mama, considerando a solicitação do exame |
| dt\_ult\_aval\_ca\_mama | :link[Exame ou procedimento identificado por SIGTAP]{id=RF-EDW.data_mart.origem_dados anchor=3-6-exame-ou-procedimento-identificado-por-sigtap} | Grupo rastreio de câncer de mama, considerando a avaliação do resultado |

As aplicações de vacina HPV relevantes para esta temática não são persistidas nesta tabela. Elas estão na :link{id=RF-EDW.tb_mrt_vacina}.
