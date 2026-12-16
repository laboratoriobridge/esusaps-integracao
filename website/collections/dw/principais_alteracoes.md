---
id: principais_alteracoes_dw
title: Principais alterações entre versões
order: 0
parent: dw
---

Este documento relata as principais alterações entre as versões do DW.

### Principais alterações da v.5.6.7 para a v.5.6.8 do e-SUS APS:

:nr Inclusão de campos na :link[tb\_mrt\_condicoes\_saude]{id=RF-EDW.tb_mrt_condicoes_saude}, com o último procedimento e as duas últimas práticas de cuidado do cidadão, conforme o conceito de pessoa acompanhada do componente de vínculo e acompanhamento territorial (CVAT):

- dt\_ultimo\_procedimento e tp\_ultimo\_procedimento;
- dt\_ultima\_pratica\_cuidado e tp\_ultima\_pratica\_cuidado;
- dt\_penultima\_pratica\_cuidado e tp\_penultima\_pratica\_cuidado.

:nr Inclusão de campos para as boas práticas dos indicadores C2 a C7:

- :link[tb\_mrt\_desenv\_infantil]{id=RF-EDW.tb_mrt_desenv_infantil}: dt\_30\_dias\_vida, dt\_6\_meses\_vida, dt\_primeira\_conslt\_presencial, dt\_primeira\_visita\_acs\_tacs e dt\_segunda\_visita\_acs\_tacs;
- :link[tb\_mrt\_diabetes]{id=RF-EDW.tb_mrt_diabetes}: dt\_ultima\_medicao\_peso\_altura;
- :link[tb\_mrt\_gestante\_puerpera]{id=RF-EDW.tb_mrt_gestante_puerpera}: nu\_visitas\_puerperio\_acs\_tacs e nu\_consultas\_odonto\_cd\_tsb;
- :link[tb\_mrt\_hipertensao]{id=RF-EDW.tb_mrt_hipertensao}: dt\_ultima\_medicao\_peso\_altura;
- :link[tb\_mrt\_idoso]{id=RF-EDW.tb_mrt_idoso}: dt\_ultima\_consulta;
- :link[tb\_mrt\_saude\_mulher]{id=RF-EDW.tb_mrt_saude_mulher}: dt\_ult\_solic\_hpv\_colo\_ut e dt\_ult\_aval\_hpv\_colo\_ut, com o exame molecular de detecção de HPV (02.02.10.025-1);
- :link[tb\_mrt\_vacina]{id=RF-EDW.tb_mrt_vacina}: nu\_idade\_gestacional\_semanas, com a idade gestacional na aplicação da dTpa.

:nr Alteração de regras de campos existentes:

- Visitas domiciliares de hipertensão, diabetes e pessoa idosa (últimos 36 meses): passam a considerar apenas visitas de ACS ou TACS, e a penúltima visita passa a ser a visita mais recente feita 30 ou mais dias antes da última;
- nu\_visitas\_dom\_24m da :link[tb\_mrt\_desenv\_infantil]{id=RF-EDW.tb_mrt_desenv_infantil} e nu\_visitas\_dom\_pre\_natal da :link[tb\_mrt\_gestante\_puerpera]{id=RF-EDW.tb_mrt_gestante_puerpera}: passam a considerar apenas visitas de ACS ou TACS;
- nu\_consultas\_puerperio e dt\_ult\_consulta\_puerperio da :link[tb\_mrt\_gestante\_puerpera]{id=RF-EDW.tb_mrt_gestante_puerpera}: passam a considerar também os CID10 Z37 e Z38;
- nu\_medicoes\_peso\_altura\_12m da :link[tb\_mrt\_idoso]{id=RF-EDW.tb_mrt_idoso}, nu\_medicoes\_peso\_altura da :link[tb\_mrt\_gestante\_puerpera]{id=RF-EDW.tb_mrt_gestante_puerpera} e nu\_medicoes\_peso\_altura\_24m da :link[tb\_mrt\_desenv\_infantil]{id=RF-EDW.tb_mrt_desenv_infantil}: passam a contar os dias com registro de peso e de altura, no mesmo atendimento ou em atendimentos diferentes.

