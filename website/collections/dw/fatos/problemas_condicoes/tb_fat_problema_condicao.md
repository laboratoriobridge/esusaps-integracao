---
id: RF-EDW.tb_fat_problema_condicao
title: Tabela fato dos problemas e condições
order: 0
parent: RF-EDW.problemas_condicoes
---

## 1. Objetivo

A tabela `tb_fat_problema_condicao` é populada sempre que registros de problemas e condições são processados, independente da estratégia de negócio que os originou. Ela reúne, em uma única estrutura, os registros mantidos nas tabelas fato de cada origem, preservando o grão e a natureza dos dados.

```
IMPORTANTE: as tabelas fato específicas de cada estratégia de negócio continuam sendo populadas
em paralelo a esta tabela, de forma temporária. Futuramente os problemas e condições passarão a
ser registrados somente na tb_fat_problema_condicao, e as tabelas específicas serão descontinuadas.
Novas consultas e relatórios devem utilizar esta tabela.
```

## 2. Regras

:nr A `tb_fat_problema_condicao` é preenchida quando são processados:

- Registros de problemas e/ou condições em um atendimento individual;
- Registros de problemas e/ou condições em um atendimento odontológico individual;
- Registros de problemas e/ou condições em um atendimento domiciliar.

:nr Cada registro corresponde a uma **evolução** de um problema ou condição em uma das fontes. O relacionamento com a `tb_fat_cidadao_pec` é N:1.

:nr A coluna `nu_uuid_problema` identifica a mesma condição ao longo de todas as suas evoluções. Dentro de um mesmo `nu_uuid_problema`, o maior valor de `co_sequencial_evolucao` corresponde à evolução mais recente.

:nr As colunas `nu_uuid_problema` e `co_sequencial_evolucao` admitem valor nulo enquanto existirem dados históricos anteriores à adoção desses identificadores.

:nr A coluna `co_tipo_fonte` identifica a estratégia de negócio que originou o registro e determina como a coluna `co_fat_atendimento` deve ser interpretada:

| co\_tipo\_fonte | Estratégia de negócio | Tabela fato de origem | Tabela referenciada por co\_fat\_atendimento |
| --------------- | --------------------- | --------------------- | -------------------------------------------- |
| 1 | :link{id=RF-EDW.atendimento_individual} | `tb_fat_atd_ind_problemas` | `tb_fat_atendimento_individual` |
| 2 | :link{id=RF-EDW.atendimento_odontologico_individual} | `tb_fat_atend_odonto_problemas` | `tb_fat_atendimento_odonto` |
| 3 | :link{id=RF-EDW.atendimento_domiciliar} | `tb_fat_atend_dom_prob_cond` | `tb_fat_atendimento_domiciliar` |

:nr A coluna `co_fat_cidadao_pec` permanece nula até a etapa do processamento que resolve a referência do cidadão nos fatos. As colunas `nu_cns` e `nu_cpf_cidadao` preservam os identificadores como vieram no modelo de informação e são utilizadas nessa resolução.

:nr As colunas `co_dim_turno`, `co_dim_cbo_2`, `co_dim_equipe_2`, `co_dim_profissional_2` e `co_dim_unidade_saude_2` só são preenchidas pelas fontes que possuem a informação correspondente. O turno, por exemplo, é preenchido apenas pela fonte domiciliar.

:nr Além das chaves para as dimensões, a tabela mantém colunas **desnormalizadas** com os códigos de CIAP, CID, situação do problema, tipo de origem e CBO, dispensando o *join* na consulta. Essas colunas ficam nulas quando a informação não existe no registro de origem.

## 3. Fatos

### 3.1 Metadados dos fatos

