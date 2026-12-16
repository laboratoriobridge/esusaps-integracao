---
id: RF-EDW.ods
title: ODS
order: 4
parent: dw
---

## 1. ODS (*Operational Data Store*)

O ODS é a camada que mantém o **estado operacional corrente** do e-SUS APS PEC de forma integrada e pronta para consulta. Suas tabelas são alimentadas a partir da base transacional (OLTP) do PEC e não são derivadas da consolidação dos fatos do DW.

Os dados são populados de forma legível para o usuário, utilizando as regras de negócio estabelecidas pelo PEC. São utilizados pelo próprio e-SUS APS na construção de relatórios internos, porém nada impede que sejam utilizados também para construir relatórios dinâmicos.

Diferente das tabelas :link{id=RF-EDW.fatos}, o ODS **não armazena histórico de eventos**: cada registro representa a situação corrente da entidade e é atualizado à medida que os dados de origem mudam.

Diferente das tabelas do :link{id=RF-EDW.data_mart}, o ODS **não é moldado por uma funcionalidade específica**: seu conteúdo representa o cadastro/estado corrente de forma reutilizável, podendo ser consumido por diferentes relatórios e consultas.

O nome das tabelas desta camada é formado pelo prefixo `tb_ods_` seguido do nome do respectivo assunto, por exemplo: `tb_ods_cidadaos_vinculados`.

```
IMPORTANTE: até a versão 5.5.25 do e-SUS APS PEC esta seção era denominada "Visualizações".
A tabela tb_acomp_cidadaos_vinculados foi renomeada para tb_ods_cidadaos_vinculados.
```

## 2. Características

:nr São alimentadas a partir do caminho OLTP do PEC.

:nr Representam cadastro/estado corrente, com um registro por entidade.

:nr Não preservam histórico de eventos nem versões anteriores do mesmo registro.

:nr Integram informações de múltiplas tabelas transacionais em uma estrutura única, legível e otimizada para consulta.

:nr Podem ser utilizadas na construção de relatórios dinâmicos.

## 3. Tabelas

A camada de ODS é composta pelas seguintes tabelas:

| Nome da Tabela | Descrição |
| -------------- | --------- |
| :link[tb\_ods\_cidadaos\_vinculados]{id=RF-EDW.tb_ods_cidadaos_vinculados} | Utilizada para identificar todos os cadastros de cidadãos que são acompanhados por alguma equipe. O uso dessa tabela é sugerido quando houver necessidade de criar relatórios que listam dados dos cidadãos ou que desejam filtrar cidadãos de determinadas equipes, garantindo assim uma consistência com os dados apresentados pelo PEC |
