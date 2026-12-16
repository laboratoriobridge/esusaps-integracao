---
id: RF-EDW.data_mart.origem_dados
title: Origem dos dados
order: 9
parent: RF-EDW.data_mart
---

## 1. Objetivo

As tabelas do :link{id=RF-EDW.data_mart} não recebem dados diretamente de um único modelo de informação. Cada coluna é derivada de um ou mais fatos do DW, aplicando filtros próprios da temática.

Esta página reúne as definições **transversais**, utilizadas por mais de uma tabela do Data Mart:

- os locais do sistema onde cada informação pode ser registrada;
- os blocos de origem reaproveitados entre temáticas, como consultas, medições e visitas domiciliares.

A seção "Origem dos dados" de cada tabela do Data Mart referencia estas definições, informando apenas o que é específico daquela temática.

## 2. Locais de registro

Uma mesma informação pode chegar ao DW por caminhos diferentes. A tabela abaixo relaciona os locais citados na documentação das temáticas.

| Local de registro | Descrição |
| ----------------- | --------- |
| Atendimento individual do Prontuário Eletrônico e-SUS APS | Inclui o Atendimento individual, o Atendimento de Observação, a Escuta Inicial e o Registro tardio |
| Atendimento odontológico do Prontuário Eletrônico e-SUS APS | Inclui o Atendimento odontológico individual e o Registro tardio |
| Atendimento de procedimentos do Prontuário Eletrônico e-SUS APS | Registro de procedimentos realizado diretamente no Prontuário Eletrônico e-SUS APS |
| Atendimento de vacinação do Prontuário Eletrônico e-SUS APS | Registro de aplicação de imunobiológicos no Prontuário Eletrônico e-SUS APS |
| Atividade coletiva do Prontuário Eletrônico e-SUS APS | Registro de atividade coletiva realizado no Prontuário Eletrônico e-SUS APS |
| Cadastro individual do Prontuário Eletrônico e-SUS APS | Cadastro do cidadão realizado no módulo de cidadão do Prontuário Eletrônico e-SUS APS |
| CDS | Coleta de Dados Simplificada, com os módulos de cadastro individual, cadastro domiciliar e territorial, atendimento individual, atendimento odontológico, procedimentos, visita domiciliar e territorial e atividade coletiva |
| Aplicativo e-SUS Território | Registro de cadastro e de visita domiciliar e territorial pelo aplicativo |
| Aplicativo e-SUS Vacinação | Registro de aplicação de imunobiológicos pelo aplicativo |
| Aplicativo e-SUS Atividade Coletiva | Registro de atividade coletiva pelo aplicativo |
| Importação de um Prontuário Eletrônico e-SUS APS para outro | Migração de dados entre instalações do Prontuário Eletrônico e-SUS APS |
| Importação :link{id=ledi} | Recebimento dos modelos de informação de sistemas terceiros |

Quando a documentação de uma temática cita a importação :link{id=ledi}, os modelos de informação envolvidos são identificados pelas siglas:

| Sigla | Modelo de informação |
| ----- | -------------------- |
| MICI | :link[Cadastro Individual]{id=dicionario-fci} |
| MICDT | :link[Cadastro Domiciliar e Territorial]{id=dicionario-fcd} |
| MIAI | :link[Atendimento Individual]{id=dicionario-fai} |
| MIAOI | :link[Atendimento Odontológico Individual]{id=dicionario-fao} |
| MIP | :link[Procedimentos]{id=dicionario-fp} |
| MIVDT | :link[Visita Domiciliar e Territorial]{id=dicionario-fvd} |
| MIAC | :link[Atividade Coletiva]{id=dicionario-fac} |
| MIV | :link[Vacinação]{id=dicionario-fv} |

## 3. Blocos de origem transversais

Os blocos abaixo se repetem em várias tabelas do Data Mart. A documentação de cada temática referencia o bloco e acrescenta apenas o filtro específico, como a janela temporal ou a lista de CIAP/CID.

### 3.1 Consulta médica ou de enfermagem

**Fato de origem:** :link{id=RF-EDW.atendimento_individual}.

**Regra:** o atendimento é classificado pelo CBO da lotação do profissional, considerando os CBOs de médico ou de enfermeiro.

**Locais de registro:** Atendimento individual do Prontuário Eletrônico e-SUS APS, Atendimento individual do CDS, Importação de um Prontuário Eletrônico e-SUS APS para outro, Importação pela MIAI.

