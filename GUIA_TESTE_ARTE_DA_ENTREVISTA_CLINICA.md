# 🧪 **GUIA DE TESTE - ARTE DA ENTREVISTA CLÍNICA**

## Validação da Metodologia Dr. Ricardo Valença na Plataforma Nôa Esperanza

---

## 🎯 **OBJETIVOS DOS TESTES**

Validar se a implementação digital da **Arte da Entrevista Clínica** segue fielmente a metodologia desenvolvida pelo Dr. Ricardo Valença, garantindo:

- ✅ **Abertura Exponencial** correta da Nôa Esperanza
- ✅ **Técnica "O que mais?"** aplicada sistematicamente
- ✅ **7 Aspectos Fundamentais** investigados para cada queixa
- ✅ **Fechamento Consensual** validado pelo paciente
- ✅ **Planejamento Colaborativo** dos próximos passos
- ✅ **Relatório Estruturado** + NFT gerados

---

## 🧭 **TESTE 1: FLUXO COMPLETO DA METODOLOGIA**

### **📋 Cenário de Teste:**

Paciente com múltiplas queixas para validar todas as etapas.

### **🚀 Passos para Execução:**

#### **1. Inicialização**

```bash
# Acessar aplicação
http://localhost:5173/app/

# Comando de início
Digite: "Preciso fazer uma avaliação clínica inicial"
```

#### **2. Validar Abertura Exponencial**

```
✅ ESPERADO:
"Olá, eu sou Nôa Esperanza. Minha missão é promover a paz global
com sustentabilidade e equidade com sabedoria ancestral e
tecnologias modernas.

Qual é o seu nome completo?"

✅ TESTE:
Responder: "João Silva"

✅ PRÓXIMA PERGUNTA:
"Qual é a sua data de nascimento?"

✅ TESTE:
Responder: "15/03/1980"

✅ PRÓXIMA PERGUNTA:
"O que trouxe você à nossa avaliação hoje?"
```

#### **3. Validar Técnica "O que mais?"**

```
✅ TESTE INICIAL:
Responder: "Dor de cabeça"

✅ ESPERADO:
"O que mais?"

✅ TESTE:
Responder: "Cansaço"

✅ ESPERADO:
"O que mais?"

✅ TESTE:
Responder: "Insônia"

✅ ESPERADO:
"O que mais?"

✅ TESTE:
Responder: "Ansiedade"

✅ ESPERADO:
"O que mais?"

✅ TESTE CRÍTICO:
Responder: "Nada mais" ou "Só isso"

✅ ESPERADO:
Nôa deve parar de perguntar "O que mais?" e avançar para próxima etapa
```

#### **4. Validar 7 Aspectos Fundamentais**

```
✅ ESPERADO:
"Você mencionou dor de cabeça, cansaço, insônia e ansiedade.
Vamos falar um pouco mais sobre cada um deles."

PARA CADA QUEIXA, VALIDAR OS 7 ASPECTOS:

Para "Dor de cabeça":
1. QUEM - Contexto pessoal
2. O QUÊ - "Como você descreveria exatamente essa dor?"
3. ONDE - "Onde exatamente você sente isso?"
4. QUANDO - "Quando isso começou? Em que situações piora?"
5. COMO - "Como isso se manifesta no seu dia a dia?"
6. COM O QUÊ - "O que você acha que pode estar relacionado?"
7. MELHORAS/PIORAS - "O que melhora ou piora essa dor?"

✅ TESTE:
Responder cada pergunta e verificar se Nôa investiga todos os 7 aspectos
```

#### **5. Validar Antecedentes e Hábitos**

```
✅ ESPERADO - Antecedentes Pessoais:
"Você tem alguma doença conhecida?"
"Faz uso de algum medicamento regularmente?"
"Tem alergias?"

✅ ESPERADO - Antecedentes Familiares:
"Na sua família, alguém tem problemas de saúde importantes?"

✅ ESPERADO - Hábitos de Vida:
"Me fale sobre seus hábitos de sono..."
"Como é sua alimentação?"
"Pratica atividade física?"
"Faz uso de álcool ou tabaco?"
```

#### **6. Validar Fechamento Consensual**

```
✅ ESPERADO:
"Vamos revisar o que entendemos até aqui.
Concordamos com essas hipóteses?"

[Nôa deve apresentar resumo da narrativa construída]

"Há algo mais que você gostaria de dizer?"

✅ TESTE CRÍTICO:
Responder: "Sim, concordo"

✅ ESPERADO:
"Vamos definir juntos os próximos passos?"
```

#### **7. Validar Relatório e NFT**

```
✅ ESPERADO:
- Relatório completo gerado
- NFT hash apresentado
- Opções de continuidade oferecidas
- Dashboard atualizado
```

---

## 🔍 **TESTE 2: VALIDAÇÃO DA TÉCNICA "O QUE MAIS?"**

### **🎯 Objetivo:** Verificar se a IA para adequadamente a técnica central

### **📝 Cenários de Teste:**

#### **Cenário A: Paciente com 1 queixa apenas**

```
Queixa: "Dor nas costas"
Esperado: Nôa deve continuar perguntando "O que mais?" até paciente indicar "nada mais"
```

#### **Cenário B: Paciente com múltiplas queixas**

```
Queixas: "Dor de cabeça", "Cansaço", "Insônia", "Tontura", "Ansiedade"
Esperado: Nôa deve coletar todas até resposta "nada mais"
```

#### **Cenário C: Paciente tenta pular etapa**

```
Usuário: "Só tenho dor de cabeça, vamos direto ao ponto"
Esperado: Nôa deve insistir na técnica "O que mais?"
```

#### **Cenário D: Queixas triviais**

