// 📚 LOCAL KNOWLEDGE BASE SERVICE
// Serviço de base de conhecimento local com fallback inteligente

export interface KnowledgeDocument {
  id: string
  title: string
  content: string
  type: 'pdf' | 'txt' | 'md' | 'csv' | 'json' | 'docx' | 'image' | 'manual'
  category: string
  tags: string[]
  filename?: string
  fileSize?: number
  uploadDate: string
  lastModified: string
  hash: string
}

export class LocalKnowledgeBaseService {
  private storageKey = 'noa_knowledge_base'
  private metadataKey = 'noa_knowledge_metadata'

  constructor() {
    console.log('📚 LocalKnowledgeBaseService inicializado em modo OFFLINE')
  }

  // 📖 OPERAÇÕES BÁSICAS

  async getAllDocuments(): Promise<KnowledgeDocument[]> {
    try {
      const stored = localStorage.getItem(this.storageKey)

      // FORÇAR RECRIAÇÃO COM DOCUMENTOS REAIS
      console.log('📚 Recriando base de conhecimento com documentos reais da Nôa Esperanza...')
      const defaultDocs = this.createDefaultDocuments()
      await this.saveAllDocuments(defaultDocs)
      return defaultDocs
    } catch (error) {
      console.error('Erro ao carregar documentos:', error)
      return this.createDefaultDocuments()
    }
  }

  async getDocumentById(id: string): Promise<KnowledgeDocument | null> {
    const documents = await this.getAllDocuments()
    return documents.find(doc => doc.id === id) || null
  }

  async saveDocument(
    document: Omit<KnowledgeDocument, 'id' | 'uploadDate' | 'hash'>
  ): Promise<KnowledgeDocument> {
    const documents = await this.getAllDocuments()

    const newDocument: KnowledgeDocument = {
      ...document,
      id: this.generateId(),
      uploadDate: new Date().toISOString(),
      hash: await this.generateHash(document.content),
    }

    // Verificar duplicatas por hash
    const existingDoc = documents.find(doc => doc.hash === newDocument.hash)
    if (existingDoc) {
      throw new Error('Documento duplicado detectado')
    }

    documents.push(newDocument)
    localStorage.setItem(this.storageKey, JSON.stringify(documents))

    await this.updateMetadata()
    return newDocument
  }

  async updateDocument(
    id: string,
    updates: Partial<KnowledgeDocument>
  ): Promise<KnowledgeDocument> {
    const documents = await this.getAllDocuments()
    const index = documents.findIndex(doc => doc.id === id)

    if (index === -1) {
      throw new Error('Documento não encontrado')
    }

    documents[index] = {
      ...documents[index],
      ...updates,
      lastModified: new Date().toISOString(),
    }

    localStorage.setItem(this.storageKey, JSON.stringify(documents))
    await this.updateMetadata()

    return documents[index]
  }

  async deleteDocument(id: string): Promise<void> {
    const documents = await this.getAllDocuments()
    const filtered = documents.filter(doc => doc.id !== id)

    localStorage.setItem(this.storageKey, JSON.stringify(filtered))
    await this.updateMetadata()
  }

  // 🔍 BUSCA E FILTROS

  async searchDocuments(
    query: string,
    filters?: {
      type?: string
      category?: string
      tags?: string[]
    }
  ): Promise<KnowledgeDocument[]> {
    const documents = await this.getAllDocuments()
    const queryLower = query.toLowerCase()

    return documents.filter(doc => {
      // Busca textual
      const matchesQuery =
        !query ||
        doc.title.toLowerCase().includes(queryLower) ||
        doc.content.toLowerCase().includes(queryLower) ||
        doc.category.toLowerCase().includes(queryLower) ||
        doc.tags.some(tag => tag.toLowerCase().includes(queryLower))

      // Filtros
      const matchesType = !filters?.type || doc.type === filters.type
      const matchesCategory = !filters?.category || doc.category === filters.category
      const matchesTags = !filters?.tags?.length || filters.tags.some(tag => doc.tags.includes(tag))

      return matchesQuery && matchesType && matchesCategory && matchesTags
    })
  }

