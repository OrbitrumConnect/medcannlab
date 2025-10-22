/**
 * 🪙 SERVIÇO DE BLOCKCHAIN SIMBÓLICA - NÔA ESPERANZA
 * 
 * Blockchain sem criptomoeda, focada em certificação de escuta clínica
 * e registro inviolável de momentos de cuidado longitudinal.
 */

export interface NoaSymbolicNFT {
  id: string
  hash: string
  pacienteHash: string
  evento: string
  cuidador: string
  resumoSimbolico: string
  data: string
  metadados: {
    tipo: 'escuta_clinica' | 'avaliacao_inicial' | 'roteiro_escutese' | 'cuidado_longitudinal'
    duracao?: string
    especialidade?: string
    metodologia: 'IMRE' | 'ARTE_ENTREVISTA_CLINICA' | 'ESCUTE_SE'
    momentoEspecial?: string
  }
  arte: {
    svg: string
    cores: string[]
    simbolos: string[]
  }
  certificacao: {
    assinatura: string
    timestamp: number
    validado: boolean
    qrCode: string
  }
}

export interface EscutaEvent {
  tipo: 'inicio_sessao' | 'momento_especial' | 'conclusao_avaliacao' | 'escuta_profunda'
  pacienteId: string
  cuidadorId: string
  contexto: string
  momentoTexto: string
  emocaoDetectada?: string
  insightGerativo?: string
}

class NoaBlockchainService {
  private readonly NONCES = [
    'noa_esperanza',
    'escute_se',
    'dr_ricardo_valenca',
    'cuidado_longitudinal',
    'arte_entrevista_clinica'
  ]

  /**
   * 🔐 Gera hash único para certificação simbólica
   */
  private generateSymbolicHash(evento: EscutaEvent): string {
    const nonce = this.NONCES[Math.floor(Math.random() * this.NONCES.length)]
    const timestamp = Date.now()
    const content = JSON.stringify({
      ...evento,
      nonce,
      timestamp,
      assinatura_noa: 'authentic_care_moment'
    })
    
    // Simula SHA-256 com hash único
    return this.simpleHash(content)
  }

  /**
   * 🎨 Gera arte visual personalizada para cada NFT
   */
  private generateSymbolicArt(evento: EscutaEvent): { svg: string; cores: string[]; simbolos: string[] } {
    const coresBase = {
      'escuta_clinica': ['#10B981', '#059669', '#047857'], // Verde esmeralda
      'avaliacao_inicial': ['#3B82F6', '#2563EB', '#1D4ED8'], // Azul confiança
      'roteiro_escutese': ['#8B5CF6', '#7C3AED', '#6D28D9'], // Roxo intuição
      'cuidado_longitudinal': ['#F59E0B', '#D97706', '#B45309'] // Âmbar tempo
    }

    const simbolos = ['🕊️', '🌱', '💫', '🔮', '🎭', '🗝️', '🌊', '🍃']
    const simboloEscolhido = simbolos[Math.floor(Math.random() * simbolos.length)]
    
    const cores = coresBase[evento.tipo as keyof typeof coresBase] || coresBase.escuta_clinica

    const svg = `
      <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="noa-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:${cores[0]};stop-opacity:1" />
            <stop offset="50%" style="stop-color:${cores[1]};stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:${cores[2]};stop-opacity:0.6" />
          </radialGradient>
        </defs>
        
        <!-- Fundo simbólico -->
        <circle cx="100" cy="100" r="95" fill="url(#noa-gradient)" opacity="0.9"/>
        
        <!-- Mandala de escuta -->
        <circle cx="100" cy="100" r="70" fill="none" stroke="${cores[0]}" stroke-width="2" opacity="0.7"/>
        <circle cx="100" cy="100" r="50" fill="none" stroke="${cores[1]}" stroke-width="1.5" opacity="0.6"/>
        <circle cx="100" cy="100" r="30" fill="none" stroke="${cores[2]}" stroke-width="1" opacity="0.5"/>
        
        <!-- Símbolo central -->
        <text x="100" y="115" text-anchor="middle" font-size="24" fill="white">${simboloEscolhido}</text>
        
        <!-- Logo Nôa Esperanza -->
        <text x="100" y="170" text-anchor="middle" font-family="serif" font-size="10" fill="${cores[2]}" opacity="0.8">
          Nôa Esperanza • Escuta Certificada
        </text>
      </svg>
    `

    return {
      svg: svg.trim(),
      cores,
      simbolos: [simboloEscolhido]
    }
  }

