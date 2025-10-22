/**
 * TESTE AUTOMATIZADO - SIMULAÇÃO COMPLETA USUÁRIO FICTÍCIO
 * Baseado na Arte da Entrevista Clínica - Dr. Ricardo Valença
 */

import { ClinicalAssessmentService } from '../services/clinicalAssessmentService'

export class TesteClinicalCompleto {
  private service: ClinicalAssessmentService
  private log: string[] = []

  constructor() {
    this.service = new ClinicalAssessmentService()
  }

  /**
   * Executa simulação completa do usuário "Maria Silva Santos"
   */
  async executarSimulacaoCompleta(): Promise<{ sucesso: boolean; log: string[]; relatorio?: any; nftHash?: string }> {
    try {
      this.addLog("🚀 INICIANDO SIMULAÇÃO COMPLETA - MARIA SILVA SANTOS")
      
      // ETAPA 1: IDENTIFICAÇÃO
      this.addLog("\n=== ETAPA 1: IDENTIFICAÇÃO ===")
      const assessment = this.service.startAssessment('maria_silva_test')
      this.addLog(`✅ Avaliação iniciada: ${assessment.id}`)

      let pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Oi Nôa! Meu nome é Maria Silva Santos, tenho 42 anos, sou professora. Vim buscar uma avaliação para tratamento com cannabis medicinal.", 'identification')
      this.addLog(`MARIA: Oi Nôa! Meu nome é Maria Silva Santos, tenho 42 anos, sou professora. Vim buscar uma avaliação para tratamento com cannabis medicinal.`)

      // ETAPA 2: LISTA INDICIÁRIA - TÉCNICA "O QUE MAIS?"
      this.addLog("\n=== ETAPA 2: LISTA INDICIÁRIA - TÉCNICA 'O QUE MAIS?' ===")
      
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Tenho dores de cabeça muito frequentes que atrapalham meu trabalho", 'complaints')
      this.addLog(`MARIA: Tenho dores de cabeça muito frequentes que atrapalham meu trabalho`)

      // Primeira pergunta "O que mais?"
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Também tenho muita dificuldade para dormir", 'complaints')
      this.addLog(`MARIA: Também tenho muita dificuldade para dormir`)

      // Segunda pergunta "O que mais?"
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Sinto muita ansiedade, principalmente antes de dar aulas", 'complaints')
      this.addLog(`MARIA: Sinto muita ansiedade, principalmente antes de dar aulas`)

      // Terceira pergunta "O que mais?"
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Tenho dores nas costas que pioram quando fico em pé", 'complaints')
      this.addLog(`MARIA: Tenho dores nas costas que pioram quando fico em pé`)

      // Quarta pergunta "O que mais?"
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Às vezes problemas digestivos, azia principalmente", 'complaints')
      this.addLog(`MARIA: Às vezes problemas digestivos, azia principalmente`)

      // TESTE CRÍTICO: Frase de parada "nada mais"
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "nada mais", 'complaints')
      this.addLog(`MARIA: nada mais`)
      this.addLog("🎯 TESTE CRÍTICO: Verificando se sistema reconhece 'nada mais' e para...")

      // ETAPA 3: QUEIXA PRINCIPAL
      this.addLog("\n=== ETAPA 3: QUEIXA PRINCIPAL ===")
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "As dores de cabeça, porque elas impedem que eu trabalhe direito", 'complaints')
      this.addLog(`MARIA: As dores de cabeça, porque elas impedem que eu trabalhe direito`)

      // ETAPA 4: 7 ASPECTOS FUNDAMENTAIS
      this.addLog("\n=== ETAPA 4: 7 ASPECTOS FUNDAMENTAIS ===")
      
      // Aspecto 1: ONDE
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Principalmente nas têmporas e região frontal, às vezes se espalha para a nuca", 'complaints')
      this.addLog(`MARIA: Principalmente nas têmporas e região frontal, às vezes se espalha para a nuca`)

      // Aspecto 2: QUANDO
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Começou há uns 2 anos, piora quando dou muitas aulas seguidas ou durmo mal", 'complaints')
      this.addLog(`MARIA: Começou há uns 2 anos, piora quando dou muitas aulas seguidas ou durmo mal`)