:nr Remoção de campos que deixaram de ser utilizados. Consultas e relatórios que utilizavam esses campos devem ser atualizados:

- :link[tb\_mrt\_desenv\_infantil]{id=RF-EDW.tb_mrt_desenv_infantil}: dt\_primeira\_consulta, substituído por dt\_primeira\_conslt\_presencial, e dt\_primeira\_visita e dt\_segunda\_visita, substituídos por dt\_primeira\_visita\_acs\_tacs e dt\_segunda\_visita\_acs\_tacs;
- :link[tb\_mrt\_gestante\_puerpera]{id=RF-EDW.tb_mrt_gestante_puerpera}: nu\_consultas\_odonto, substituído por nu\_consultas\_odonto\_cd\_tsb, e nu\_visitas\_dom\_puerperio, substituído por nu\_visitas\_puerperio\_acs\_tacs.

### Principais alterações da v.5.6.3 para a v.5.6.4 do e-SUS APS:

:nr Remoção do campo co\_fat\_cidadao\_pec da :link[tb\_ods\_cidadaos\_vinculados]{id=RF-EDW.tb_ods_cidadaos_vinculados}, pois o reprocessamento dos relatórios recria a `tb_fat_cidadao_pec` com novos códigos. Consultas e relatórios que utilizavam esse campo para relacionar o cidadão às tabelas fato devem utilizar o campo co\_cidadao, que corresponde ao campo de mesmo nome da `tb_fat_cidadao_pec`. Como um cidadão pode ter mais de um registro na `tb_fat_cidadao_pec`, deve ser considerado o registro com st\_deletar diferente de 1 e, havendo mais de um, o de maior co\_seq\_fat\_cidadao\_pec.

### Principais alterações da v.5.6.1 para a v.5.6.2 do e-SUS APS:

:nr Inclusão do campo co\_unico\_domicilio na :link[tb\_ods\_cidadaos\_vinculados]{id=RF-EDW.tb_ods_cidadaos_vinculados}, com o identificador único do domicílio ao qual o cidadão está vinculado no território.

### Principais alterações da v.5.5.34 para a v.5.5.35 do e-SUS APS:

:nr Inclusão do campo nu\_idade\_gestacional\_desfecho na :link[tb\_mrt\_gestante\_puerpera]{id=RF-EDW.tb_mrt_gestante_puerpera}, com a idade gestacional, em dias, na data do desfecho da gestação.

### Principais alterações da v.5.5.31 para a v.5.5.32 do e-SUS APS:

:nr Foi criada a seção :link{id=RF-EDW.data_mart}, que agrupa as tabelas derivadas e pré-computadas para consumo direto por telas, consultas e relatórios. As tabelas dessa camada utilizam o prefixo `tb_mrt_`.

:nr Inclusão das tabelas do Data Mart:

- :link[tb\_mrt\_condicoes\_saude]{id=RF-EDW.tb_mrt_condicoes_saude};
- :link[tb\_mrt\_desenv\_infantil]{id=RF-EDW.tb_mrt_desenv_infantil};
- :link[tb\_mrt\_diabetes]{id=RF-EDW.tb_mrt_diabetes};
- :link[tb\_mrt\_gestante\_puerpera]{id=RF-EDW.tb_mrt_gestante_puerpera};
- :link[tb\_mrt\_hipertensao]{id=RF-EDW.tb_mrt_hipertensao};
- :link[tb\_mrt\_idoso]{id=RF-EDW.tb_mrt_idoso};
- :link[tb\_mrt\_saude\_bucal]{id=RF-EDW.tb_mrt_saude_bucal};
- :link[tb\_mrt\_saude\_mulher]{id=RF-EDW.tb_mrt_saude_mulher};
- :link[tb\_mrt\_vacina]{id=RF-EDW.tb_mrt_vacina}.

:nr Inclusão da :link[tb\_fat\_problema\_condicao]{id=RF-EDW.tb_fat_problema_condicao}, que unifica os registros de problemas e condições provenientes do atendimento individual, do atendimento odontológico e do atendimento domiciliar.

