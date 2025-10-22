// 📁 FILE PROCESSING SERVICE
// Processa diferentes tipos de arquivos para a base de conhecimento

export interface ProcessedFile {
  content: string
  metadata: {
    type: string
    size: number
    filename: string
    extractedText?: string
    error?: string
  }
  tags: string[]
  category: string
}

export class FileProcessingService {
  private maxFileSize = 50 * 1024 * 1024 // 50MB

  async processFile(file: File): Promise<ProcessedFile> {
    // Validar tamanho
    if (file.size > this.maxFileSize) {
      throw new Error(`Arquivo muito grande. Máximo: ${this.maxFileSize / 1024 / 1024}MB`)
    }

    // Determinar tipo e processar
    const fileType = this.getFileType(file)
    let content = ''
    let extractedText = ''

    try {
      switch (fileType) {
        case 'txt':
        case 'md':
        case 'csv':
        case 'json':
          content = await this.readTextFile(file)
          extractedText = content
          break

        case 'pdf':
          content = await this.processPDF(file)
          extractedText = content
          break

        case 'docx':
          content = await this.processDocx(file)
          extractedText = content
          break

        case 'image':
          content = await this.processImage(file)
          extractedText = `Imagem: ${file.name}`
          break

        default:
          throw new Error(`Tipo de arquivo não suportado: ${file.type}`)
      }

      // Gerar tags automáticas
      const tags = this.generateTags(file.name, content)
      const category = this.categorizeFile(file.name, content, fileType)

      return {
        content,
        metadata: {
          type: fileType,
          size: file.size,
          filename: file.name,
          extractedText,
        },
        tags,
        category,
      }
    } catch (error) {
      return {
        content: `Erro ao processar arquivo: ${error}`,
        metadata: {
          type: fileType,
          size: file.size,
          filename: file.name,
          error: error instanceof Error ? error.message : String(error),
        },
        tags: ['erro', 'não-processado'],
        category: 'erro',
      }
    }
  }

  async processMultipleFiles(files: FileList | File[]): Promise<ProcessedFile[]> {
    const fileArray = Array.from(files)
    const results: ProcessedFile[] = []

    for (const file of fileArray) {
      try {
        const processed = await this.processFile(file)
        results.push(processed)
      } catch (error) {
        results.push({
          content: `Erro ao processar ${file.name}: ${error}`,
          metadata: {
            type: 'error',
            size: file.size,
            filename: file.name,
            error: error instanceof Error ? error.message : String(error),
          },
          tags: ['erro'],
          category: 'erro',
        })
      }
    }

    return results
  }

  // 📄 PROCESSADORES POR TIPO

