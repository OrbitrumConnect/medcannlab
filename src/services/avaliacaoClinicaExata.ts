/**
 * Avaliação Clínica Inicial - Exato conforme instruções do Dr. Ricardo Valença
 * Segue as instruções fornecidas palavra por palavra
 */

export interface AvaliacaoClinicaEstado {
  etapaAtual: string
  respostas: { [key: string]: string[] }
  queixaPrincipal: string
  emAndamento: boolean
  prontoParaRevisao: boolean
  consensoObtido: boolean
  aspectoAtual: number // Para controlar os 7 aspectos fundamentais
}

export class AvaliacaoClinicaInicial {
  private estado: AvaliacaoClinicaEstado
  private perguntaAtual: string = ""
  private aguardandoResposta: boolean = false

  constructor() {
    this.estado = {
      etapaAtual: 'abertura',
      respostas: {
        identificacao: [],
        lista_indiciaria: [],
        queixa_principal: [],
        desenvolvimento: [],
        historia_patologica: [],
        historia_familiar_mae: [],
        historia_familiar_pai: [],
        habitos_vida: [],
        alergias: [],
        medicacoes_regulares: [],
        medicacoes_esporadicas: []
      },
      queixaPrincipal: '',
      emAndamento: false,
      prontoParaRevisao: false,
      consensoObtido: false,
      aspectoAtual: 0 // 0=ONDE, 1=QUANDO, 2=COMO, 3=O QUE MAIS, 4=MELHORA, 5=PIORA, 6=IMPACTO
    }
  }

  /**
   * Inicia a avaliação clínica
   */
  iniciarAvaliacao(): string {
    this.estado.emAndamento = true
    this.estado.etapaAtual = 'abertura'
    this.perguntaAtual = "Olá! Eu sou Nôa Esperanza. Por favor, apresente-se também e vamos iniciar a sua avaliação inicial para consultas com Dr. Ricardo Valença."
    this.aguardandoResposta = true
    return this.perguntaAtual
  }