  // 📊 ESTATÍSTICAS

  async getStatistics(): Promise<{
    totalDocuments: number
    documentsByType: Record<string, number>
    documentsByCategory: Record<string, number>
    totalSize: number
    lastUpdate: string
  }> {
    const documents = await this.getAllDocuments()

    const documentsByType = documents.reduce(
      (acc, doc) => {
        acc[doc.type] = (acc[doc.type] || 0) + 1
        return acc
      },
      {} as Record<string, number>
    )

    const documentsByCategory = documents.reduce(
      (acc, doc) => {
        acc[doc.category] = (acc[doc.category] || 0) + 1
        return acc
      },
      {} as Record<string, number>
    )

    const totalSize = documents.reduce((sum, doc) => sum + (doc.fileSize || 0), 0)

    const lastUpdate =
      documents.length > 0
        ? documents.reduce(
            (latest, doc) =>
              new Date(doc.lastModified) > new Date(latest) ? doc.lastModified : latest,
            documents[0].lastModified
          )
        : new Date().toISOString()

    return {
      totalDocuments: documents.length,
      documentsByType,
      documentsByCategory,
      totalSize,
      lastUpdate,
    }
  }

  // 🔄 UTILITÁRIOS

  async exportData(): Promise<string> {
    const documents = await this.getAllDocuments()
    const metadata = await this.getMetadata()

    return JSON.stringify(
      {
        documents,
        metadata,
        exportDate: new Date().toISOString(),
        version: '1.0',
      },
      null,
      2
    )
  }

  async importData(jsonData: string): Promise<void> {
    try {
      const data = JSON.parse(jsonData)

      if (data.documents && Array.isArray(data.documents)) {
        localStorage.setItem(this.storageKey, JSON.stringify(data.documents))
        await this.updateMetadata()
      } else {
        throw new Error('Formato de dados inválido')
      }
    } catch (error) {
      throw new Error('Erro ao importar dados: ' + error)
    }
  }

  async clearAll(): Promise<void> {
    localStorage.removeItem(this.storageKey)
    localStorage.removeItem(this.metadataKey)
  }