### 3.2 Consulta odontológica

**Fato de origem:** :link{id=RF-EDW.atendimento_odontologico_individual}.

**Regra:** o atendimento é classificado pelos CBOs de cirurgião-dentista.

**Locais de registro:** Atendimento odontológico do Prontuário Eletrônico e-SUS APS, Atendimento odontológico do CDS, Importação de um Prontuário Eletrônico e-SUS APS para outro, Importação pela MIAOI.

### 3.3 Visita domiciliar

**Fato de origem:** :link{id=RF-EDW.visita_domiciliar}.

**Locais de registro:** Aplicativo e-SUS Território, Visita domiciliar e territorial do CDS, Importação de um Prontuário Eletrônico e-SUS APS para outro, Importação pela MIVDT.

### 3.4 Medição de peso e de altura

**Fatos de origem:** :link{id=RF-EDW.procedimentos}, :link{id=RF-EDW.atendimento_individual}, :link{id=RF-EDW.atendimento_odontologico_individual}, :link{id=RF-EDW.atividade_coletiva} e :link{id=RF-EDW.visita_domiciliar}.

**Locais de registro:** Atendimento de procedimentos, Atendimento de Observação, Atendimento individual, Escuta Inicial e Atendimento odontológico do Prontuário Eletrônico e-SUS APS, Atividade coletiva do Prontuário Eletrônico e-SUS APS e do CDS, Aplicativo e-SUS Atividade Coletiva, Aplicativo e-SUS Território, Visita domiciliar e territorial do CDS, Importação de um Prontuário Eletrônico e-SUS APS para outro, Importação pelas MIAI, MIP, MIAOI, MIVDT e MIAC.

**Procedimentos SIGTAP equivalentes:** a medição também é considerada registrada quando existir um dos procedimentos abaixo em atendimento de procedimentos do CDS, importação de um Prontuário Eletrônico e-SUS APS para outro ou MIP.

| Procedimento SIGTAP | Considerado como |
| ------------------- | ---------------- |
| 01.01.04.008-3 - Medição de peso | Medição de peso |
| 01.01.04.007-5 - Medição de altura | Medição de altura |
| 01.01.04.002-4 - Avaliação antropométrica | Medição de peso e de altura |

Quando a temática exigir **peso e altura simultâneos**, é necessário o registro dos dois procedimentos de medição no mesmo atendimento, ou o registro da avaliação antropométrica.

### 3.5 Medição de pressão arterial

**Fatos de origem:** :link{id=RF-EDW.procedimentos}, :link{id=RF-EDW.atendimento_individual}, :link{id=RF-EDW.atendimento_odontologico_individual} e :link{id=RF-EDW.visita_domiciliar}.

**Locais de registro:** Atendimento de procedimentos, Atendimento de Observação, Atendimento individual, Escuta Inicial e Atendimento odontológico do Prontuário Eletrônico e-SUS APS, Aplicativo e-SUS Território, Visita domiciliar e territorial do CDS, Importação de um Prontuário Eletrônico e-SUS APS para outro, Importação pelas MIAI, MIP, MIAOI e MIVDT.

**Procedimento SIGTAP equivalente:** 03.01.10.003-9 - Aferição da pressão arterial.

### 3.6 Exame ou procedimento identificado por SIGTAP

Várias colunas registram a data do último exame ou procedimento de um determinado grupo. Todas seguem o mesmo padrão.

**Fatos de origem:** :link{id=RF-EDW.procedimentos}, fato de exames do atendimento individual e fato de procedimentos do atendimento individual.

**Regra:** a data considerada é a do próprio fato de origem, filtrando pelos códigos SIGTAP definidos por cada temática. As temáticas distinguem, quando aplicável, a **solicitação** do exame da **avaliação** do resultado.

**Locais de registro:** Resultados ou solicitações de exames do Atendimento de Observação e do Atendimento individual do Prontuário Eletrônico e-SUS APS, Exames do atendimento individual do CDS, Atendimento de procedimentos do CDS, Importação de um Prontuário Eletrônico e-SUS APS para outro, Importação pelas MIAI e MIP. Alguns testes rápidos também podem ser registrados no Plano dos atendimentos do Prontuário Eletrônico e-SUS APS.

### 3.7 Aplicação de imunobiológico

**Fato de origem:** :link{id=RF-EDW.vacinacao}.