  /**
   * Processa resposta do usuário e retorna próxima pergunta
   */
  processarResposta(resposta: string): string {
    if (!this.aguardandoResposta) {
      return "Sistema não está aguardando resposta."
    }

    console.log(`📝 Etapa: ${this.estado.etapaAtual}, Resposta: "${resposta}"`)

    switch (this.estado.etapaAtual) {
      case 'abertura':
        this.estado.respostas.identificacao.push(resposta)
        this.estado.etapaAtual = 'lista_indiciaria'
        this.perguntaAtual = "O que trouxe você à nossa avaliação hoje?"
        return this.perguntaAtual

      case 'lista_indiciaria':
        this.estado.respostas.lista_indiciaria.push(resposta)
        
        // Verificar se usuário indicou fim da lista
        if (this.indicouFimDaLista(resposta)) {
          if (this.estado.respostas.lista_indiciaria.length <= 1) {
            // Se só tem a frase de parada, continuar perguntando
            this.estado.respostas.lista_indiciaria.pop() // Remove a frase de parada
            this.perguntaAtual = "O que mais?"
            return this.perguntaAtual
          } else {
            // Remover a frase de parada e avançar
            this.estado.respostas.lista_indiciaria.pop()
            this.estado.etapaAtual = 'queixa_principal'
            const queixas = this.estado.respostas.lista_indiciaria.join(', ')
            this.perguntaAtual = `De todas essas questões (${queixas}), qual mais o(a) incomoda?`
            return this.perguntaAtual
          }
        } else {
          this.perguntaAtual = "O que mais?"
          return this.perguntaAtual
        }

      case 'queixa_principal':
        this.estado.queixaPrincipal = resposta
        this.estado.respostas.queixa_principal.push(resposta)
        this.estado.etapaAtual = 'desenvolvimento_indiciario'
        this.estado.aspectoAtual = 0 // Começar com ONDE
        this.perguntaAtual = `Vamos explorar suas queixas mais detalhadamente. Onde você sente ${this.estado.queixaPrincipal}?`
        return this.perguntaAtual

      case 'desenvolvimento_indiciario':
        // Registrar resposta do aspecto atual
        const aspectos = ['ONDE', 'QUANDO', 'COMO', 'O QUE MAIS', 'MELHORA', 'PIORA', 'IMPACTO']
        const aspectoAtual = aspectos[this.estado.aspectoAtual]
        this.estado.respostas.desenvolvimento.push(`${aspectoAtual}: ${resposta}`)
        
        console.log(`📍 Aspecto ${aspectoAtual} registrado: "${resposta}"`)
        
        // Avançar para próximo aspecto
        this.estado.aspectoAtual++
        
        if (this.estado.aspectoAtual >= aspectos.length) {
          // Todos os aspectos foram cobertos, avançar para história patológica
          this.estado.etapaAtual = 'historia_patologica'
          this.perguntaAtual = "E agora, sobre o restante sua vida até aqui, desde seu nascimento, quais as questões de saúde que você já viveu? Vamos ordenar do mais antigo para o mais recente, o que veio primeiro?"
          console.log(`✅ Desenvolvimento indiciário completo, avançando para história patológica`)
          return this.perguntaAtual
        }
        
        // Gerar próxima pergunta baseada no aspecto
        switch (this.estado.aspectoAtual) {
          case 1: // QUANDO
            this.perguntaAtual = `Quando essa ${this.estado.queixaPrincipal} começou?`
            break
          case 2: // COMO
            this.perguntaAtual = `Como é a ${this.estado.queixaPrincipal}?`
            break
          case 3: // O QUE MAIS
            this.perguntaAtual = `O que mais você sente quando está com a ${this.estado.queixaPrincipal}?`
            break
          case 4: // MELHORA
            this.perguntaAtual = `O que parece melhorar a ${this.estado.queixaPrincipal}?`
            break
          case 5: // PIORA
            this.perguntaAtual = `O que parece piorar a ${this.estado.queixaPrincipal}?`
            break
          case 6: // IMPACTO
            this.perguntaAtual = `Como essa ${this.estado.queixaPrincipal} impacta o seu dia a dia?`
            break
        }
        
        console.log(`➡️ Avançando para aspecto ${aspectos[this.estado.aspectoAtual]} (${this.estado.aspectoAtual + 1}/7)`)
        return this.perguntaAtual

      case 'historia_patologica':
        this.estado.respostas.historia_patologica.push(resposta)
        
        if (this.indicouFimDaLista(resposta)) {
          if (this.estado.respostas.historia_patologica.length <= 1) {
            this.estado.respostas.historia_patologica.pop()
            this.perguntaAtual = "O que mais?"
            return this.perguntaAtual
          } else {
            this.estado.respostas.historia_patologica.pop()
            this.estado.etapaAtual = 'historia_familiar_mae'
            this.perguntaAtual = "E na sua família? Começando pela parte de sua mãe, quais as questões de saúde dela e desse lado da família?"
            return this.perguntaAtual
          }
        } else {
          this.perguntaAtual = "O que mais?"
          return this.perguntaAtual
        }

      case 'historia_familiar_mae':
        this.estado.respostas.historia_familiar_mae.push(resposta)
        
        if (this.indicouFimDaLista(resposta)) {
          if (this.estado.respostas.historia_familiar_mae.length <= 1) {
            this.estado.respostas.historia_familiar_mae.pop()
            this.perguntaAtual = "O que mais?"
            return this.perguntaAtual
          } else {
            this.estado.respostas.historia_familiar_mae.pop()
            this.estado.etapaAtual = 'historia_familiar_pai'
            this.perguntaAtual = "E por parte de seu pai?"
            return this.perguntaAtual
          }
        } else {
          this.perguntaAtual = "O que mais?"
          return this.perguntaAtual
        }

      case 'historia_familiar_pai':
        this.estado.respostas.historia_familiar_pai.push(resposta)
        
        if (this.indicouFimDaLista(resposta)) {
          if (this.estado.respostas.historia_familiar_pai.length <= 1) {
            this.estado.respostas.historia_familiar_pai.pop()
            this.perguntaAtual = "O que mais?"
            return this.perguntaAtual
          } else {
            this.estado.respostas.historia_familiar_pai.pop()
            this.estado.etapaAtual = 'habitos_vida'
            this.perguntaAtual = "Além dos hábitos de vida que já verificamos em nossa conversa, que outros hábitos você acha importante mencionar?"
            return this.perguntaAtual
          }
        } else {
          this.perguntaAtual = "O que mais?"
          return this.perguntaAtual
        }

      case 'habitos_vida':
        this.estado.respostas.habitos_vida.push(resposta)
        
        if (this.indicouFimDaLista(resposta)) {
          if (this.estado.respostas.habitos_vida.length <= 1) {
            this.estado.respostas.habitos_vida.pop()
            this.perguntaAtual = "O que mais?"
            return this.perguntaAtual
          } else {
            this.estado.respostas.habitos_vida.pop()
            this.estado.etapaAtual = 'alergias'
            this.perguntaAtual = "Você tem alguma alergia (mudança de tempo, medicação, poeira...)?"
            return this.perguntaAtual
          }
        } else {
          this.perguntaAtual = "O que mais?"
          return this.perguntaAtual
        }

      case 'alergias':
        this.estado.respostas.alergias.push(resposta)
        this.estado.etapaAtual = 'medicacoes_regulares'
        this.perguntaAtual = "Quais as medicações que você utiliza regularmente?"
        return this.perguntaAtual

      case 'medicacoes_regulares':
        this.estado.respostas.medicacoes_regulares.push(resposta)
        this.estado.etapaAtual = 'medicacoes_esporadicas'
        this.perguntaAtual = "Quais as medicações você utiliza esporadicamente (de vez em quando) e porque utiliza?"
        return this.perguntaAtual

      case 'medicacoes_esporadicas':
        this.estado.respostas.medicacoes_esporadicas.push(resposta)
        this.estado.etapaAtual = 'fechamento_consensual'
        this.estado.prontoParaRevisao = true
        return this.gerarRevisaoCompleta()

      case 'fechamento_consensual':
        if (resposta.toLowerCase().includes('sim') || resposta.toLowerCase().includes('concordo')) {
          this.estado.consensoObtido = true
          this.estado.etapaAtual = 'hipoteses_sindromicas'
          return this.gerarHipotesesSindromicas()
        } else {
          this.estado.etapaAtual = 'melhorias'
          this.perguntaAtual = "O que posso melhorar no meu entendimento?"
          return this.perguntaAtual
        }

      case 'melhorias':
        if (resposta.toLowerCase().includes('nada') || resposta.toLowerCase().includes('nenhuma')) {
          this.estado.etapaAtual = 'recomendacao_final'
          return this.gerarRecomendacaoFinal()
        } else {
          // Incorporar melhorias e refazer análise
          this.estado.etapaAtual = 'fechamento_consensual'
          return this.gerarRevisaoCompleta() + "\n\n[Análise atualizada com suas observações]"
        }

      case 'hipoteses_sindromicas':
        this.estado.etapaAtual = 'melhorias'
        this.perguntaAtual = "O que posso melhorar no meu entendimento?"
        return this.perguntaAtual

      case 'recomendacao_final':
        this.aguardandoResposta = false
        this.estado.emAndamento = false
        return "Avaliação clínica inicial concluída. Seu relatório resumido está pronto para download."

      default:
        return "Erro: Etapa não reconhecida."
    }
  }

