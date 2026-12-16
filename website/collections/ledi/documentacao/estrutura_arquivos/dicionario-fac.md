---
id: dicionario-fac
title: Modelo de Informação de Atividade Coletiva
order: 7
parent: estrutura_arquivos
---

### FichaAtividadeColetiva

#### \#1	uuidFicha
Código UUID para identificar o registro na base de dados nacional.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| String | Sim | 36 | 44 |

**Regra:** É recomendado concatenar o CNES na frente do UUID, de modo que os 7 dígitos (CNES) + 1 de hífen somados aos 36 (32 caracteres + 4 hífen) do UUID são a limitação de 44 bytes do campo. Formato canônico.

**Referência:** [UUID Wikipedia](https://en.wikipedia.org/wiki/Universally_unique_identifier).

#### \#2	outraLocalidade
Descrição do local onde é realizada a atividade coletiva.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| String | Não | 0 | 250 |

**Regras:** 

- Preencher somente um dos campos: :link[outraLocalidade]{id=dicionario-fac anchor=2-outralocalidade}, :link[inep]{id=dicionario-fac anchor=3-inep} ou :link[cnesLocalAtivade]{id=dicionario-fac anchor=12-cneslocalatividade};
- Não deve ser preenchido se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true` ou :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `true`.

#### \#3	inep

Número INEP da instituição.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Long | Condicional | 0 | 8 |

**Regras:**

- Preencher somente um dos campos: :link[outraLocalidade]{id=dicionario-fac anchor=2-outralocalidade}, :link[inep]{id=dicionario-fac anchor=3-inep} ou :link[cnesLocalAtivade]{id=dicionario-fac anchor=12-cneslocalatividade};
- É de preenchimento obrigatório se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true` ou :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `true`;

**Referência:** Os números INEP das instituições de ensino podem ser obtidos a partir do [site do INEP](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/microdados/censo-escolar). Faça download do arquivo do **Microdados do Censo Escolar da Educação Básica 2023**. Na pasta "Dados" está contido o arquivo "microdados\_ed\_basica\_2023.csv", que contém a tabela com os dados das instituições. O número INEP da instituição se encontra na coluna "CO\_ENTIDADE".

#### \#4	numParticipantes
Número de participantes da atividade.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Integer | Sim | 0 | 3 |

**Regras:**

- Valores entre 1 e 999;
- Deve ser maior ou igual a quantidade de participantes inseridos em :link[participantes]{id=dicionario-fac anchor=10-participantes}.

#### \#5	numAvaliacoesAlteradas
Número de avaliações alteradas.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Integer | Não | 0 | 3 |

**Regras:**

- Valores entre 0 e 999.
- O valor do campo deve ser igual ao número de participantes que tiveram o campo :link[avaliacaoAlterada]{id=dicionario-fac anchor=3-avaliacaoalterada} = `true`.

#### \#6 profissionais
Lista dos profissionais que participaram da atividade.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| List\<ProfissionalCboRowItem\> | Não | - | - |

**Regra:** Não pode ser preenchido se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true` e :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `false`.

**Referência:** :link[ProfissionalCboRowItem]{id=dicionario-fac anchor=profissionalcborowitem}.

#### \#7 atividadeTipo
Código do tipo da atividade que será realizada.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Long | Obrigatório | - | - |

**Regras:**

- Os itens:

	- `01 - Reunião de equipe`;
	- `02 - Reunião com outras equipes de saúde`;
	- `03 - Reunião intersetorial / Conselho local de saúde / Controle social`;
	- `05 - Atendimento em grupo`.

- Não podem ser selecionados se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true` e :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `false`.

**Referência**: :link[TipoAtividadeColetiva]{id=dicionario anchor=tipoatividadecoletiva}.

#### \#8 temasParaReuniao
Temas para reunião.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| List\<Long\> | Condicional | 0 | 7 |

**Regras:**

- É de preenchimento obrigatório se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} for `1`, `2` ou `3`;
- Não pode ser preenchido se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} for `4`, `5`, `6` ou `7`;
- Não pode ser preenchido se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true` e :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `false`.

**Referência:** :link[TemasParaReuniao]{id=dicionario anchor=temasparareuniao}.

#### \#9	publicoAlvo
Código do público alvo da atividade.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| List\<Long\> | Condicional | 0 | 17 |

**Regras:**

* É de preenchimento obrigatório se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} for `4`, `5`, `6` ou `7`;
* Não pode ser preenchido se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} for `1`, `2` ou `3`.

**Referência:** :link[PublicoAlvo]{id=dicionario anchor=publicoalvo}.

#### \#10	participantes
Cidadãos que participaram da atividade coletiva.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| List\<ParticipanteRowItem\> | Condicional | - | - |

**Regra:** É de preenchimento obrigatório se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} for `5` ou `6`.

**Referência:** :link[ParticipanteRowItem]{id=dicionario-fac anchor=participanterowitem}.

#### \#11	tbCdsOrigem
Tipo de origem dos dados do registro.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Integer | Sim | 1 | 1 |

**Observação**: Utilizar valor 3 (sistemas terceiros).

#### \#12	cnesLocalAtividade
CNES do local de atividade.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| String | Não | - | - |

**Regras:** 

- Preencher somente um dos campos: :link[outraLocalidade]{id=dicionario-fac anchor=2-outralocalidade}, :link[inep]{id=dicionario-fac anchor=3-inep} ou :link[cnesLocalAtivade]{id=dicionario-fac anchor=12-cneslocalatividade};
- Não deve ser preenchido se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true` ou :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `true`.