**Regra:** as aplicações são filtradas pelos imunobiológicos de interesse de cada temática, conforme descrito na :link{id=RF-EDW.tb_mrt_vacina}.

**Locais de registro:** Atendimento de vacinação do Prontuário Eletrônico e-SUS APS, Aplicativo e-SUS Vacinação, Importação de um Prontuário Eletrônico e-SUS APS para outro, Importação pela MIV.

### 3.8 Dados de cadastro do cidadão

**Origem:** :link{id=RF-EDW.tb_ods_cidadaos_vinculados}.

**Aplica-se a:** nome, CPF, CNS, data de nascimento, idade, sexo, identidade de gênero, raça/cor, telefone, endereço e microárea.

**Locais de registro:** Cadastro individual do Prontuário Eletrônico e-SUS APS e do CDS, Aplicativo e-SUS Território, Importação de um Prontuário Eletrônico e-SUS APS para outro, Importação pela MICI. Microárea e endereço também podem vir do núcleo familiar, através do acompanhamento do território ou da importação pela MICDT.

## 4. Grupos de códigos

Os grupos abaixo são os filtros aplicados pelo processamento antes da persistência. A documentação de cada tabela do Data Mart cita o grupo pelo nome; a composição de cada um está aqui.

### 4.1 Grupos de CIAP2 e CID10

#### Condições de diabetes

Utilizado pela :link{id=RF-EDW.tb_mrt_diabetes} e pelo critério de inclusão da temática.

**CIAP2:** T89, T90, W85.

**CID10:** E10, E11, E12, E13, E14, E100, E101, E102, E103, E104, E105, E106, E107, E108, E109, E110, E111, E112, E113, E114, E115, E116, E117, E118, E119, E120, E121, E122, E123, E124, E125, E126, E127, E128, E129, E130, E131, E132, E133, E134, E135, E136, E137, E138, E139, E140, E141, E142, E143, E144, E145, E146, E147, E148, E149, E232, N251, O24, O240, O241, O242, O243, O244, O249, P702.

#### Condições de hipertensão

Utilizado pela :link{id=RF-EDW.tb_mrt_hipertensao} e pelo critério de inclusão da temática.

**CIAP2:** K86, K87.

**CID10:** I10, I11, I12, I13, I15, I110, I119, I120, I129, I130, I131, I132, I139, I150, I151, I152, I158, I159, O10, O11, O16, O100, O101, O102, O103, O104, O109.

#### Saúde sexual e reprodutiva

Utilizado pela :link{id=RF-EDW.tb_mrt_saude_mulher}.

**CIAP2:** B25, W02, W10, W11, W12, W13, W14, W15, W79, W82, X01, X02, X03, X04, X05, X06, X07, X08, X09, X10, X11, X12, X13, X23, X24, X82, X89, Y14.

**CID10:** N80, N91, N92, N93, N94, N95, N96, N97, N800, N801, N802, N803, N804, N805, N806, N808, N809, N910, N911, N912, N913, N914, N915, N920, N921, N922, N923, N924, N925, N926, N930, N938, N939, N940, N941, N942, N943, N944, N945, N946, N948, N949, N950, N951, N952, N953, N958, N959, N970, N971, N972, N973, N974, N978, N979, O03, O04, R102, T742, Y050, Y051, Y052, Y053, Y054, Y055, Y056, Y057, Y058, Y059, Z30, Z31, Z70, Z123, Z124, Z205, Z206, Z300, Z301, Z302, Z303, Z304, Z305, Z308, Z309, Z310, Z311, Z312, Z313, Z314, Z315, Z316, Z318, Z319, Z320, Z600, Z630, Z640, Z700, Z701, Z702, Z703, Z708, Z709, Z717, Z725.

#### Alto risco gestacional

Utilizado pela :link{id=RF-EDW.tb_mrt_gestante_puerpera} para definir a coluna `st_alto_risco`.

**CIAP2:** W71, W72, W73, W75, W76, W79, W80, W81, W84, W85.

**CID10:** Z35, Z350, Z351, Z352, Z353, Z354, Z355, Z356, Z357, Z358, Z359.

#### Início de gestação

Utilizado pela :link{id=RF-EDW.tb_mrt_gestante_puerpera}.

**CIAP2:** W78, W79, W81, W84, W85.