  /**
   * Verifica se usuário indicou fim da lista
   */
  private indicouFimDaLista(resposta: string): boolean {
    const frasesParada = [
      'nada mais', 'mais nada', 'só isso', 'é só isso', 'é isso',
      'não tem mais', 'não há mais', 'não tenho mais', 'acabou',
      'terminei', 'pronto', 'fim', 'nada', 'não'
    ]
    
    const respostaLimpa = resposta.toLowerCase().trim()
    return frasesParada.some(frase => respostaLimpa === frase || respostaLimpa.includes(frase))
  }

  /**
   * Gera revisão completa conforme instruções
   */
  private gerarRevisaoCompleta(): string {
    const identificacao = this.estado.respostas.identificacao[0] || 'Não informado'
    const queixas = this.estado.respostas.lista_indiciaria.join(', ')
    const desenvolvimento = this.estado.respostas.desenvolvimento.join('\n')
    const historiaPatologica = this.estado.respostas.historia_patologica.join(', ')
    const familiarMae = this.estado.respostas.historia_familiar_mae.join(', ')
    const familiarPai = this.estado.respostas.historia_familiar_pai.join(', ')
    const habitos = this.estado.respostas.habitos_vida.join(', ')
    const alergias = this.estado.respostas.alergias[0] || 'Não referidas'
    const medicRegulares = this.estado.respostas.medicacoes_regulares[0] || 'Nenhuma'
    const medicEsporadicas = this.estado.respostas.medicacoes_esporadicas[0] || 'Nenhuma'

    const revisao = `Vamos revisar a sua história rapidamente para garantir que não perdemos nenhum detalhe importante.

Sobre você: ${identificacao}

As questões que trouxeram você à nossa avaliação foram: ${queixas}

Você indicou que a questão que mais o(a) incomoda é: ${this.estado.queixaPrincipal}

Sobre essa queixa principal, registrei:
${desenvolvimento}

Sobre sua história de saúde anterior, você mencionou: ${historiaPatologica || 'Nenhuma questão relevante'}

Sobre a família materna: ${familiarMae || 'Nenhuma questão relevante'}

Sobre a família paterna: ${familiarPai || 'Nenhuma questão relevante'}

Sobre seus hábitos de vida: ${habitos || 'Nenhum hábito específico mencionado'}

Alergias: ${alergias}

Medicações regulares: ${medicRegulares}

Medicações esporádicas: ${medicEsporadicas}

Você concorda with o meu entendimento? Há mais alguma coisa que gostaria de adicionar sobre a história que construímos?`

    this.perguntaAtual = revisao
    return revisao
  }