  private async readTextFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = e => resolve((e.target?.result as string) || '')
      reader.onerror = () => reject(new Error('Erro ao ler arquivo de texto'))
      reader.readAsText(file, 'UTF-8')
    })
  }

  private async processPDF(file: File): Promise<string> {
    // Simulação - em produção usaria PDF.js
    const arrayBuffer = await file.arrayBuffer()

    // Por enquanto, retorna informações básicas
    return `📄 PDF Document: ${file.name}
Tamanho: ${(file.size / 1024).toFixed(2)} KB
Tipo: Documento PDF

⚠️ Conteúdo completo será extraído com PDF.js na próxima versão.

Para agora, use este espaço para adicionar manualmente o conteúdo do PDF ou uma descrição do documento.`
  }

  private async processDocx(file: File): Promise<string> {
    // Simulação - em produção usaria mammoth.js ou similar
    return `📝 Word Document: ${file.name}
Tamanho: ${(file.size / 1024).toFixed(2)} KB
Tipo: Documento Word

⚠️ Conteúdo completo será extraído com Mammoth.js na próxima versão.

Para agora, use este espaço para adicionar manualmente o conteúdo do documento ou uma descrição.`
  }

  private async processImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = e => {
        const base64 = e.target?.result as string
        resolve(`🖼️ Imagem: ${file.name}
Tamanho: ${(file.size / 1024).toFixed(2)} KB
Tipo: ${file.type}

Data URL: ${base64.substring(0, 100)}...

⚠️ OCR será implementado na próxima versão para extrair texto de imagens.`)
      }
      reader.onerror = () => reject(new Error('Erro ao processar imagem'))
      reader.readAsDataURL(file)
    })
  }

  // 🏷️ GERAÇÃO DE TAGS E CATEGORIAS

  private generateTags(filename: string, content: string): string[] {
    const tags = new Set<string>()

    // Tags baseadas no nome do arquivo
    const nameWords = filename
      .toLowerCase()
      .replace(/\.[^/.]+$/, '') // remover extensão
      .split(/[^a-záéíóúâêîôûàèìòùãõç]+/)
      .filter(word => word.length > 2)

    nameWords.forEach(word => tags.add(word))

    // Tags baseadas no conteúdo
    const contentLower = content.toLowerCase()

    // Termos médicos comuns
    const medicalTerms = [
      'paciente',
      'diagnóstico',
      'tratamento',
      'medicamento',
      'sintoma',
      'cannabis',
      'cbd',
      'thc',
      'neurologia',
      'nefrologia',
      'protocolo',
      'avaliação',
      'clínico',
      'terapia',
      'dose',
      'prescrição',
    ]

    medicalTerms.forEach(term => {
      if (contentLower.includes(term)) {
        tags.add(term)
      }
    })

    // Tags por tipo de documento
    if (contentLower.includes('protocolo') || contentLower.includes('guideline')) {
      tags.add('protocolo')
    }
    if (contentLower.includes('pesquisa') || contentLower.includes('estudo')) {
      tags.add('pesquisa')
    }
    if (contentLower.includes('relat') || contentLower.includes('report')) {
      tags.add('relatório')
    }

    return Array.from(tags).slice(0, 10) // máximo 10 tags
  }

  private categorizeFile(filename: string, content: string, fileType: string): string {
    const contentLower = content.toLowerCase()
    const filenameLower = filename.toLowerCase()

    // Categorias por conteúdo
    if (
      contentLower.includes('cannabis') ||
      contentLower.includes('cbd') ||
      contentLower.includes('thc')
    ) {
      return 'Cannabis Medicinal'
    }
    if (contentLower.includes('neurologia') || contentLower.includes('neuro')) {
      return 'Neurologia'
    }
    if (
      contentLower.includes('nefrologia') ||
      contentLower.includes('rim') ||
      contentLower.includes('renal')
    ) {
      return 'Nefrologia'
    }
    if (contentLower.includes('protocolo') || contentLower.includes('guideline')) {
      return 'Protocolos'
    }
    if (
      contentLower.includes('pesquisa') ||
      contentLower.includes('estudo') ||
      contentLower.includes('research')
    ) {
      return 'Pesquisas'
    }
    if (contentLower.includes('relat') || contentLower.includes('report')) {
      return 'Relatórios'
    }

    // Categorias por tipo de arquivo
    switch (fileType) {
      case 'pdf':
        return 'Documentos PDF'
      case 'image':
        return 'Imagens'
      case 'docx':
        return 'Documentos Word'
      default:
        return 'Documentos Gerais'
    }
  }

  // 🔧 UTILITÁRIOS

  private getFileType(file: File): string {
    const extension = file.name.toLowerCase().split('.').pop() || ''

    if (['txt', 'md', 'csv', 'json'].includes(extension)) {
      return extension
    }
    if (extension === 'pdf') {
      return 'pdf'
    }
    if (['doc', 'docx'].includes(extension)) {
      return 'docx'
    }
    if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(extension)) {
      return 'image'
    }

    return 'unknown'
  }

  getSupportedTypes(): string[] {
    return [
      'text/plain',
      'text/markdown',
      'text/csv',
      'application/json',
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/bmp',
      'image/webp',
    ]
  }

  getMaxFileSize(): number {
    return this.maxFileSize
  }
}

export const fileProcessingService = new FileProcessingService()