**CID10:** O10, O11, O12, O13, O14, O15, O16, O20, O21, O22, O23, O24, O25, O26, O28, O29, O30, O31, O32, O33, O34, O35, O36, O40, O41, O43, O44, O46, O47, O48, O98, O120, O121, O122, O140, O141, O149, O150, O151, O159, O200, O208, O209, O210, O211, O212, O218, O219, O220, O221, O222, O223, O224, O225, O228, O229, O230, O231, O232, O233, O234, O235, O239, O240, O241, O242, O243, O244, O249, O260, O261, O263, O264, O265, O268, O269, O280, O281, O282, O283, O284, O285, O288, O289, O290, O291, O292, O293, O294, O295, O296, O298, O299, O300, O301, O302, O308, O309, O311, O312, O318, O320, O321, O322, O323, O324, O325, O326, O328, O329, O330, O331, O332, O333, O334, O335, O336, O337, O338, O339, O340, O341, O342, O343, O344, O345, O346, O347, O348, O349, O350, O351, O352, O353, O354, O355, O356, O357, O358, O359, O360, O361, O362, O363, O365, O366, O367, O368, O369, O410, O411, O418, O419, O430, O431, O438, O439, O440, O441, O460, O468, O469, O470, O471, O479, O752, O753, O990, O991, O992, O993, O994, O995, O996, O997, Z33, Z34, Z35, Z36, Z321, Z340, Z348, Z349, Z350, Z351, Z352, Z353, Z354, Z357, Z358, Z359, Z640.

#### Desfecho de gestação

Utilizado pela :link{id=RF-EDW.tb_mrt_gestante_puerpera} para determinar a data de desfecho e as consultas de puerpério.

**CIAP2:** P29, W18, W19, W70, W82, W83, W90, W91, W92, W93, W94, W95, W96.

**CID10:** F53, F530, F531, F538, F539, M830, O02, O03, O04, O05, O06, O10, O85, O86, O87, O90, O91, O92, O94, O98, O99, O021, O100, O101, O102, O103, O104, O109, O152, O266, O722, O723, O860, O861, O862, O863, O864, O868, O870, O871, O872, O873, O878, O879, O900, O901, O902, O903, O904, O905, O908, O909, O910, O911, O912, O920, O921, O922, O923, O924, O925, O926, O927, O998, Z39, Z303, Z391, Z392.

### 4.2 Grupos de procedimentos SIGTAP