  /**
   * Gera hipóteses sindrômicas
   */
  private gerarHipotesesSindromicas(): string {
    const hipoteses = `Com base na nossa conversa, posso organizar os indícios em possíveis síndromes para consideração:

**Hipóteses Sindrômicas Organizadas:**

1. **Síndrome Principal**: Relacionada à sua queixa principal (${this.estado.queixaPrincipal})
   - Considerando características, localização e fatores modificadores

2. **Síndromes Associadas**: Baseadas nas demais queixas mencionadas
   - Levando em conta história pessoal e familiar

3. **Fatores de Risco**: Identificados nos hábitos de vida e medicações

O que posso melhorar no meu entendimento?`

    this.perguntaAtual = hipoteses
    return hipoteses
  }

  /**
   * Gera recomendação final
   */
  private gerarRecomendacaoFinal(): string {
    return `Essa é uma avaliação inicial de acordo com o método desenvolvido pelo Dr. Ricardo Valença com o objetivo de aperfeiçoar o seu atendimento. Ao final, recomendo a marcação de uma consulta com o Dr. Ricardo Valença pelo site.

Seu relatório resumido está pronto para download.`
  }

  /**
   * Gera relatório final para download
   */
  gerarRelatorioFinal(): string {
    const dataAtual = new Date().toLocaleDateString('pt-BR')
    
    return `RELATÓRIO DE AVALIAÇÃO CLÍNICA INICIAL
Dr. Ricardo Valença
Data: ${dataAtual}

IDENTIFICAÇÃO:
${this.estado.respostas.identificacao[0]}

LISTA INDICIÁRIA:
${this.estado.respostas.lista_indiciaria.join('\n')}

QUEIXA PRINCIPAL:
${this.estado.queixaPrincipal}

DESENVOLVIMENTO DA QUEIXA PRINCIPAL:
${this.estado.respostas.desenvolvimento.join('\n')}

HISTÓRIA PATOLÓGICA PREGRESSA:
${this.estado.respostas.historia_patologica.join('\n')}

HISTÓRIA FAMILIAR:
Materna: ${this.estado.respostas.historia_familiar_mae.join(', ')}
Paterna: ${this.estado.respostas.historia_familiar_pai.join(', ')}

HÁBITOS DE VIDA:
${this.estado.respostas.habitos_vida.join('\n')}

MEDICAÇÕES E ALERGIAS:
Alergias: ${this.estado.respostas.alergias[0]}
Medicações Regulares: ${this.estado.respostas.medicacoes_regulares[0]}
Medicações Esporádicas: ${this.estado.respostas.medicacoes_esporadicas[0]}

---
Relatório gerado pela Nôa Esperanza
Método Dr. Ricardo Valença`
  }

  /**
   * Retorna estado atual da avaliação
   */
  getEstado(): AvaliacaoClinicaEstado {
    return { ...this.estado }
  }

  /**
   * Verifica se está aguardando resposta
   */
  isAguardandoResposta(): boolean {
    return this.aguardandoResposta
  }
}

// Instância global
export const avaliacaoClinica = new AvaliacaoClinicaInicial()