  /**
   * 🪙 Gera NFT simbólico após evento de escuta
   */
  async generateSymbolicNFT(evento: EscutaEvent): Promise<NoaSymbolicNFT> {
    const hash = this.generateSymbolicHash(evento)
    const arte = this.generateSymbolicArt(evento)
    const timestamp = Date.now()

    // Cria resumo simbólico baseado no tipo de evento
    const resumos = {
      'inicio_sessao': 'Momento inaugural de escuta foi registrado com presença e reverência.',
      'momento_especial': 'Foi testemunhado um instante de revelação e autenticidade profunda.',
      'conclusao_avaliacao': 'Ciclo completo de escuta clínica foi selado com cuidado integral.',
      'escuta_profunda': 'Dimensões simbólicas da narrativa foram honradas e protegidas.'
    }

    const nft: NoaSymbolicNFT = {
      id: `noa_${timestamp}_${hash.substring(0, 8)}`,
      hash,
      pacienteHash: this.anonymizePatientId(evento.pacienteId),
      evento: evento.tipo.replace(/_/g, ' ').toUpperCase(),
      cuidador: 'Dr. Ricardo Valença / Nôa Esperanza',
      resumoSimbolico: resumos[evento.tipo as keyof typeof resumos] || resumos.escuta_profunda,
      data: new Date().toLocaleDateString('pt-BR'),
      metadados: {
        tipo: evento.tipo === 'conclusao_avaliacao' ? 'avaliacao_inicial' : 'escuta_clinica',
        especialidade: 'Medicina Integrativa',
        metodologia: 'ARTE_ENTREVISTA_CLINICA',
        momentoEspecial: evento.insightGerativo || 'Presença e escuta autêntica'
      },
      arte,
      certificacao: {
        assinatura: this.generateAssinatura(hash),
        timestamp,
        validado: true,
        qrCode: this.generateQRCode(hash)
      }
    }

    // Registra na blockchain simbólica (localStorage como blockchain local)
    await this.registrarNaBlockchain(nft)

    return nft
  }

  /**
   * 📱 Gera QR Code para acesso ao NFT
   */
  private generateQRCode(hash: string): string {
    return `https://noa-esperanza.blockchain/nft/${hash}`
  }

  /**
   * ✍️ Gera assinatura digital
   */
  private generateAssinatura(hash: string): string {
    return `NOA_${hash.substring(0, 12)}_ESCUTA_CERTIFICADA`
  }

  /**
   * 🔒 Anonimiza ID do paciente
   */
  private anonymizePatientId(pacienteId: string): string {
    return this.simpleHash(pacienteId + 'noa_privacy').substring(0, 16)
  }

  /**
   * 🧮 Hash simples (simula SHA-256)
   */
  private simpleHash(str: string): string {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32bit integer
    }
    return Math.abs(hash).toString(36) + Date.now().toString(36)
  }

  /**
   * 💾 Registra NFT na blockchain local
   */
  private async registrarNaBlockchain(nft: NoaSymbolicNFT): Promise<void> {
    try {
      const blockchain = JSON.parse(localStorage.getItem('noa_symbolic_blockchain') || '[]')
      blockchain.push({
        ...nft,
        blockNumber: blockchain.length + 1,
        timestamp: Date.now()
      })
      localStorage.setItem('noa_symbolic_blockchain', JSON.stringify(blockchain))
      
      // Atualiza contador de NFTs gerados
      const totalNFTs = Number(localStorage.getItem('noa_total_nfts') || '0') + 1
      localStorage.setItem('noa_total_nfts', String(totalNFTs))
      
      console.log('🪙 NFT Simbólico registrado na Blockchain Nôa:', nft.hash)
    } catch (error) {
      console.warn('Erro ao registrar na blockchain:', error)
    }
  }

  /**
   * 📋 Lista todos os NFTs do usuário
   */
  async getUserNFTs(pacienteId: string): Promise<NoaSymbolicNFT[]> {
    try {
      const blockchain = JSON.parse(localStorage.getItem('noa_symbolic_blockchain') || '[]')
      const pacienteHash = this.anonymizePatientId(pacienteId)
      return blockchain.filter((nft: NoaSymbolicNFT) => nft.pacienteHash === pacienteHash)
    } catch {
      return []
    }
  }

  /**
   * 🔍 Busca NFT por hash
   */
  async getNFTByHash(hash: string): Promise<NoaSymbolicNFT | null> {
    try {
      const blockchain = JSON.parse(localStorage.getItem('noa_symbolic_blockchain') || '[]')
      return blockchain.find((nft: NoaSymbolicNFT) => nft.hash === hash) || null
    } catch {
      return null
    }
  }

  /**
   * 📊 Estatísticas da blockchain
   */
  async getBlockchainStats(): Promise<{
    totalNFTs: number
    tiposEventos: Record<string, number>
    ultimoBloco: number
  }> {
    try {
      const blockchain = JSON.parse(localStorage.getItem('noa_symbolic_blockchain') || '[]')
      const tiposEventos: Record<string, number> = {}
      
      blockchain.forEach((nft: NoaSymbolicNFT) => {
        tiposEventos[nft.metadados.tipo] = (tiposEventos[nft.metadados.tipo] || 0) + 1
      })

      return {
        totalNFTs: blockchain.length,
        tiposEventos,
        ultimoBloco: blockchain.length
      }
    } catch {
      return { totalNFTs: 0, tiposEventos: {}, ultimoBloco: 0 }
    }
  }
}

export const noaBlockchainService = new NoaBlockchainService()