| Grupo | Procedimentos | Utilizado por |
| ----- | ------------- | ------------- |
| Hemoglobina glicada | 02.02.01.050-3 - Dosagem de hemoglobina glicosilada | :link{id=RF-EDW.tb_mrt_diabetes} |
| Avaliação dos pés | 03.01.04.009-5 - Exame do pé diabético | :link{id=RF-EDW.tb_mrt_diabetes} |
| Suplementação de Vitamina A | 01.01.04.005-9 - Administração de Vitamina A | :link{id=RF-EDW.tb_mrt_desenv_infantil} |
| Ecografia obstétrica | 02.05.02.014-3 - Ultrassonografia obstétrica; 02.05.02.015-1 - Ultrassonografia obstétrica com doppler colorido e pulsado; 02.05.01.005-9 - Ultrassonografia doppler de fluxo obstétrico | :link{id=RF-EDW.tb_mrt_gestante_puerpera} |
| HIV | 02.14.01.004-0; 02.13.01.001-1; 02.13.01.050-0; 02.02.03.029-6; 02.02.03.030-0; 02.02.03.102-0; 02.14.01.005-8; 02.02.03.004-0; 02.02.03.107-1; 02.14.01.027-9; 02.13.01.078-0 | :link{id=RF-EDW.tb_mrt_gestante_puerpera} e :link{id=RF-EDW.tb_mrt_saude_mulher} |
| Sífilis | 02.14.01.008-2; 02.02.03.109-8; 02.02.03.111-0; 02.02.03.112-8; 02.02.03.113-6; 02.02.03.117-9; 02.14.01.007-4; 03.01.10.024-1; 02.14.01.025-2 | :link{id=RF-EDW.tb_mrt_gestante_puerpera} e :link{id=RF-EDW.tb_mrt_saude_mulher} |
| Hepatite B | 02.02.03.098-9; 02.13.01.020-8; 02.02.03.089-0; 02.02.03.063-6; 02.02.03.064-4; 02.02.03.078-4; 02.02.03.097-0; 02.14.01.010-4; 02.14.01.023-6 | :link{id=RF-EDW.tb_mrt_gestante_puerpera} e :link{id=RF-EDW.tb_mrt_saude_mulher} |
| Hepatite C | 02.02.03.067-9; 02.14.01.009-0; 02.14.01.030-9; 02.02.03.005-9; 02.02.03.108-0 | :link{id=RF-EDW.tb_mrt_gestante_puerpera} e :link{id=RF-EDW.tb_mrt_saude_mulher} |
| Rastreio de câncer de colo de útero | 02.03.01.008-6 - Exame citopatológico cérvico-vaginal/microflora (rastreamento); 02.03.01.001-9 - Exame citopatológico cérvico-vaginal/microflora; 02.01.02.003-3 - Coleta de material para exame citopatológico de colo de útero; 02.01.02.008-4 - Entrega de material obtido por autocoleta para exame molecular de HPV; 02.01.02.007-6 - Coleta de material do colo do útero para exame molecular de HPV | :link{id=RF-EDW.tb_mrt_saude_mulher} |
| Exame molecular de HPV | 02.02.10.025-1 - Exame molecular de detecção de HPV | :link{id=RF-EDW.tb_mrt_saude_mulher} |
| Rastreio de câncer de mama | 02.04.03.018-8 - Mamografia bilateral para rastreamento | :link{id=RF-EDW.tb_mrt_saude_mulher} |
| Primeira consulta odontológica | 03.01.01.015-3 - Primeira consulta odontológica programática | :link{id=RF-EDW.tb_mrt_saude_bucal} |
| Tratamento restaurador atraumático | 03.07.01.007-4 - Tratamento Restaurador Atraumático (TRA/ART) | :link{id=RF-EDW.tb_mrt_saude_bucal} |
| Escovação dental supervisionada | 01.01.02.003-1 - Ação coletiva de escovação dental supervisionada | :link{id=RF-EDW.tb_mrt_saude_bucal} |
| Exodontia de dente permanente | 04.14.02.013-8 - Exodontia de dente permanente; 04.14.02.014-6 - Exodontia múltipla com alveoloplastia por sextante | :link{id=RF-EDW.tb_mrt_saude_bucal} |
| Procedimentos odontológicos preventivos | 01.01.02.005-8 - Aplicação de cariostático; 01.01.02.006-6 - Aplicação de selante; 01.01.02.007-4 - Aplicação tópica de flúor; 01.01.02.008-2 - Evidenciação de placa bacteriana; 01.01.02.009-0 - Selamento provisório de cavidade dentária; 01.01.02.010-4 - Orientação de higiene bucal | :link{id=RF-EDW.tb_mrt_saude_bucal} |

Os grupos de HIV, sífilis, hepatite B e hepatite C contemplam testes rápidos, sorologias e testes moleculares. Vários dos testes rápidos também podem ser registrados no Plano dos atendimentos do Prontuário Eletrônico e-SUS APS, e não apenas como exame avaliado.

### 4.3 Grupos de imunobiológicos

Aplicam-se à :link{id=RF-EDW.tb_mrt_vacina}, que persiste somente as aplicações pertencentes a estes grupos.

| Grupo | Imunobiológicos | Temática |
| ----- | --------------- | -------- |
| Influenza | Vacina influenza trivalente; Vacina influenza tetravalente | Pessoa Idosa, considerando apenas os últimos 12 meses |
| dTpa | Vacina dTpa adulto | Gestação e Puerpério |
| HPV | Vacina HPV quadrivalente; Vacina HPV nonavalente | Saúde da Mulher |
| Difteria, Tétano, Pertussis, Hepatite B e Haemophilus influenzae B | Vacina hepatite B; Vacina Hib; Vacina penta (DTP/HepB/Hib); Vacina penta acelular (DTPa/VIP/Hib); Vacina DTP/Hib; Vacina hexa (DTPa/HepB/VIP/Hib); Vacina DTP; Vacina DTPa infantil; Vacina DTPa/VIP | Desenvolvimento Infantil |
| Poliomielite | Vacina polio injetável; Vacina penta acelular (DTPa/VIP/Hib); Vacina hexa (DTPa/HepB/VIP/Hib); Vacina DTPa/VIP | Desenvolvimento Infantil |
| Sarampo, Caxumba e Rubéola | Vacina sarampo, caxumba, rubéola; Vacina sarampo, caxumba, rubéola e varicela | Desenvolvimento Infantil |
| Pneumocócica | Vacina pneumo 10; Vacina pneumo 13; Vacina pneumo 15; Vacina pneumo 20 | Desenvolvimento Infantil |