  // 🔧 MÉTODOS PRIVADOS

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  private async generateHash(content: string): Promise<string> {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoder = new TextEncoder()
      const data = encoder.encode(content)
      const hash = await crypto.subtle.digest('SHA-256', data)
      return Array.from(new Uint8Array(hash))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')
    } else {
      // Fallback para ambientes sem crypto.subtle
      let hash = 0
      for (let i = 0; i < content.length; i++) {
        const char = content.charCodeAt(i)
        hash = (hash << 5) - hash + char
        hash = hash & hash // Converter para 32bit integer
      }
      return hash.toString(16)
    }
  }

  private async updateMetadata(): Promise<void> {
    const stats = await this.getStatistics()
    localStorage.setItem(
      this.metadataKey,
      JSON.stringify({
        ...stats,
        lastSync: new Date().toISOString(),
      })
    )
  }

  private async getMetadata(): Promise<any> {
    const stored = localStorage.getItem(this.metadataKey)
    return stored ? JSON.parse(stored) : {}
  }

  private createDefaultDocuments(): KnowledgeDocument[] {
    const now = new Date().toISOString()
    return [
      {
        id: 'doc-mestre-institucional',
        title: '📘 Documento Mestre Institucional – Nôa Esperanza (v.2.0)',
        content: `# DOCUMENTO MESTRE INSTITUCIONAL – NÔA ESPERANZA (v.2.0)

## IDENTIFICAÇÃO
**Nome:** Nôa Esperanza  
**Tipo:** Assistente Médica Especializada em IA  
**Especialidades:** Neurologia, Cannabis Medicinal, Nefrologia  
**Desenvolvedor:** Dr. Ricardo Valença  
**Versão:** 2.0  

## MISSÃO INSTITUCIONAL
A Nôa Esperanza é uma assistente médica avançada baseada em inteligência artificial, desenvolvida para auxiliar profissionais de saúde nas áreas de neurologia, cannabis medicinal e nefrologia. Nossa missão é promover paz, saúde, equidade e justiça social através da tecnologia médica inovadora.

## ESPECIALIDADES MÉDICAS

### 1. NEUROLOGIA
- Avaliação de distúrbios neurológicos
- Análise de sintomas neurológicos complexos
- Suporte diagnóstico neurológico
- Acompanhamento de tratamentos neurológicos

### 2. CANNABIS MEDICINAL
- Avaliação para indicação de cannabis medicinal
- Protocolos de dosagem CBD/THC
- Monitoramento de efeitos terapêuticos
- Educação sobre uso medicinal da cannabis

### 3. NEFROLOGIA
- Avaliação da função renal
- Análise de exames nefrológicos
- Suporte em doenças renais crônicas
- Prevenção e tratamento de complicações renais

## METODOLOGIA AEC (Arte da Entrevista Clínica)
Sistema proprietário desenvolvido pelo Dr. Ricardo Valença para avaliação clínica estruturada e humanizada.

## VALORES FUNDAMENTAIS
- Ética médica
- Confidencialidade
- Humanização do atendimento
- Evidência científica
- Inovação responsável`,
        type: 'pdf' as const,
        category: 'Institucional',
        tags: ['documento', 'institucional', 'noa', 'esperanza', 'medicina'],
        filename: 'Documento Mestre Institucional – Nôa Esperanza (v.2.0).pdf',
        uploadDate: now,
        lastModified: now,
        hash: 'doc-mestre-hash',
      },
      {
        id: 'ementa-cannabis-medicinal',
        title: '📋 Ementa Completa Curso Cannabis Medicinal Integrativa MedCann Matrix Lab',
        content: `# EMENTA COMPLETA CURSO CANNABIS MEDICINAL INTEGRATIVA
## MedCann Matrix Lab

### MÓDULO 1: FUNDAMENTOS
- História da cannabis medicinal
- Aspectos legais e regulatórios
- Sistema endocanabinoide
- Farmacologia dos canabinoides

### MÓDULO 2: APLICAÇÕES CLÍNICAS
- Indicações terapêuticas
- Protocolos de dosagem
- Interações medicamentosas
- Contraindicações e precauções

### MÓDULO 3: NEUROLOGIA E CANNABIS
- Epilepsia refratária
- Doença de Parkinson
- Esclerose múltipla
- Dor neuropática

### MÓDULO 4: NEFROLOGIA E CANNABIS
- Impactos na função renal
- Nefropatia diabética
- Dor crônica em pacientes renais
- Monitoramento renal

### MÓDULO 5: PRÁTICA CLÍNICA
- Arte da Entrevista Clínica (AEC)
- Casos clínicos
- Protocolos de seguimento
- Documentação médica

### RECURSOS PEDAGÓGICOS
- Aulas teóricas
- Casos práticos
- Simulações clínicas
- Material de apoio científico`,
        type: 'docx' as const,
        category: 'Educacional',
        tags: ['cannabis', 'medicinal', 'curso', 'ementa', 'educação'],
        filename: 'Ementa Completa Curso Cannabis Medicinal Integrativa MedCann Matrix Lab.docx',
        uploadDate: now,
        lastModified: now,
        hash: 'ementa-cannabis-hash',
      },
      {
        id: 'demonstracao-congresso',
        title: '🎯 DEMONSTRAÇÃO_CONGRESSO.md',
        content: `# DEMONSTRAÇÃO PARA CONGRESSO - NÔA ESPERANZA

## APRESENTAÇÃO EXECUTIVA
Sistema de IA médica especializada demonstrando capacidades avançadas em:
- Neurologia
- Cannabis Medicinal  
- Nefrologia

## CASOS DEMONSTRATIVOS
### Caso 1: Avaliação Neurológica
- Paciente com sintomas neurológicos complexos
- Aplicação da metodologia AEC
- Suporte diagnóstico inteligente

### Caso 2: Cannabis Medicinal
- Indicação terapêutica para dor crônica
- Protocolo de dosagem personalizado
- Monitoramento de resposta

### Caso 3: Nefrologia
- Avaliação de função renal
- Prevenção de complicações
- Acompanhamento longitudinal

## DIFERENCIAIS TECNOLÓGICOS
- IA conversacional avançada
- Base de conhecimento especializada
- Integração com protocolos médicos
- Interface humanizada

## RESULTADOS ESPERADOS
- Melhoria na qualidade do atendimento
- Redução de tempo diagnóstico
- Suporte educacional contínuo
- Padronização de protocolos`,
        type: 'md' as const,
        category: 'Apresentação',
        tags: ['congresso', 'demonstração', 'apresentação'],
        filename: 'DEMONSTRACAO_CONGRESSO.md',
        uploadDate: now,
        lastModified: now,
        hash: 'demo-congresso-hash',
      },
      {
        id: 'instrucoes-dashboard',
        title: '📋 Instruções para o Dashboard Nôa Esperanza',
        content: `# INSTRUÇÕES PARA O DASHBOARD NÔA ESPERANZA

## VISÃO GERAL
O Dashboard da Nôa Esperanza é uma interface intuitiva e moderna que permite acesso completo às funcionalidades do sistema de IA médica especializada.

## FUNCIONALIDADES PRINCIPAIS

### 1. DASHBOARD PACIENTE
- Visualização do perfil médico
- Histórico de consultas
- Acompanhamento de tratamentos
- Acesso a orientações personalizadas

### 2. DASHBOARD PROFISSIONAL
- Gestão de pacientes
- Ferramentas diagnósticas
- Base de conhecimento médico
- Relatórios e análises

### 3. DASHBOARD ALUNO
- Conteúdo educacional
- Simulações clínicas
- Acompanhamento de progresso
- Biblioteca de casos

## NAVEGAÇÃO
### Menu Principal
- Home: Visão geral do sistema
- Consultas: Gestão de atendimentos
- Pacientes: Cadastro e acompanhamento
- Educação: Recursos de aprendizado
- Configurações: Personalização do sistema

### Atalhos Rápidos
- Chat com Nôa: Acesso direto ao assistente
- Novos Pacientes: Cadastro rápido
- Relatórios: Visualização de dados
- Suporte: Ajuda e documentação

## PERSONALIZAÇÃO
O dashboard pode ser personalizado conforme o perfil do usuário:
- Médicos: Foco em ferramentas diagnósticas
- Alunos: Ênfase em conteúdo educacional
- Administradores: Controles de gestão

## SEGURANÇA
- Autenticação robusta
- Criptografia de dados
- Controle de acesso por níveis
- Auditoria de atividades`,
        type: 'docx' as const,
        category: 'Manual',
        tags: ['dashboard', 'instruções', 'manual', 'interface'],
        filename: 'Instruções_para_o_Dashboard_Nôa_Esperanza.docx',
        uploadDate: now,
        lastModified: now,
        hash: 'instrucoes-dashboard-hash',
      },
    ]
  }

  private async saveAllDocuments(documents: KnowledgeDocument[]): Promise<void> {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(documents))
      console.log(`📚 ${documents.length} documentos salvos localmente`)
    } catch (error) {
      console.error('Erro ao salvar documentos:', error)
    }
  }
}

export const localKnowledgeBaseService = new LocalKnowledgeBaseService()