:nr A seção "Visualizações" foi substituída pela seção :link{id=RF-EDW.ods}, que passa a agrupar as tabelas de estado operacional corrente integradas a partir da base transacional do PEC. As tabelas dessa camada utilizam o prefixo `tb_ods_`.

:nr Renomeação da tabela `tb_acomp_cidadaos_vinculados` para :link[tb\_ods\_cidadaos\_vinculados]{id=RF-EDW.tb_ods_cidadaos_vinculados}. Consultas e relatórios que utilizavam o nome anterior devem ser atualizados.

:nr Remoção das tabelas utilizadas pelos antigos relatórios operacionais. Consultas e relatórios que utilizavam essas tabelas devem ser atualizados:

- `tb_fat_cidadao_territorio`;
- `tb_fat_familia_territorio`;
- `tb_fat_cnslddo_ciddo_fai_cid`;
- `tb_fat_consolidado_cidadao_fai`;
- `tb_fat_consolidado_cidadao_fci`;
- `tb_fat_consolidado_cidadao_fvd`;
- `tb_fat_rel_op_crianca`;
- `tb_fat_rel_op_risco_cardio`.

:nr Remoção de campos de controle que deixaram de ser utilizados:

- :link[tb\_fat\_cad\_individual]{id=RF-EDW.tb_fat_cad_individual} e :link[tb\_fat\_cad\_domiciliar]{id=RF-EDW.tb_fat_cad_domiciliar}: st\_proc\_operacionais;
- :link[tb\_fat\_visita\_domiciliar]{id=RF-EDW.tb_fat_visita_domiciliar}: st\_processado\_origem\_fcd;
- :link[tb\_fat\_consolidado\_cidadao\_fp]{id=RF-EDW.tb_fat_consolidado_cidadao_fp}: st\_teste\_orelhinha e st\_teste\_olhinho.

:nr Inclusão de campos na :link[tb\_ods\_cidadaos\_vinculados]{id=RF-EDW.tb_ods_cidadaos_vinculados}:

- co\_tipo\_endereco\_tb\_cidadao: Código do tipo de endereço definido no "Cadastro Individual do Cidadão";
- no\_dsei\_tb\_cidadao: Nome do DSEI definido no "Cadastro Individual do Cidadão";
- no\_polo\_base\_tb\_cidadao: Nome do polo base definido no "Cadastro Individual do Cidadão";
- no\_aldeia\_tb\_cidadao: Nome da aldeia definida no "Cadastro Individual do Cidadão";
- nu\_familia\_tb\_cidadao: Número da família definido no "Cadastro Individual do Cidadão";
- co\_tipo\_endereco\_domicilio: Código do tipo de endereço definido no "Cadastro Domiciliar e Territorial";
- no\_dsei\_domicilio: Nome do DSEI definido no "Cadastro Domiciliar e Territorial";
- no\_polo\_base\_domicilio: Nome do polo base definido no "Cadastro Domiciliar e Territorial";
- no\_aldeia\_domicilio: Nome da aldeia definida no "Cadastro Domiciliar e Territorial".

### Principais alterações da v.5.5.25 para a v.5.5.26 do e-SUS APS:

:nr Foram adicionados os campos st\_cidadao\_nao\_possui\_cpf e co\_dim\_just\_nao\_possui\_cpf na tabela fato de :link{id=RF-EDW.tb_fat_avaliacao_elegibilidade} (Avaliação da Elegibilidade).

:nr Foi adicinado o campo st\_prat\_saude\_pnct\_manutencao na tabela fato de :link{id=RF-EDW.tb_fat_atvdd_coletiva_ext}.

### Principais alterações da v.5.5.23 para a v.5.5.25 do e-SUS APS:

:nr Foram adicionados os campos st\_nao\_possui\_cpf e co\_dim\_just\_nao\_possui\_cpf na tabela fato de :link{id=RF-EDW.tb_fat_atvdd_coletiva_part} (participantes da Atividade Coletiva).

### Principais alterações da v.5.5.21 para a v.5.5.23 do e-SUS APS:

:nr Foram adicionados os campos st\_nao\_possui\_cpf e co\_dim\_just\_nao\_possui\_cpf nas tabelas fato de :link{id=RF-EDW.visita_domiciliar} e &#123;link RF-EDW.atendimento_domiciliar %&#125;.

### Principais alterações da v.5.4.23 para a v.5.5.21 do e-SUS APS:

:nr Toda a documentação do Data Warehouse foi amplamente revisada, atualizada e reformulada.

### Principais alterações da v.5.4.22 para a v.5.4.23 do e-SUS APS:

:nr As tabelas relacionadas aos relatórios operacionais serão descontinuadas em versões futuras.

### Principais alterações da v.5.4.7 para a v.5.4.8 do e-SUS APS:

:nr Inclusão da coluna `co_fat_cidadao_pec` na `tb_acomp_cidadaos_vinculados`.

### Principais alterações da v.5.4.6 para a v.5.4.7 do e-SUS APS:

:nr Inclusão da tabela `tb_fat_solicitacao_oci`, populada sempre que atendimentos individuais e odontológicos com algum registro de procedimentos do grupo `09 - Procedimento para Oferta de Cuidado Integrado` são processados.

### Principais alterações da v.5.4.0 para a v.5.4.1 do e-SUS APS:

:nr Inclusão de campos nas `tb_fat_atd_ind_procedimentos`, `tb_fat_atend_odonto_proced` e `tb_fat_atend_odonto_exames`:

- co\_dim\_faixa\_etaria: Código da faixa etária. Campo `co_seq_dim_faixa_etaria` da `tb_dim_faixa_etaria`;
- dt\_inicial\_atendimento: Data e hora do início do atendimento no formato "YYYY-MM-DD HH:MM:SS.MMM";
- co\_dim\_tipo\_atendimento: Código do tipo de atendimento. Campo `co_seq_dim_tipo_atendimento` da `tb_dim_tipo_atendimento`;
- co\_dim\_turno: Código do turno do atendimento. Campo `co_seq_dim_turno` da `tb_dim_turno`;
- co\_dim\_sexo: Código do sexo. Campo `co_seq_dim_faixa_sexo` da `tb_dim_sexo`.

### Principais alterações da v.5.3.25 para a v.5.3.26 do e-SUS APS:

:nr Inclusão de campos na `tb_acomp_cidadaos_vinculados`:

- co\_cds\_domicilio: Código identificador do domicílio ao qual o cidadão está vinculado;
- ds\_tipo\_localizacao\_domicilio: Descrição da Localização definida no "Cadastro Domiciliar e Territorial" que o cidadão está vinculado;
- no\_raca\_cor: Nome da :link[Raça/Cor]{id=dicionario anchor=racacor} do cidadão.

### Principais alterações da v.5.3.20 para a v.5.3.21 do e-SUS APS:

:nr Inclusão da tabela `tb_dim_grau_vulnerabilidade`:

- co\_seq\_dim\_grau\_vulnerabilidade: Código de identificação sequencial;
- nu\_identificador: Identificador único do grau de vulnerabilidade;
- ds\_grau: Descrição do grau de vulnerabilidade.


### Principais alterações da v.5.3.14 para a v.5.3.15 do e-SUS APS:

:nr Inclusão da tabela `tb_dim_situacao_problema`, contendo todas as possíveis situações que podem ser preenchidas na lista de problemas e condições.

:nr Renomeação da tabela `tb_fat_atend_dom_condicao_aval` para `tb_fat_atend_dom_prob_cond`.

:nr Inclusão de novos campos nas tabelas de fato `tb_fat_atd_ind_problemas`, `tb_fat_atend_odonto_problemas` e `tb_fat_atend_dom_prob_cond`:

- nu\_uuid\_problema: Código identificador único do problema ou condição;
- co\_unico\_evolucao: Código identificador único da evolução do problema ou condição;
- co\_sequencial\_evolucao: Código sequencial da evolução dentro do próprio problema e condição atual;
- co\_dim\_situacao: Código da `tb_dim_situacao_problema` referente a situação do problema ou condição;
- co\_dim\_data\_inicio\_problema: Código da `tb_dim_tempo` referente a data de inicio do problema ou condição;
- co\_dim\_data\_fim\_problema: Código da `tb_dim_tempo` referente a data de finalização do problema ou condição;
- st\_avaliado: Indicador se o problema ou condição foi avaliado durante o atendimento.

