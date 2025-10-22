# CORREÇÃO CRÍTICA - PROGRESSÃO AUTOMÁTICA DOS 7 ASPECTOS

## Arte da Entrevista Clínica - Nôa Esperanza

### 🚨 PROBLEMA IDENTIFICADO

O sistema estava ficando preso na pergunta "ONDE" (primeiro aspecto fundamental) e não progredindo automaticamente através dos 7 aspectos fundamentais do desenvolvimento indiciário.

### 📊 LOGS DE ERRO OBSERVADOS

```
12:17:11.205 📝 Registrando resposta - Etapa: complaint_development, Categoria: complaints, Resposta: "na face"
12:17:21.284 📝 Registrando resposta - Etapa: complaint_development, Categoria: complaints, Resposta: "na frente"
```

O sistema continuava repetindo a pergunta "ONDE" sem avançar para "QUANDO", "COMO", etc.

### ✅ SOLUÇÃO IMPLEMENTADA

#### 1. **Controle de Aspectos**

- Adicionado campo `aspectoAtual: number` ao estado da avaliação
- Sistema agora controla qual dos 7 aspectos está sendo investigado

#### 2. **Progressão Automática**

- Cada resposta automaticamente avança para o próximo aspecto
- Sequence exata: ONDE → QUANDO → COMO → O QUE MAIS → MELHORA → PIORA → IMPACTO

#### 3. **Logs Melhorados**

- Adicionados logs específicos para tracking dos aspectos
- Visibilidade do progresso: "Aspecto X/7"

### 🔧 ARQUIVOS MODIFICADOS

#### `src/services/avaliacaoClinicaExata.ts`

**Mudanças principais:**

- Interface `AvaliacaoClinicaEstado` incluindo `aspectoAtual: number`
- Substituição de múltiplas etapas por uma única `desenvolvimento_indiciario`
- Lógica de progressão automática através dos aspectos
- Logs detalhados de debug

**Aspectos implementados:**

1. **ONDE:** "Onde você sente [queixa]?"
2. **QUANDO:** "Quando essa [queixa] começou?"
3. **COMO:** "Como é a [queixa]?"
4. **O QUE MAIS:** "O que mais você sente quando está com a [queixa]?"
5. **MELHORA:** "O que parece melhorar a [queixa]?"
6. **PIORA:** "O que parece piorar a [queixa]?"
7. **IMPACTO:** "Como essa [queixa] impacta o seu dia a dia?"

#### `src/components/AvaliacaoClinicaExata.tsx`

**Melhorias na interface:**

- Indicador visual de progresso: "Aspecto X/7"
- Logs detalhados de estado antes e depois do processamento
- Tracking específico para desenvolvimento indiciário

### 🎯 RESULTADO ESPERADO

Agora o sistema deve:

1. ✅ Fazer a pergunta "ONDE" e aguardar resposta
2. ✅ Automaticamente avançar para "QUANDO" após resposta
3. ✅ Continuar sequencialmente pelos 7 aspectos
4. ✅ Mostrar progresso visual "Aspecto 1/7", "Aspecto 2/7", etc.
5. ✅ Avançar para história patológica após completar todos os aspectos

### 🚀 TESTE RECOMENDADO

1. Acesse: http://localhost:3000/app/avaliacao-exata
2. Complete as etapas iniciais até chegar na queixa principal
3. Observe a progressão automática pelos 7 aspectos:
   - Responder "ONDE" → deve automaticamente perguntar "QUANDO"
   - Responder "QUANDO" → deve automaticamente perguntar "COMO"
   - Continue até completar todos os 7 aspectos
4. Verificar logs no console para confirmação da progressão

### 📝 LOGS DE DEBUG ADICIONADOS

```javascript
console.log(`📍 Aspecto ${aspectoAtual} registrado: "${resposta}"`)
console.log(
  `➡️ Avançando para aspecto ${aspectos[this.estado.aspectoAtual]} (${this.estado.aspectoAtual + 1}/7)`
)
console.log(`✅ Desenvolvimento indiciário completo, avançando para história patológica`)
```

### ⚠️ VERIFICAÇÃO DE FUNCIONAMENTO

O sistema deve mostrar no console:

- Estado antes e depois do processamento
- Progresso específico dos aspectos
- Transição automática entre aspectos
- Conclusão do desenvolvimento indiciário

---

**Status:** ✅ Correção implementada e pronta para teste
**Data:** 11/10/2025 - 15:20
**Próximo passo:** Teste completo do fluxo dos 7 aspectos
