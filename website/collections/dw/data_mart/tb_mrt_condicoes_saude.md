---
id: RF-EDW.tb_mrt_condicoes_saude
title: Tabela base de condições de saúde
order: 0
parent: RF-EDW.data_mart
---

## 1. Objetivo

A `tb_mrt_condicoes_saude` é a tabela base do :link{id=RF-EDW.data_mart}. Ela possui um registro para cada cidadão processado e cumpre dois papéis:

- concentrar dados gerais de saúde do cidadão, como os últimos atendimentos e as últimas medições antropométricas e de pressão arterial;
- materializar os marcadores (colunas `st_`) que definem a quais temáticas o cidadão pertence.

As demais tabelas do Data Mart partem da população definida nesta tabela e só possuem registro para os cidadãos elegíveis à respectiva temática.

## 2. Regras

:nr O grão é de um registro corrente por cidadão, com relacionamento 1:1 com a `tb_fat_cidadao_pec`.

:nr As colunas de último atendimento são classificadas pelo CBO da lotação do profissional que realizou o atendimento.

:nr A coluna `dt_ultimo_atendimento` corresponde à maior data entre `dt_ultimo_atend_medico`, `dt_ultimo_atend_enfermagem` e `dt_ultimo_atend_odonto`.

:nr As colunas de último procedimento e de últimas práticas de cuidado seguem o conceito de pessoa acompanhada do componente de vínculo e acompanhamento territorial (CVAT) e são utilizadas pelo Acompanhamento de pessoas vinculadas. As regras estão descritas na [seção 6](#6-ltimo-procedimento-e-pr-ticas-de-cuidado).

:nr A população da tabela é composta por todos os cidadãos vinculados a alguma equipe, conforme a :link{id=RF-EDW.tb_ods_cidadaos_vinculados}.

:nr As colunas `st_` são os marcadores de pertencimento às temáticas e seguem os [critérios de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas). Um mesmo cidadão pode pertencer a mais de uma temática simultaneamente.

:nr A coluna `dt_proxima_expiracao` cumpre nesta tabela o mesmo papel das colunas de mesmo nome das tabelas temáticas, e adicionalmente contempla a próxima transição etária do cidadão. A transição etária não gera modelo de informação nem expiração de evento, por isso precisa ser registrada nesta tabela, onde todo cidadão vinculado possui registro.

## 3. Critérios de inclusão nas temáticas

Cada coluna `st_` recebe o valor 1 quando o cidadão atende ao critério de inclusão da respectiva temática, e 0 caso contrário. É esse marcador que determina se o cidadão terá registro na tabela temática correspondente.

| Coluna | Temática | Critério de inclusão | Avaliado a partir de |
| ------ | -------- | -------------------- | -------------------- |
| st\_diabetes | :link[Diabetes]{id=RF-EDW.tb_mrt_diabetes} | Cidadão que em algum momento teve avaliação de CIAP2 ou CID10 pertencente ao :link[grupo de condições de diabetes]{id=RF-EDW.data_mart.origem_dados anchor=condi-es-de-diabetes} | :link{id=RF-EDW.tb_fat_problema_condicao}, contemplando problemas e condições do atendimento individual, odontológico e domiciliar |
| st\_hipertensao | :link[Hipertensão]{id=RF-EDW.tb_mrt_hipertensao} | Cidadão que em algum momento teve avaliação de CIAP2 ou CID10 pertencente ao :link[grupo de condições de hipertensão]{id=RF-EDW.data_mart.origem_dados anchor=condi-es-de-hipertens-o} | :link{id=RF-EDW.tb_fat_problema_condicao}, contemplando problemas e condições do atendimento individual, odontológico e domiciliar |
| st\_idoso | :link[Pessoa Idosa]{id=RF-EDW.tb_mrt_idoso} | Cidadão com 60 anos de idade ou mais | Data de nascimento do cadastro do cidadão |
| st\_desenvolvimento\_infantil | :link[Desenvolvimento Infantil]{id=RF-EDW.tb_mrt_desenv_infantil} | Cidadão de 0 a 4 anos de idade, ou seja, com menos de 60 meses | Data de nascimento do cadastro do cidadão |
| st\_saude\_bucal | :link[Saúde Bucal]{id=RF-EDW.tb_mrt_saude_bucal} | Cidadão com registro de alguma consulta odontológica | Fato de :link[atendimento odontológico individual]{id=RF-EDW.atendimento_odontologico_individual} |
| st\_saude\_mulher | :link[Saúde da Mulher]{id=RF-EDW.tb_mrt_saude_mulher} | Cidadão de 14 a 69 anos de idade que atenda a **uma** das condições: sexo feminino, exceto quando a identidade de gênero for "mulher transgênero"; sexo indeterminado, independente da identidade de gênero; ou sexo masculino com identidade de gênero "homem transgênero" | Sexo, identidade de gênero e data de nascimento do cadastro do cidadão |
| st\_gestante\_puerpera | :link[Gestação e Puerpério]{id=RF-EDW.tb_mrt_gestante_puerpera} | Cidadão com pré-natal ativo no módulo de atendimento do Prontuário Eletrônico e-SUS APS | Registro de pré-natal do atendimento do Prontuário Eletrônico e-SUS APS |

A avaliação dos critérios é refeita a cada processamento. Um cidadão pode entrar ou sair de uma temática ao longo do tempo, seja por transição etária, seja por novos registros clínicos.

## 4. Estrutura

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Chave primária da tabela. Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| dt\_ultimo\_atend\_medico | data | Data do último atendimento com profissional médico |
| dt\_ultimo\_atend\_enfermagem | data | Data do último atendimento com profissional enfermeiro |
| dt\_ultimo\_atend\_odonto | data | Data do último atendimento com cirurgião-dentista |
| dt\_ultimo\_atendimento | data | Data do último atendimento, sendo a maior data entre médico, enfermagem e odontológico |
| dt\_ultima\_visita | data | Data da última visita domiciliar |
| nu\_ultimo\_peso | texto | Valor do último peso registrado |
| dt\_ultima\_medicao\_peso | data | Data da última medição de peso |
| nu\_ultima\_altura | texto | Valor da última altura registrada |
| dt\_ultima\_medicao\_altura | data | Data da última medição de altura |
| nu\_ultima\_pressao\_arterial | texto | Valor da última pressão arterial registrada |
| dt\_ultima\_medicao\_pa | data | Data da última medição de pressão arterial |
| st\_diabetes | inteiro | Se o cidadão pertence à temática de diabetes, conforme o [critério de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas) (0 - Não; 1 - Sim) |
| st\_hipertensao | inteiro | Se o cidadão pertence à temática de hipertensão, conforme o [critério de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas) (0 - Não; 1 - Sim) |
| st\_idoso | inteiro | Se o cidadão pertence à temática da pessoa idosa, conforme o [critério de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas) (0 - Não; 1 - Sim) |
| st\_desenvolvimento\_infantil | inteiro | Se o cidadão pertence à temática de desenvolvimento infantil, conforme o [critério de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas) (0 - Não; 1 - Sim) |
| st\_saude\_bucal | inteiro | Se o cidadão pertence à temática de saúde bucal, conforme o [critério de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas) (0 - Não; 1 - Sim) |
| st\_saude\_mulher | inteiro | Se o cidadão pertence à temática de saúde da mulher, conforme o [critério de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas) (0 - Não; 1 - Sim) |
| st\_gestante\_puerpera | inteiro | Se o cidadão pertence à temática de gestação e puerpério, conforme o [critério de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas) (0 - Não; 1 - Sim) |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro |
| st\_lookup\_etl | inteiro | Coluna de controle interno do processamento. Indica se o registro precisa ser reprocessado (0 - Não; 1 - Sim) |
| ds\_vigencia\_bolsa\_familia | texto | Vigência do Bolsa Família no padrão `AAAA0S`, por exemplo `202401`. Preenchida somente quando o cidadão é beneficiário |
| dt\_ultimo\_procedimento | data | Data do último procedimento ou vacinação feito fora de atendimento individual ou odontológico. Nulo quando não há registro |
| tp\_ultimo\_procedimento | texto | Tipo do último procedimento (`VACINACAO` ou `PROCEDIMENTO`). Nulo quando `dt_ultimo_procedimento` é nula |
| dt\_ultima\_pratica\_cuidado | data | Data da prática de cuidado mais recente. Nulo quando não há registro |
| tp\_ultima\_pratica\_cuidado | texto | Tipo da prática de cuidado mais recente (`ATEND_INDIVIDUAL`, `ATEND_ODONTOLOGICO`, `VISITA_DOMICILIAR`, `ATIVIDADE_COLETIVA` ou `CONSUMO_ALIMENTAR`). Nulo quando `dt_ultima_pratica_cuidado` é nula |
| dt\_penultima\_pratica\_cuidado | data | Data da prática de cuidado anterior à de `dt_ultima_pratica_cuidado`, que pode ser do mesmo dia. Nulo quando há menos de duas práticas |
| tp\_penultima\_pratica\_cuidado | texto | Tipo da prática de cuidado de `dt_penultima_pratica_cuidado`, com os mesmos valores de `tp_ultima_pratica_cuidado`. Nulo quando `dt_penultima_pratica_cuidado` é nula |
| dt\_proxima\_expiracao | data | Menor data futura em que algum dado do registro vence e as temáticas do cidadão precisam ser reavaliadas, incluindo a próxima transição etária. Nulo quando nenhum vencimento se aplica, como no caso de cidadão sem data de nascimento conhecida ou acima do último limite de idade |

## 5. Origem dos dados

Os blocos de origem citados na coluna "Origem" estão descritos em :link{id=RF-EDW.data_mart.origem_dados}, que detalha os fatos consultados e os locais do sistema onde a informação pode ser registrada.

| Colunas | Origem | Regra de seleção |
| ------- | ------ | ---------------- |
| dt\_ultimo\_atend\_medico<br />dt\_ultimo\_atend\_enfermagem | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem} | Data do último atendimento de cada categoria profissional, sem filtro de CIAP ou CID |
| dt\_ultimo\_atend\_odonto | :link[Consulta odontológica]{id=RF-EDW.data_mart.origem_dados anchor=3-2-consulta-odontol-gica} | Data do último atendimento odontológico |
| dt\_ultimo\_atendimento | :link[Consulta médica ou de enfermagem]{id=RF-EDW.data_mart.origem_dados anchor=3-1-consulta-m-dica-ou-de-enfermagem}<br />:link[Consulta odontológica]{id=RF-EDW.data_mart.origem_dados anchor=3-2-consulta-odontol-gica} | Maior data entre as três colunas anteriores. Não consulta os fatos diretamente |
| dt\_ultima\_visita | :link[Visita domiciliar]{id=RF-EDW.data_mart.origem_dados anchor=3-3-visita-domiciliar} | Data da última visita domiciliar, sem filtro de motivo |
| nu\_ultimo\_peso<br />dt\_ultima\_medicao\_peso<br />nu\_ultima\_altura<br />dt\_ultima\_medicao\_altura | :link[Medição de peso e de altura]{id=RF-EDW.data_mart.origem_dados anchor=3-4-medi-o-de-peso-e-de-altura} | Último valor registrado de cada medida e a respectiva data. Peso e altura são avaliados de forma independente, não sendo exigido registro simultâneo |
| nu\_ultima\_pressao\_arterial<br />dt\_ultima\_medicao\_pa | :link[Medição de pressão arterial]{id=RF-EDW.data_mart.origem_dados anchor=3-5-medi-o-de-press-o-arterial} | Último valor de pressão arterial registrado e a respectiva data |
| ds\_vigencia\_bolsa\_familia | Importação do Bolsa Família | Não possui fato de origem no DW. A vigência é obtida da importação do arquivo de beneficiários do Bolsa Família |
| dt\_ultimo\_procedimento<br />tp\_ultimo\_procedimento | Fatos de :link[vacinação]{id=RF-EDW.vacinacao} e de procedimentos | Registro mais recente de vacinação (MIV) ou de procedimentos (MIP), conforme a [seção 6](#6-ltimo-procedimento-e-pr-ticas-de-cuidado) |
| dt\_ultima\_pratica\_cuidado<br />tp\_ultima\_pratica\_cuidado<br />dt\_penultima\_pratica\_cuidado<br />tp\_penultima\_pratica\_cuidado | Fatos de atendimento individual, atendimento odontológico individual, visita domiciliar e territorial, atividade coletiva e marcadores de consumo alimentar | Duas práticas de cuidado mais recentes, conforme a [seção 6](#6-ltimo-procedimento-e-pr-ticas-de-cuidado) |
| st\_diabetes<br />st\_hipertensao<br />st\_idoso<br />st\_desenvolvimento\_infantil<br />st\_saude\_bucal<br />st\_saude\_mulher<br />st\_gestante\_puerpera | [Critérios de inclusão](#3-crit-rios-de-inclus-o-nas-tem-ticas) | Marcadores de pertencimento às temáticas, avaliados segundo os critérios de inclusão |

## 6. Último procedimento e práticas de cuidado

:nr Para o CVAT, a pessoa acompanhada é aquela com mais de um contato assistencial no período, sendo pelo menos um deles uma prática de cuidado: duas práticas de cuidado, ou uma prática de cuidado e um procedimento. As colunas desta seção permitem aplicar essa regra para qualquer período.

:nr O último procedimento considera os registros de vacinação (Modelo de informação de vacinação - MIV), com o tipo `VACINACAO`, e de procedimentos (Modelo de informação de procedimentos - MIP), com o tipo `PROCEDIMENTO`. Quando há os dois tipos na mesma data, prevalece `VACINACAO`.

:nr No último procedimento, são desconsiderados:

- os registros feitos dentro de um atendimento individual ou odontológico, já que nesses casos conta apenas a prática de cuidado;
- a transcrição de caderneta e a escuta inicial.

:nr As práticas de cuidado consideram os registros dos seguintes modelos de informação:

| Tipo | Modelo de informação | Regra |
| ---- | -------------------- | ----- |
| ATEND\_INDIVIDUAL | Modelo de informação do atendimento individual (MIAI) | - |
| ATEND\_ODONTOLOGICO | Modelo de informação do atendimento odontológico individual (MIAOI) | - |
| VISITA\_DOMICILIAR | Modelo de informação da visita domiciliar e territorial (MIVDT) | Apenas visitas com desfecho "Visita realizada" |
| ATIVIDADE\_COLETIVA | Modelo de informação da atividade coletiva (MIAC) | Apenas quando o cidadão estiver identificado como participante |
| CONSUMO\_ALIMENTAR | Modelo de informação dos marcadores de consumo alimentar (MIMCA) | Apenas em dia sem outra prática de cuidado |

:nr É contada uma prática de cuidado por tipo e por dia. A última e a penúltima prática são definidas pela data do registro, da mais recente para a mais antiga, independentemente do tipo, e podem ser do mesmo dia. Nesse caso, a ordem entre os tipos segue a ordem da tabela acima.

:nr Registros de vacinação e de procedimentos vinculados a um atendimento não alteram a contagem de práticas de cuidado.

:nr Nas colunas desta seção, são desconsiderados os registros excluídos ou cancelados e os registros com data posterior à data de processamento.