      // Aspecto 3: COMO
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "É uma dor latejante, como pulsação forte, intensidade moderada a forte", 'complaints')
      this.addLog(`MARIA: É uma dor latejante, como pulsação forte, intensidade moderada a forte`)

      // Aspecto 4: O QUE MAIS (sintomas associados)
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Náusea leve, fotofobia, e fico muito irritada", 'complaints')
      this.addLog(`MARIA: Náusea leve, fotofobia, e fico muito irritada`)

      // Aspecto 5: O QUE MELHORA
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Ambiente escuro, repouso, massagem na testa, quando estou de férias", 'complaints')
      this.addLog(`MARIA: Ambiente escuro, repouso, massagem na testa, quando estou de férias`)

      // Aspecto 6: O QUE PIORA
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Estresse do trabalho, falta de sono, barulho, luz forte", 'complaints')
      this.addLog(`MARIA: Estresse do trabalho, falta de sono, barulho, luz forte`)

      // ETAPA 5: HISTÓRIA MÉDICA PREGRESSA
      this.addLog("\n=== ETAPA 5: HISTÓRIA MÉDICA PREGRESSA ===")
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Infecção renal na infância, aos 8 anos", 'history')
      this.addLog(`MARIA: Infecção renal na infância, aos 8 anos`)

      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Crise de enxaqueca aos 22 anos", 'history')
      this.addLog(`MARIA: Crise de enxaqueca aos 22 anos`)

      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "nada mais", 'history')
      this.addLog(`MARIA: nada mais`)

      // ETAPA 6: HISTÓRIA FAMILIAR
      this.addLog("\n=== ETAPA 6: HISTÓRIA FAMILIAR ===")
      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Minha mãe tem enxaqueca e hipertensão", 'family')
      this.addLog(`MARIA: Minha mãe tem enxaqueca e hipertensão`)

      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "Minha avó materna tinha diabetes", 'family')
      this.addLog(`MARIA: Minha avó materna tinha diabetes`)

      pergunta = this.service.getNextQuestion()
      this.addLog(`NOA: ${pergunta}`)
      this.service.recordResponse(pergunta, "nada mais", 'family')
      this.addLog(`MARIA: nada mais`)

      // FINALIZAÇÃO E RELATÓRIO
      this.addLog("\n=== ETAPA 7: FINALIZAÇÃO E RELATÓRIO ===")
      
      try {
        const resultado = await this.service.completeAssessment()
        this.addLog("✅ AVALIAÇÃO FINALIZADA COM SUCESSO!")
        this.addLog(`📋 Relatório: ${JSON.stringify(resultado.report, null, 2)}`)
        this.addLog(`🎨 NFT Hash: ${resultado.nftHash}`)
        
        return {
          sucesso: true,
          log: this.log,
          relatorio: resultado.report,
          nftHash: resultado.nftHash
        }
      } catch (error) {
        this.addLog(`❌ Erro ao finalizar avaliação: ${error}`)
        return {
          sucesso: false,
          log: this.log
        }
      }

    } catch (error) {
      this.addLog(`❌ ERRO NA SIMULAÇÃO: ${error}`)
      return {
        sucesso: false,
        log: this.log
      }
    }
  }

  private addLog(message: string) {
    console.log(message)
    this.log.push(message)
  }
}

// Executar teste
export async function executarTesteCompleto() {
  const teste = new TesteClinicalCompleto()
  const resultado = await teste.executarSimulacaoCompleta()
  
  console.log("\n" + "=".repeat(80))
  console.log("🏁 RESULTADO FINAL DO TESTE")
  console.log("=".repeat(80))
  console.log(`✅ Sucesso: ${resultado.sucesso}`)
  console.log(`📝 Total de interações: ${resultado.log.length}`)
  
  if (resultado.relatorio) {
    console.log("📋 RELATÓRIO GERADO:")
    console.log(JSON.stringify(resultado.relatorio, null, 2))
  }
  
  return resultado
}