#### \#13	procedimento
Código do SIGTAP do procedimento coletivo realizado.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| String | Não | - | - |

**Regra:** Só pode ser preenchido se o campo :link[praticasEmSaude]{id=dicionario-fac anchor=17-praticasemsaude} possuir o valor `30`.

**Referência:** :link[OutroProcedimentoColetivo]{id=dicionario-fac anchor=outroprocedimentocoletivo}.

#### \#14	turno
Turno de realização da atividade.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Long | Sim | - | - |

**Referência:** :link[Turno]{id=dicionario anchor=turno}.

#### \#15 headerTransport
Dados referentes ao profissional responsável e a data do cadastro.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| UnicaLotacaoHeader | Sim | - | - |

**Regra:** Somente as CBOs apresentadas na :link[Tabela 5 - CBOs que podem registrar o Modelo de Informação de Atividade Coletiva]{id=grupo_cbo anchor=modelo-de-informa-o-de-atividade-coletiva} podem ser adicionadas no campo CBO do profissional.

**Referência:** :link[UnicaLotacaoHeader]{id=headerTransport anchor=unicalotacaoheader}.

#### \#16	temasParaSaude
Códigos dos temas para saúde abordados na atividade.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| List\<Long\> | Condicional | 0 | 16 |

**Regras:**

* Não pode ser preenchido se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} = `1`, `2` ou `3` e :link[temasParaReuniao]{id=dicionario-fac anchor=8-temasparareuniao} diferente de `Educação permanente`;
* É de preenchimento obrigatório se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} = `4`, `5` ou `7`;
- Se :link[temasParaSaude]{id=dicionario-fac anchor=16-temasparasaude} = `18 - Semana saúde na escola`, torna-se obrigatório o preenchimento de :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} ou :link[pseSaude]{id=dicionario-fac anchor=19-psesaude}.

**Referência:** :link[TemasParaSaude]{id=dicionario anchor=temasparasaude}.

#### \#17	praticasEmSaude
Códigos das práticas em saúde abordadas na atividade.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| List\<Long\> | Condicional | 0 | 14 |

**Regras:**

* Não pode ser preenchido se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} = `1`, `2`, `3`, `4` ou `7`;
* É de preenchimento obrigatório se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} = `6`;
* Os itens `2 - Aplicação tópica de flúor`, `9 - Escovação dental supervisionada` e `33 - Fornecimento de kit bucal` só podem ser utilizados se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} = `6`;
* Os itens:

	- `2 - Aplicação tópica de flúor`;
	- `9 - Escovação dental supervisionada`;
	- `25 - PNCT* sessão 1`;
	- `26 - PNCT* sessão 2`;
	- `27 - PNCT* sessão 3`;
	- `28 - PNCT* sessão 4`;
	- `24 - Verificação da situação vacinal`;
	- `30 - Outro procedimento coletivo`;
	- `33 - Fornecimento de kit bucal`;
	- `34 - PNCT* manutenção`.

