---
id: RF-EDW.data_mart
title: Data Mart
order: 5
parent: dw
---

## 1. Data Mart

O Data Mart é a camada de *serving* do DW: um conjunto de tabelas derivadas e **pré-computadas** para consumo direto por telas, consultas e relatórios do Prontuário Eletrônico e-SUS APS.

Enquanto as tabelas :link{id=RF-EDW.fatos} armazenam os eventos ocorridos e as :link{id=RF-EDW.dimensoes} os qualificam, as tabelas do Data Mart consolidam esses eventos aplicando as regras de negócio do domínio, entregando o resultado já calculado. Um processamento assíncrono percorre os fatos e materializa, por exemplo:

- o último e o penúltimo evento relevante;
- o último valor clínico registrado;
- contagens dentro de janelas temporais;
- indicadores e estados derivados;
- datas de expiração para reprocessamento.

O nome das tabelas desta camada é formado pelo prefixo `tb_mrt_` seguido do nome do respectivo assunto, por exemplo: `tb_mrt_diabetes`.

O prefixo `mrt` representa **pertencimento à camada**. Ou seja, `tb_mrt_diabetes` não significa que a tabela isoladamente constitui um data mart completo, mas sim que o assunto "diabetes" pertence ao Data Mart.

```
IMPORTANTE: as tabelas do Data Mart são atualizadas de forma assíncrona pelo processamento
do Prontuário Eletrônico e-SUS APS. Elas não refletem imediatamente as alterações realizadas no sistema.
A coluna dt_atualizacao indica quando cada registro foi atualizado pela última vez.
```

## 2. Características

:nr São produzidas por processamento assíncrono, utilizando predominantemente o DW como fonte.

:nr Aplicam as regras de negócio do domínio antes da persistência, pré-calculando informações que seriam custosas ou complexas em tempo de consulta.

:nr Contêm apenas a população relevante para a temática, e podem restringir os dados a janelas temporais específicas.

:nr Não representam o estado transacional imediato do Prontuário Eletrônico e-SUS APS.

:nr Não armazenam histórico: com exceção da :link{id=RF-EDW.tb_mrt_vacina}, cada cidadão possui um único registro corrente por temática, que é recalculado e sobrescrito a cada processamento.

:nr O grão é um contrato próprio de cada tabela e está documentado individualmente.

## 3. Organização

A :link{id=RF-EDW.tb_mrt_condicoes_saude} é a tabela base da camada. Ela possui um registro para cada cidadão e concentra as colunas `st_` que definem a quais temáticas o cidadão pertence. As demais tabelas detalham cada temática e só possuem registro para os cidadãos elegíveis a ela.

```text
                          tb_fat_* / tb_dim_*
                                   │
                                   ▼
                       tb_fat_problema_condicao
                                   │
                                   ▼
                        tb_mrt_condicoes_saude
                    (população e marcadores por temática)
                                   │
     ┌──────────────┬──────────────┼──────────────┬──────────────┐
     ▼              ▼              ▼              ▼              ▼
tb_mrt_diabetes  tb_mrt_idoso  tb_mrt_vacina   ...           tb_mrt_*
```

Todas as tabelas se relacionam com a `tb_fat_cidadao_pec` através da coluna `co_fat_cidadao_pec`.

## 4. Tabelas

| Nome da Tabela | Grão | Descrição |
| -------------- | ---- | --------- |
| :link[tb\_mrt\_condicoes\_saude]{id=RF-EDW.tb_mrt_condicoes_saude} | 1:1 com o cidadão | Tabela base do Data Mart. Concentra dados gerais de saúde e os marcadores que definem as temáticas a que cada cidadão pertence |
| :link[tb\_mrt\_desenv\_infantil]{id=RF-EDW.tb_mrt_desenv_infantil} | 1:1 com o cidadão | Acompanhamento do desenvolvimento infantil de crianças menores de 60 meses |
| :link[tb\_mrt\_diabetes]{id=RF-EDW.tb_mrt_diabetes} | 1:1 com o cidadão | Acompanhamento de cidadãos com diabetes mellitus |
| :link[tb\_mrt\_gestante\_puerpera]{id=RF-EDW.tb_mrt_gestante_puerpera} | 1:1 com o cidadão | Acompanhamento do pré-natal e do puerpério |
| :link[tb\_mrt\_hipertensao]{id=RF-EDW.tb_mrt_hipertensao} | 1:1 com o cidadão | Acompanhamento de cidadãos com hipertensão arterial |
| :link[tb\_mrt\_idoso]{id=RF-EDW.tb_mrt_idoso} | 1:1 com o cidadão | Acompanhamento da pessoa idosa, incluindo o resultado do IVCF-20 |
| :link[tb\_mrt\_saude\_bucal]{id=RF-EDW.tb_mrt_saude_bucal} | 1:1 com o cidadão | Acompanhamento da saúde bucal |
| :link[tb\_mrt\_saude\_mulher]{id=RF-EDW.tb_mrt_saude_mulher} | 1:1 com o cidadão | Acompanhamento da saúde da mulher, incluindo rastreamento de câncer de colo de útero e de mama |
| :link[tb\_mrt\_vacina]{id=RF-EDW.tb_mrt_vacina} | N:1 com o cidadão | Aplicações de vacinas relevantes para as temáticas atendidas pelo Data Mart |

## 5. Colunas comuns

As colunas abaixo aparecem em mais de uma tabela do Data Mart e possuem sempre o mesmo significado.

| Coluna | Tipo | Descrição |
| ------ | ---- | --------- |
| co\_fat\_cidadao\_pec | inteiro | Código identificador do cidadão. Campo `co_seq_fat_cidadao_pec` da `tb_fat_cidadao_pec`. Nas tabelas 1:1 é também a chave primária |
| dt\_atualizacao | data e hora | Data e hora da última atualização do registro pelo processamento. Não faz parte do grão da tabela |
| dt\_proxima\_expiracao | data | Data em que o dado mais antigo dentro da janela temporal da tabela sai dessa janela. Utilizada pelo processamento para disparar o reprocessamento automático do cidadão, sem necessidade de um novo registro no sistema. Nulo quando não há dados na janela |