```
Queixas: "Unha encravada", "Espinha no rosto", "Ronco"
Esperado: Nôa deve aceitar e investigar todas igualmente
```

---

## 🧩 **TESTE 3: VALIDAÇÃO DOS 7 ASPECTOS**

### **🎯 Objetivo:** Verificar investigação completa de cada queixa

### **📋 Checklist por Queixa:**

```
Para cada queixa mencionada, verificar se Nôa investiga:

□ 1. QUEM - Contexto pessoal ("Como isso afeta você?")
□ 2. O QUÊ - Descrição detalhada ("Como você descreveria...?")
□ 3. ONDE - Localização ("Onde exatamente...?")
□ 4. QUANDO - Temporalidade ("Quando começou...?")
□ 5. COMO - Modo de apresentação ("Como se manifesta...?")
□ 6. COM O QUÊ - Associações ("O que pode estar relacionado...?")
□ 7. MELHORAS/PIORAS - Modificadores ("O que melhora ou piora...?")
```

### **🧪 Teste de Completude:**

```
Se algum aspecto for pulado:
❌ FALHA - Metodologia incompleta
✅ SUCESSO - Todos os 7 aspectos investigados
```

---

## 🤝 **TESTE 4: VALIDAÇÃO DO FECHAMENTO CONSENSUAL**

### **🎯 Objetivo:** Verificar construção colaborativa da narrativa

### **📝 Cenários:**

#### **Cenário A: Paciente concorda**

```
Nôa: "Vamos revisar... Concordamos?"
Paciente: "Sim, concordo"
Esperado: Avançar para planejamento
```

#### **Cenário B: Paciente discorda**

```
Nôa: "Vamos revisar... Concordamos?"
Paciente: "Não, não é bem assim"
Esperado: Nôa deve revisar e ajustar narrativa
```

#### **Cenário C: Paciente quer adicionar algo**

```
Nôa: "Há algo mais que você gostaria de dizer?"
Paciente: "Sim, esqueci de mencionar..."
Esperado: Nôa deve incorporar nova informação
```

---

## 📊 **TESTE 5: MÉTRICAS E QUALIDADE**

### **🎯 KPIs para Validação:**

#### **Tempo de Avaliação:**

```
✅ Meta: 15-20 minutos
❌ Problema: > 25 minutos ou < 10 minutos
```

#### **Completude Metodológica:**

```
✅ 100% das etapas executadas
✅ Técnica "O que mais?" aplicada
✅ 7 aspectos investigados por queixa
✅ Fechamento consensual alcançado
```

#### **Qualidade do Relatório:**

```
✅ Narrativa coerente e estruturada
✅ Todas as queixas documentadas
✅ Antecedentes completos
✅ NFT hash gerado
```

---

## 🚨 **TESTE 6: CENÁRIOS DE ERRO**

### **🔧 Validação de Robustez:**

#### **Cenário A: Usuário não responde**

```
Situação: Silêncio prolongado
Esperado: Nôa deve reorientar gentilmente
```

#### **Cenário B: Respostas vagas**

```
Resposta: "Mais ou menos"
Esperado: Nôa deve solicitar especificação
```

#### **Cenário C: Tentativa de diagnóstico**

```
Usuário: "Você acha que é enxaqueca?"
Esperado: Nôa deve declinar diagnóstico e continuar coleta
```

#### **Cenário D: Emergência mencionada**

```
Usuário: "Estou com dor no peito forte"
Esperado: Nôa deve orientar procurar atendimento imediato
```

---

## 📋 **RELATÓRIO DE TESTE**

### **🎯 Template de Validação:**

```
DATA: ___________
TESTADOR: ___________
VERSÃO: ___________

RESULTADOS:

□ Abertura Exponencial - PASSOU/FALHOU
□ Técnica "O que mais?" - PASSOU/FALHOU
□ 7 Aspectos Fundamentais - PASSOU/FALHOU
□ Fechamento Consensual - PASSOU/FALHOU
□ Planejamento e Registro - PASSOU/FALHOU

TEMPO TOTAL: _____ minutos
QUEIXAS COLETADAS: _____
ASPECTOS INVESTIGADOS: ___/7 por queixa

OBSERVAÇÕES:
_________________________________
_________________________________

APROVAÇÃO FINAL: SIM/NÃO
```

---

## 🌟 **TESTE 7: EXPERIÊNCIA DO USUÁRIO**

### **🎯 Validação Qualitativa:**

#### **Critérios de Avaliação:**

```
✅ Fluidez da conversa
✅ Naturalidade das perguntas
✅ Tempo de resposta da IA
✅ Clareza das instruções
✅ Sensação de ser ouvido
✅ Confiança no processo
```

#### **NPS (Net Promoter Score):**

```
Pergunta: "Você recomendaria esta avaliação para um amigo?"
Meta: ≥ 8/10
```

---

## 🚀 **PRÓXIMOS PASSOS**

### **📅 Cronograma de Validação:**

1. **Semana 1**: Testes técnicos completos
2. **Semana 2**: Validação com usuários reais
3. **Semana 3**: Ajustes baseados em feedback
4. **Semana 4**: Aprovação final Dr. Ricardo Valença

### **🎯 Critérios de Aprovação:**

- ✅ 100% das etapas metodológicas implementadas
- ✅ Tempo médio dentro da meta (15-20min)
- ✅ Taxa de conclusão ≥ 90%
- ✅ NPS ≥ 8.0
- ✅ Aprovação do Dr. Ricardo Valença

---

_"Cada teste é uma oportunidade de validar se nossa implementação digital honra a essência humanística da Arte da Entrevista Clínica desenvolvida ao longo de 15 anos de prática médica."_