Não podem ser selecionados se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true` e :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `false`.

**Referência:** :link[PraticasEmSaude]{id=dicionario anchor=praticasemsaude}.

#### \#18	pseEducacao
Marcador que indica que foram exercidas práticas educativas por um profissional de educação na escola

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Boolean | Sim | - | - |

**Regras:**

- Se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true`, :link[inep]{id=dicionario-fac anchor=3-inep} torna-se obrigatório;
- Deve receber o valor `true` se :link[temasParaSaude]{id=dicionario-fac anchor=16-temasparasaude} = `18 - Semana saúde na escola` e :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `false`.
- Se :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `true` e :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `false`:
	- O grupo :link[profissionais]{id=dicionario-fac anchor=6-profissionais} não deve ser preenchido;
	- Os itens `01 - Reunião de equipe`, `02 - Reunião com outras equipes de saúde`, `03 - Reunião intersetorial / Conselho local de saúde / Controle social` e `05 - Atendimento em grupo` do campo :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} não devem ser selecionados;
	- O grupo :link[temasParaReuniao]{id=dicionario-fac anchor=8-temasparareuniao} não deve ser preenchido;
	- Os itens `2 - Aplicação tópica de flúor`, `9 - Escovação dental supervisionada`, `25 - PNCT* sessão 1`, `26 - PNCT* sessão 2`,  `27 - PNCT* sessão 3`,  `28 - PNCT* sessão 4`, `24 - Verificação da situação vacinal` e `30 - Outro procedimento coletivo` do campo :link[praticasEmSaude]{id=dicionario-fac anchor=17-praticasemsaude} não devem ser selecionados;

#### \#19	pseSaude
Marcador que indica que foram exercidas práticas de saúde por um profissional da saúde na escola.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Boolean | Sim | - | - |

**Regras:**

- Se :link[pseSaude]{id=dicionario-fac anchor=19-psesaude} = `true`, o campo :link[inep]{id=dicionario-fac anchor=3-inep} torna-se obrigatório;
- Deve receber o valor `true` se :link[temasParaSaude]{id=dicionario-fac anchor=16-temasparasaude} = `18 - Semana saúde na escola` e :link[pseEducacao]{id=dicionario-fac anchor=18-pseeducacao} = `false`.

### ParticipanteRowItem

#### \#1	cnsParticipante
CNS do cidadão que participou da atividade.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| String | Condicional | 15 | 15 |

**Regras:**