:nr Inclusão de novos campos nas tabelas de fato `tb_fat_atd_ind_medicamentos` e `tb_fat_atend_odonto_medicamentos`:

- qt\_dose\_manha;
- qt\_dose\_tarde;
- qt\_dose\_noite.

### Principais alterações da v.5.3.6 para a v.5.3.7 do e-SUS APS:

:nr Inclusão de novos campos nas tabelas de fato `tb_fat_atendimento_individual`, `tb_fat_proced_atend` e `tb_fat_atendimento_odonto`:

- nu\_medicao\_circ\_abdominal: Circunferência abdominal do cidadão em centímetros;
- nu\_medicao\_perim\_pantrlha: Perímetro da panturrilha do cidadão em centímetros;
- nu\_medicao\_pressao\_sistolica: Pressão arterial sistólica do cidadão em mmHg;
- nu\_medicao\_pressao\_diastolica: Pressão arterial diastólica do cidadão em mmHg;
- nu\_medicao\_freq\_respiratoria: Frequência respiratória do cidadão em MPM;
- nu\_medicao\_freq\_cardiaca: Frequência cardíaca do cidadão em BPM;
- nu\_medicao\_temperatura: Temperatura do cidadão em ºC;
- nu\_medicao\_saturacao\_o2: Saturação de oxigênio do cidadão em percentual;
- nu\_medicao\_glicemia: Glicemia capilar do cidadão em mg/dL;
- co\_dim\_tipo\_glicemia: Momento da coleta da glicemia capilar;
- nu\_peso: Peso do cidadão em quilogramas;
- nu\_altura: Altura do cidadão em centímetros;
- nu\_perimetro\_cefalico: Perímetro cefálico do cidadão em centímetros.

### Principais alterações da v.5.2.36 para a v.5.2.37 do e-SUS APS:

:nr Inclusão do detalhamento dos fatos:

- :link{id=RF-EDW.atendimento_individual};
- :link{id=RF-EDW.procedimentos}.

### Principais alterações da v5.2.33 para a v.5.2.34 do e-SUS APS:

:nr Inclusão da seção de "Visualizações", com a nova tabela `tb_acomp_cidadaos_vinculados`. A seção foi posteriormente substituída pelo :link{id=RF-EDW.ods} e a tabela renomeada para :link[tb\_ods\_cidadaos\_vinculados]{id=RF-EDW.tb_ods_cidadaos_vinculados}.

### Principais alterações da v5.2.16 para a v.5.2.17 do e-SUS APS:

:nr No contexto de :link{id=RF-EDW.cuidado_compartilhado} foram incluídas as estruturas de dados para registro da informação do cuidado compartilhado. Esta informação está armazenada na tabela: `tb_fat_cuidado_compartilhado`.

:nr Para contextualizar as informações da tabela `tb_fat_cuidado_compartilhado`, foram criadas as seguintes tabelas de dimensão: `tb_dim_conduta_cuidado`e `tb_dim_prioridade_cuidado`.

:nr Inclusão do tipo de modelo de informação "ESUS PEC Cuidado compartilhado" na `tb_dim_tipo_ficha`.

### Principais alterações da v5.2.4 para a v.5.2.5 do e-SUS APS:

:nr{reset=true} Inclusão da tabela de dimensões referente ao vínculo entre equipes: `tb_dim_vinculacao_equipes`.

### Principais alterações da v4.2.1 para a v4.2.3:

:nr{reset=true} No contexto de :link{id=RF-EDW.procedimentos} foram incluídos os campos `nu_peso` e `nu_altura`.

:nr No contexto de :link{id=RF-EDW.atendimento_odontologico_individual} foram incluídos os campos `nu_peso` e `nu_altura`.

### Principais alterações da v4.2.0 para a v4.2.1:

:nr{reset=true} No contexto de :link{id=RF-EDW.cadastro_individual} foi incluído o campo `co_dim_povo_comunidade_tradicional`. Além deste campo, também foi criada a tabela de dimensão :link[tb\_dim\_povo\_comunidade\_tradicional]{id=RF-EDW.dim_povo_comunidad_trad}.

### Principais alterações da v4.1.4 para a v4.2.0:

:nr{reset=true} No contexto de :link{id=RF-EDW.atendimento_individual} e :link{id=RF-EDW.atendimento_odontologico_individual} foram incluídas as estruturas de dados para registro das informações de resultados de exames. Estas informações estão armazenadas nas tabelas:

- `tb_fat_atd_ind_exames`;
- `tb_fat_atend_odonto_exames`.

:nr No contexto de :link{id=RF-EDW.cadastro_domiciliar} foram incluídos os campos `nu_latitude` e `nu_longitude`.

:nr No contexto de :link{id=RF-EDW.visita_domiciliar} foram incluídos os campos `nu_latitude`, `nu_longitude` e `co_uuid_origem_fcd`.

:nr No contexto de :link{id=RF-EDW.vacinacao} foram incluídos os campos `st_registro_anterior` e `co_dim_tempo_vacina_aplicada`.

### Principais alterações da v4.1.2 para a v4.1.4:

:nr{reset=true} No contexto de :link{id=RF-EDW.vacinacao} foram incluídas as estruturas de dados para registro da informação de grupo de atendimento. Esta informação está armazenada na tabela: `tb_fat_vacinacao_vacina`.

:nr Para contextualizar as informações da tabela `tb_fat_vacinacao_vacina`, foi criada a seguinte tabela de dimensão: `tb_dim_grupo_atendimento`.

### Principais alterações da v4.0.0 para a v4.1.2:

:nr{reset=true} No contexto de :link{id=RF-EDW.atendimento_individual} foram incluídas as estruturas de dados para registro das informações de prescrição de medicamentos e encaminhamentos. Estas informações estão armazenadas nas tabelas:

- `tb_fat_atd_ind_medicamentos`;
- `tb_fat_atd_ind_encaminhamentos`.

:nr No contexto de :link{id=RF-EDW.atendimento_odontologico_individual} foram incluídas as estruturas de dados para registro das informações de prescrição de medicamentos e encaminhamentos. Estas informações estão armazenadas nas tabelas:

- `tb_fat_atend_odonto_medicamentos`;
- `tb_fat_atend_odonto_encaminhamentos`.

:nr No contexto de :link{id=RF-EDW.visita_domiciliar} foram adicionados os campos `nu_medicao_pressao_arterial`, `nu_medicao_temperatura`, `co_dim_tipo_glicemia` e `nu_medicao_glicemia`. Além destes campos, também foi criada a tabela de dimensão :link[tb\_dim\_tipo\_glicemia]{id=RF-EDW.dim_tipo_glicemia}.

:nr Para contextualizar as informações das tabelas `tb_fat_atd_ind_medicamentos` e `tb_fat_atend_odonto_medicamentos`, foram criadas as seguintes tabelas de dimensões:

- :link[tb\_dim\_catmat]{id=RF-EDW.dim_catmat};
- :link[tb\_dim\_via\_administracao]{id=RF-EDW.dim_via_administracao};
- :link[tb\_dim\_dose\_frequencia]{id=RF-EDW.dim_dose_frequencia};
- :link[tb\_dim\_dose\_frequencia\_medida]{id=RF-EDW.dim_dose_frequencia_medida};
- :link[tb\_dim\_duracao\_tratamento\_med]{id=RF-EDW.dim_duracao_tratamento_med}.

:nr Para contextualizar as informações das tabelas `tb_fat_atd_ind_encaminhamentos` e `tb_fat_atend_odonto_encaminhamentos`, foram criadas as seguintes tabelas de dimensões:

- :link[tb\_dim\_especialidade]{id=RF-EDW.dim_especialidade};
- :link[tb\_dim\_classificacao\_risc\_enc]{id=RF-EDW.dim_classificacao_risc_enc}.