| Coluna DW | Referência LEDI | Referência sistema |
| --------- | --------------- | ------------------ |
| co\_seq\_fat\_problema\_condicao | - | Código de identificação sequencial criado automaticamente pelo sistema |
| co\_fat\_cidadao\_pec | - | Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec` |
| co\_fat\_atendimento | - | Código do atendimento na tabela de origem, interpretado conforme o `co_tipo_fonte` |
| co\_tipo\_fonte | - | Estratégia de negócio que originou o registro (1 - Atendimento Individual; 2 - Atendimento Odontológico; 3 - Atendimento Domiciliar) |
| nu\_uuid\_problema | uuidProblema | Código identificador único do problema ou condição. Identifica a mesma condição ao longo das suas evoluções |
| co\_unico\_evolucao | uuidEvolucaoProblema | Código identificador único da evolução do problema ou condição |
| co\_sequencial\_evolucao | coSequencialEvolucao | Código sequencial da evolução dentro do próprio problema ou condição. O maior valor dentro de um mesmo `nu_uuid_problema` corresponde à última evolução |
| nu\_uuid\_ficha | uuidFicha | Identificador universalmente único do modelo de informação de origem do registro |
| nu\_uuid\_dado\_transp | :link[uuidDadoSerializado]{id=camada-transporte anchor=1-uuiddadoserializado} | Identificador universalmente único da camada de transporte de dados |
| nu\_atendimento | - | Número do atendimento no modelo de informação de origem. Um modelo de informação pode conter mais de um atendimento |
| nu\_cns | cnsCidadao | CNS do cidadão como veio no modelo de informação |
| nu\_cpf\_cidadao | cpfCidadao | CPF do cidadão como veio no modelo de informação |

### 3.2 Métricas dos fatos

| Coluna DW | Referência LEDI | Referência sistema |
| --------- | --------------- | ------------------ |
| st\_avaliado | isAvaliado | Indica se o problema ou condição foi avaliado durante o atendimento (0 - Não; 1 - Sim) |
| nu\_ciap | - | Código CIAP do problema ou condição, desnormalizado do campo `nu_ciap` da `tb_dim_ciap`. Nulo quando o problema não possui CIAP |
| nu\_cid | - | Código CID10 do problema ou condição, desnormalizado do campo `nu_cid` da `tb_dim_cid`. Nulo quando o problema não possui CID |
| nu\_identificador\_situacao | - | Identificador da situação do problema ou condição na evolução, por exemplo 0 para "Ativo" e 1 para "Latente". Desnormalizado da `tb_dim_situacao_problema` |
| nu\_identificador\_origem | - | Identificador do tipo de origem do dado de transporte, por exemplo "CRIADO\_LOCAL". Desnormalizado da `tb_dim_tipo_origem_dado_transp` |
| nu\_cbo | - | Código CBO do profissional principal, desnormalizado do campo `nu_cbo` da `tb_dim_cbo` |

Referências LEDI: :link[Modelo de Informação de Atendimento Individual]{id=dicionario-fai}, :link[Modelo de Informação de Atendimento Odontológico Individual]{id=dicionario-fao} e :link[Modelo de Informação de Atendimento Domiciliar]{id=dicionario-fad}.

## 4. Dimensões da tabela

| Coluna DW | Dimensão referência |
| --------- | ------------------- |
| co\_dim\_tempo | Data da evolução do problema ou condição. Campo `co_seq_dim_tempo` da `tb_dim_tempo` |
| co\_dim\_data\_inicio\_problema | Data de início do problema ou condição. Campo `co_seq_dim_tempo` da `tb_dim_tempo` |
| co\_dim\_data\_fim\_problema | Data de fim do problema ou condição. Campo `co_seq_dim_tempo` da `tb_dim_tempo` |
| co\_dim\_ciap | Código de identificação do CIAP do problema ou condição. Campo `co_seq_dim_ciap` da `tb_dim_ciap` |
| co\_dim\_cid | Código de identificação do CID10 do problema ou condição. Campo `co_seq_dim_cid` da `tb_dim_cid` |
| co\_dim\_situacao\_problema | Código de identificação da situação do problema ou condição na evolução. Campo `co_seq_dim_situacao` da `tb_dim_situacao_problema` |
| co\_dim\_tipo\_origem\_dado\_transp | Código de identificação do tipo de origem do dado de transporte. Campo `co_seq_dim_tp_orgm_dado_transp` da `tb_dim_tipo_origem_dado_transp` |
| co\_dim\_cds\_tipo\_origem | Código de identificação do tipo de origem do registro. Campo `co_seq_dim_tipo_origem` da `tb_dim_tipo_origem` |
| co\_dim\_tipo\_ficha | Código de identificação do tipo de modelo de informação. Campo `co_seq_dim_tipo_ficha` da `tb_dim_tipo_ficha` |
| co\_dim\_municipio | Código de identificação do município. Campo `co_seq_dim_municipio` da `tb_dim_municipio` |
| co\_dim\_turno | Código de identificação do turno do atendimento. Campo `co_seq_dim_turno` da `tb_dim_turno` |
| co\_dim\_profissional\_1 | Código de identificação do profissional principal. Campo `co_seq_dim_profissional` da `tb_dim_profissional` |
| co\_dim\_profissional\_2 | Código de identificação do segundo profissional. Campo `co_seq_dim_profissional` da `tb_dim_profissional` |
| co\_dim\_cbo\_1 | Código de identificação do CBO do profissional principal. Campo `co_seq_dim_cbo` da `tb_dim_cbo` |
| co\_dim\_cbo\_2 | Código de identificação do CBO do segundo profissional. Campo `co_seq_dim_cbo` da `tb_dim_cbo` |
| co\_dim\_equipe\_1 | Código de identificação da equipe do profissional principal. Campo `co_seq_dim_equipe` da `tb_dim_equipe` |
| co\_dim\_equipe\_2 | Código de identificação da equipe do segundo profissional. Campo `co_seq_dim_equipe` da `tb_dim_equipe` |
| co\_dim\_unidade\_saude\_1 | Código de identificação da unidade de saúde do profissional principal. Campo `co_seq_dim_unidade_saude` da `tb_dim_unidade_saude` |
| co\_dim\_unidade\_saude\_2 | Código de identificação da unidade de saúde do segundo profissional. Campo `co_seq_dim_unidade_saude` da `tb_dim_unidade_saude` |