- CNS validado de acordo com o algoritmo;
- É de preenchimento obrigatório se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} for `5` ou `6` e [stCidadaoNaoPossuiCpf](#10-stcidadaonaopossuicpf) = `true`;
- Não pode ser preenchido se o campo [cpfParticipante](#9-cpfparticipante) for preenchido;
- Só pode ser preenchido se o campo [stCidadaoNaoPossuiCpf](#10-stcidadaonaopossuicpf) = `true`.

**Referência:** O algoritmo de validação está presente em :link{id=algoritmo_CNS}.

#### \#2	dataNascimento
Data de nascimento do cidadão.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Long | Sim | - | - |

**Regra:** Não pode ser posterior a :link[dataAtendimento]{id=headerTransport anchor=5-dataatendimento} e anterior a 130 anos a partir da :link[dataAtendimento]{id=headerTransport anchor=5-dataatendimento}.

**Referência:** A data deve ser apresentada seguindo o padrão [Epoch](https://pt.wikipedia.org/wiki/Era_Unix), convertido em milissegundos . Para realizar a conversão, pode ser utilizado o conversor [Epoch Converter](https://www.epochconverter.com/).

#### \#3	avaliacaoAlterada
Marcador que indica que a avaliação do cidadão teve um valor diferente dos considerados normais.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Boolean | Não | - | - |

#### \#4	peso
Peso do cidadão em quilogramas.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Double | Não | 1 | 7 |

**Regras:**

* Apenas números e ponto (`.`);
* Máximo de 3 casas decimais;
* Valor mínimo 0.5 e máximo 500.

#### \#5	altura
Altura do cidadão em centímetros.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Double | Não | 2 | 5 |

**Regras:**

* Apenas números e ponto (`.`);
* Máximo de 1 casa decimal;
* Valor mínimo 20 e máximo 250.

#### \#6	cessouHabitoFumar
Marcação se o cidadão cessou o hábito de fumar.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Boolean | Não| - | - |

**Regra:** Não deve ser preenchido se o campo :link[praticasEmSaude]{id=dicionario-fac anchor=17-praticasemsaude} for diferente de `25`, `26`, `27` ou `28` (referentes ao PNCT).

#### \#7	abandonouGrupo
Marcação se o cidadão abandonou o grupo de tabagismo.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Boolean | Não | - | - |

**Regra:** Não deve ser preenchido se o campo :link[praticasEmSaude]{id=dicionario-fac anchor=17-praticasemsaude} for diferente de `25`, `26`, `27` ou `28` (referentes ao PNCT).

### \#8	sexo
Sexo do cidadão.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Long | Sim | - | - |

**Referência:** :link[Sexo]{id=dicionario anchor=sexo}.

#### \#9 cpfParticipante

CPF do participante.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| String | Não | 11 | 11 |

**Regras:** 

- Somente CPF válido será aceito;
- É de preenchimento obrigatório se :link[atividadeTipo]{id=dicionario-fac anchor=7-atividadetipo} for `5` ou `6` e [stCidadaoNaoPossuiCpf](#10-stcidadaonaopossuicpf) = `false`;
- Não pode ser preenchido se o campo [cnsParticipante](#1-cnsparticipante) for preenchido;
- Não pode ser preenchido se o campo [stCidadaoNaoPossuiCpf](#10-stcidadaonaopossuicpf) = `true`.

#### \#10 stCidadaoNaoPossuiCpf

Marcador que indica que o CPF do participante não existe ou não está disponível no momento do cadastro.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Boolean | Não | - | - |

#### \#11 justificativaNaoPossuiCpf

Justificativa para o participante não possuir ou não informar CPF.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| Long | Condicional | - | - |

**Regras:**

- É permitido o envio apenas de justificativas que constam na listagem de referência;
- Não pode ser preenchido se o campo [stCidadaoNaoPossuiCpf](#10-stcidadaonaopossuicpf) = `false`;
- É obrigatório se o campo [stCidadaoNaoPossuiCpf](#10-stcidadaonaopossuicpf) = `true`.

**Referências:** :link[justificativaNaoPossuiCpf]{id=dicionario anchor=justificativanaopossuicpf}.

### ProfissionalCboRowItem

#### \#1 cnsProfissional
CNS do profissional.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| String | Sim | 15 | 15 |

**Regra:** CNS validado de acordo com o algoritmo.

**Referência:** O algoritmo de validação está presente em :link{id=algoritmo_CNS}.

**Observação:** Esta entidade é utilizada para representar os profissionais que participaram da atividade coletiva

#### \#2 codigoCbo2002
Código CBO do profissional.

| Tipo | Obrigatório | Mínimo | Máximo |
| ---- | ----------- | ------ | ------ |
| String | Sim | - | - |

**Referência:** :link[Lista com todas as CBOs]{id=cbo}.

**Observação:** Esta entidade é utilizada para representar os profissionais que participaram da atividade coletiva.

### OutroProcedimentoColetivo

| Código SIGTAP* | Descrição |
| -------------- | --------- |
| 01.01.05.017-8 | ATIVIDADE COLETIVA DE ANTROPOSOFIA APLICADA À SAÚDE |
| 01.01.05.016-0 | ATIVIDADE COLETIVA DE AYURVEDA |
| 01.02.02.007-8 | ATIVIDADES COM GRUPOS NA TEMÁTICA DE SAÚDE DO TRABALHADOR |
| 01.02.01.051-0 | ATIVIDADES EDUCATIVAS COM RELAÇÃO AO CONSUMO DE SÓDIO, AÇÚCAR E GORDURAS, REALIZADAS PARA O SETOR REGULADO E A POPULAÇÃO |
| 03.11.02.004-6 | ATIVIDADE EDUCATIVA EM CUIDADOS PALIATIVOS COM A COMUNIDADE |
| 03.11.02.003-8 | ATIVIDADE EDUCATIVA EM CUIDADOS PALIATIVOS COM GRUPO DE FAMILIARES DE PACIENTES |
| 03.11.02.002-0 | ATIVIDADE EDUCATIVA EM CUIDADOS PALIATIVOS COM PROFISSIONAIS DA RAS |
| 01.02.02.002-7 | ATIVIDADE EDUCATIVA EM SAÚDE DO TRABALHADOR |
| 01.01.01.013-3 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA CÓLERA |
| 01.01.01.021-4 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA DOENÇA DA RAIVA |
| 01.01.01.030-3 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA DOENÇA DE CHAGAS |
| 01.01.01.014-1 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA DOENÇA DE HAFF |
| 01.01.01.016-8 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA ESPOROTRICOSE |
| 01.01.01.025-7 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA ESQUISTOSSOMOSE |
| 01.01.01.017-6 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA FEBRE MACULOSA BRASILEIRA |
| 01.01.01.029-0 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA FILARIOSE LINFÁTICO |
| 01.01.01.024-9 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA HANSENÍASE |
| 01.01.01.019-2 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA LEISHMANIOSE VISCERAL |
| 01.01.01.020-6 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA LEPTOSPIROSE |
| 01.01.01.010-9 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA MALÁRIA |
| 01.01.01.028-1 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA ONCOCERCOSE |
| 01.01.01.022-2 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DA TOXOPLASMOSE |
| 01.01.01.027-3 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DAS GEO-HELMINTÍASES |
| 01.01.01.012-5 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DE ACIDENTE POR ANIMAIS PEÇONHENTOS |
| 01.01.01.015-0 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DE DOENÇAS DIARREICAS AGUDAS |
| 01.01.01.018-4 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DE LEISHMANIOSE TEGUMENTAR |
| 01.01.01.023-0 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DE UMA SÓ SAÚDE |
| 01.01.01.026-5 | ATIVIDADES EDUCATIVAS DA POPULAÇÃO SOBRE A TEMÁTICA DO TRACOMA |
| 01.01.01.001-0 | ATIVIDADE EDUCATIVA / ORIENTAÇÃO EM GRUPO NA ATENÇÃO PRIMÁRIA |
| 01.01.01.002-8 | ATIVIDADE EDUCATIVA / ORIENTAÇÃO EM GRUPO NA ATENÇÃO ESPECIALIZADA |
| 01.02.01.005-6 | ATIVIDADES EDUCATIVAS PARA O SETOR REGULADO |
| 01.02.01.050-1 | ATIVIDADES EDUCATIVAS SOBRE A TEMÁTICA DA DENGUE,REALIZADAS PARA A POPULAÇÃO |
| 01.01.02.001-5 | AÇÃO COLETIVA DE APLICAÇÃO TÓPICA DE FLÚOR GEL |
| 01.01.02.002-3 | AÇÃO COLETIVA DE BOCHECHO FLUORADO |
| 01.01.02.003-1 | AÇÃO COLETIVA DE ESCOVAÇÃO DENTAL SUPERVISIONADA |
| 01.01.02.004-0 | AÇÃO COLETIVA DE EXAME BUCAL COM FINALIDADE EPIDEMIOLÓGICA |
| 01.01.02.011-2 | AÇÃO COLETIVA DE PREVENÇÃO DE CÂNCER BUCAL |
| 01.01.04.003-2 | COLETA EXTERNA DE LEITE MATERNO (POR DOADORA) |
| 01.01.02.008-2 | EVIDENCIAÇÃO DE PLACA BACTERIANA |
| 01.01.05.015-1 | OFICINA COLETIVA DE SHANTALA |
| 01.01.05.005-4 | OFICINA DE MASSAGEM/ AUTO-MASSAGEM |
| 01.01.04.004-0 | PASTEURIZAÇÃO DO LEITE HUMANO (CADA 5 LITROS) |
| 01.01.01.003-6 | PRÁTICA CORPORAL / ATIVIDADE FÍSICA EM GRUPO |
| 03.01.08.027-5 | PRÁTICAS CORPORAIS EM CENTRO DE ATENÇÃO PSICOSSOCIAL |
| 01.01.05.001-1 | PRÁTICAS CORPORAIS EM MEDICINA TRADICIONAL CHINESA |
| 03.01.08.028-3 | PRÁTICAS EXPRESSIVAS E COMUNICATIVAS EM CENTRO DE ATENÇÃO PSICOSSOCIAL |
| 01.01.01.009-5 | PREVENÇÃO AO COVID-19 NAS ESCOLAS |
| 01.01.05.006-2 | SESSÃO DE ARTETERAPIA |
| 01.01.05.011-9 | SESSÃO DE BIOENERGÉTICA | 
| 01.01.05.010-0 | SESSÃO DE BIODANÇA |
| 01.01.05.012-7 | SESSÃO DE CONSTELAÇÃO FAMILIAR |
| 01.01.05.013-5 | SESSÃO DE DANÇA CIRCULAR |
| 01.01.05.007-0 | SESSÃO DE MEDITAÇÃO |
| 01.01.05.008-9 | SESSÃO DE MUSICOTERAPIA |
| 08.04.02.005-1 | TELEATENDIMENTO EM GRUPO |
| 01.01.05.002-0 | TERAPIA COMUNITÁRIA |
| 03.07.01.007-4 | TRATAMENTO RESTAURADOR ATRAUMÁTICO (TRA/ART)	|
| 01.01.05.004-6 | YOGA |
| 03.11.01.007-5 | GRUPO DE APOIO AO LUTO |
_* Procedimentos pertencentes a competência **07/2026** do SIGTAP._
