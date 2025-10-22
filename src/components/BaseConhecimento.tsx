import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { localKnowledgeBaseService, KnowledgeDocument } from '../services/localKnowledgeBaseService'
import { fileProcessingService } from '../services/fileProcessingService'

const BaseConhecimento: React.FC = () => {
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([])
  const [filteredDocuments, setFilteredDocuments] = useState<KnowledgeDocument[]>([])
  const [selectedDocument, setSelectedDocument] = useState<KnowledgeDocument | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [statistics, setStatistics] = useState<any>({})
  const [viewMode, setViewMode] = useState<'library' | 'list' | 'cards'>('library')

  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropZoneRef = useRef<HTMLDivElement>(null)

  // 🔄 CARREGAR DADOS
  useEffect(() => {
    loadDocuments()
    loadStatistics()
  }, [])

  // 🔍 FILTRAR DOCUMENTOS
  useEffect(() => {
    filterDocuments()
  }, [documents, searchTerm, selectedType, selectedCategory])

  const loadDocuments = async () => {
    try {
      setLoading(true)
      const docs = await localKnowledgeBaseService.getAllDocuments()
      setDocuments(docs)
      console.log(`📚 ${docs.length} documentos carregados`)
    } catch (error) {
      console.error('Erro ao carregar documentos:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadStatistics = async () => {
    try {
      const stats = await localKnowledgeBaseService.getStatistics()
      setStatistics(stats)
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error)
    }
  }

  const filterDocuments = async () => {
    try {
      const filtered = await localKnowledgeBaseService.searchDocuments(searchTerm, {
        type: selectedType !== 'all' ? selectedType : undefined,
        category: selectedCategory !== 'all' ? selectedCategory : undefined,
      })
      setFilteredDocuments(filtered)
    } catch (error) {
      console.error('Erro ao filtrar documentos:', error)
      setFilteredDocuments([])
    }
  }

  // 📁 UPLOAD DE ARQUIVOS
  const handleFileUpload = async (files: FileList) => {
    if (!files.length) return

    try {
      setUploading(true)
      console.log(`📤 Processando ${files.length} arquivo(s)...`)

      const processedFiles = await fileProcessingService.processMultipleFiles(files)

      for (const processed of processedFiles) {
        if (!processed.metadata.error) {
          await localKnowledgeBaseService.saveDocument({
            title: processed.metadata.filename,
            content: processed.content,
            type: processed.metadata.type as any,
            category: processed.category,
            tags: processed.tags,
            filename: processed.metadata.filename,
            fileSize: processed.metadata.size,
            lastModified: new Date().toISOString(),
          })
        }
      }

      await loadDocuments()
      await loadStatistics()

      console.log('✅ Upload concluído!')
    } catch (error) {
      console.error('❌ Erro no upload:', error)
      alert('Erro no upload: ' + error)
    } finally {
      setUploading(false)
    }
  }

  // 🗑️ DELETAR DOCUMENTO
  const handleDeleteDocument = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este documento?')) return

    try {
      await localKnowledgeBaseService.deleteDocument(id)
      await loadDocuments()
      await loadStatistics()
      setSelectedDocument(null)
    } catch (error) {
      console.error('Erro ao deletar documento:', error)
      alert('Erro ao deletar documento: ' + error)
    }
  }

  // 💾 EXPORTAR DADOS
  const handleExport = async () => {
    try {
      const data = await localKnowledgeBaseService.exportData()
      const blob = new Blob([data], { type: 'application/json' })
      const url = URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = url
      a.download = `noa-knowledge-base-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)

      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Erro ao exportar:', error)
      alert('Erro ao exportar dados: ' + error)
    }
  }

  // 🎨 DRAG & DROP
  useEffect(() => {
    const dropZone = dropZoneRef.current
    if (!dropZone) return

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault()
      dropZone.classList.add('border-blue-500', 'bg-blue-50')
    }

    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault()
      dropZone.classList.remove('border-blue-500', 'bg-blue-50')
    }

    const handleDrop = (e: DragEvent) => {
      e.preventDefault()
      dropZone.classList.remove('border-blue-500', 'bg-blue-50')

      if (e.dataTransfer?.files) {
        handleFileUpload(e.dataTransfer.files)
      }
    }

    dropZone.addEventListener('dragover', handleDragOver)
    dropZone.addEventListener('dragleave', handleDragLeave)
    dropZone.addEventListener('drop', handleDrop)

    return () => {
      dropZone.removeEventListener('dragover', handleDragOver)
      dropZone.removeEventListener('dragleave', handleDragLeave)
      dropZone.removeEventListener('drop', handleDrop)
    }
  }, [])

  // 📚 RENDER DA BIBLIOTECA PANÓPTICA
  const renderPanopticLibrary = () => (
    <div className="panoptic-library rounded-lg p-6 min-h-[400px]">
      <div className="flex flex-wrap gap-4 justify-center">
        {filteredDocuments.map((doc, index) => {
          const colors = [
            'from-blue-600 to-blue-800',
            'from-purple-600 to-purple-800',
            'from-green-600 to-green-800',
            'from-red-600 to-red-800',
            'from-yellow-600 to-yellow-800',
            'from-indigo-600 to-indigo-800',
            'from-pink-600 to-pink-800',
            'from-teal-600 to-teal-800',
          ]

          const colorClass = colors[index % colors.length]

          return (
            <motion.div
              key={doc.id}
              className="book-spine cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedDocument(doc)}
            >
              <div
                className={`book-cover w-12 h-48 bg-gradient-to-b ${colorClass} rounded-r-lg shadow-lg flex flex-col justify-between p-2`}
              >
                <div className="text-white text-xs font-bold transform -rotate-90 origin-left whitespace-nowrap overflow-hidden">
                  {doc.title.substring(0, 20)}
                </div>
                <div className="text-white text-[10px] opacity-75">{doc.type.toUpperCase()}</div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Prateleira visual */}
      <div className="shelf w-full h-4 bg-gradient-to-b from-amber-700 to-amber-900 mt-4 rounded shadow-lg"></div>
    </div>
  )

  // 📋 RENDER EM LISTA
  const renderListView = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Título
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Tipo
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Categoria
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Tags
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Data
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredDocuments.map(doc => (
              <tr
                key={doc.id}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelectedDocument(doc)}
              >
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                    {doc.title}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                    {doc.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{doc.category}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {doc.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="inline-flex px-1 py-0.5 text-xs rounded bg-gray-100 text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {new Date(doc.uploadDate).toLocaleDateString('pt-BR')}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={e => {
                      e.stopPropagation()
                      handleDeleteDocument(doc.id)
                    }}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  // 🎴 RENDER EM CARDS
  const renderCardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredDocuments.map(doc => (
        <motion.div
          key={doc.id}
          className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
          whileHover={{ y: -2 }}
          onClick={() => setSelectedDocument(doc)}
        >
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                {doc.type}
              </span>
              <button
                onClick={e => {
                  e.stopPropagation()
                  handleDeleteDocument(doc.id)
                }}
                className="text-red-600 hover:text-red-800"
              >
                <i className="fas fa-trash text-sm"></i>
              </button>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{doc.title}</h3>

            <p className="text-sm text-gray-600 mb-3 line-clamp-3">
              {doc.content.substring(0, 150)}...
            </p>

            <div className="flex flex-wrap gap-1 mb-3">
              {doc.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="inline-flex px-2 py-1 text-xs rounded bg-gray-100 text-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="text-xs text-gray-500">
              {doc.category} • {new Date(doc.uploadDate).toLocaleDateString('pt-BR')}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )

  const categories = [...new Set(documents.map(doc => doc.category))].filter(Boolean)
  const types = [...new Set(documents.map(doc => doc.type))].filter(Boolean)

  return (
    <div className="min-h-screen bg-gray-100 p-6 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                📚 Base de Conhecimento Panóptica
              </h1>
              <p className="text-gray-600 mt-2">
                Biblioteca inteligente com visualização estilo panóptico
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Seletor de Visualização */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                {[
                  { mode: 'library', icon: 'fa-book', label: 'Biblioteca' },
                  { mode: 'cards', icon: 'fa-th-large', label: 'Cards' },
                  { mode: 'list', icon: 'fa-list', label: 'Lista' },
                ].map(({ mode, icon, label }) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode as any)}
                    className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${
                      viewMode === mode
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    title={label}
                  >
                    <i className={`fas ${icon}`}></i>
                    <span className="hidden lg:inline">{label}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={handleExport}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                <i className="fas fa-download"></i>
                Exportar
              </button>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">
                {statistics.totalDocuments || 0}
              </div>
              <div className="text-sm text-blue-700">Documentos</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">
                {Object.keys(statistics.documentsByCategory || {}).length}
              </div>
              <div className="text-sm text-green-700">Categorias</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-600">
                {Object.keys(statistics.documentsByType || {}).length}
              </div>
              <div className="text-sm text-purple-700">Tipos</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-orange-600">
                {statistics.totalSize ? (statistics.totalSize / 1024 / 1024).toFixed(1) : '0'}MB
              </div>
              <div className="text-sm text-orange-700">Tamanho Total</div>
            </div>
          </div>
        </div>

        {/* Controles */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Upload */}
            <div className="flex-shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={fileProcessingService.getSupportedTypes().join(',')}
                onChange={e => e.target.files && handleFileUpload(e.target.files)}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
              >
                <i className="fas fa-plus"></i>
                {uploading ? 'Enviando...' : 'Upload Arquivos'}
              </button>
            </div>

            {/* Busca */}
            <div className="flex-1">
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder="Buscar documentos..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Filtros */}
            <div className="flex gap-3">
              <select
                value={selectedType}
                onChange={e => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="all">Todos os Tipos</option>
                {types.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="all">Todas as Categorias</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Drag & Drop Zone */}
        <div
          ref={dropZoneRef}
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 mb-6 text-center hover:border-blue-500 transition-colors"
        >
          <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-4"></i>
          <p className="text-gray-600">
            Arraste arquivos aqui ou{' '}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              clique para selecionar
            </span>
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Suporta: PDF, DOC, TXT, MD, CSV, JSON, imagens (máx{' '}
            {fileProcessingService.getMaxFileSize() / 1024 / 1024}MB)
          </p>
        </div>

        {/* Conteúdo Principal */}
        <div className="bg-white rounded-lg shadow-lg p-6 min-h-[600px]">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
                <p className="text-gray-600">Carregando documentos...</p>
              </div>
            </div>
          ) : filteredDocuments.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <i className="fas fa-book-open text-4xl text-gray-400 mb-4"></i>
                <p className="text-gray-600 mb-2">Nenhum documento encontrado</p>
                <p className="text-sm text-gray-500">
                  {documents.length === 0
                    ? 'Faça upload dos primeiros documentos'
                    : 'Tente ajustar os filtros de busca'}
                </p>
              </div>
            </div>
          ) : (
            <>
              {viewMode === 'library' && renderPanopticLibrary()}
              {viewMode === 'list' && renderListView()}
              {viewMode === 'cards' && renderCardView()}
            </>
          )}
        </div>

        {/* Modal de Documento */}
        <AnimatePresence>
          {selectedDocument && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedDocument(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
                onClick={e => e.stopPropagation()}
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedDocument.title}</h2>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <i className="fas fa-file"></i>
                          {selectedDocument.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <i className="fas fa-folder"></i>
                          {selectedDocument.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <i className="fas fa-calendar"></i>
                          {new Date(selectedDocument.uploadDate).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedDocument(null)}
                      className="text-gray-400 hover:text-gray-600 text-2xl"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {selectedDocument.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="inline-flex px-2 py-1 text-xs rounded bg-blue-100 text-blue-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                    {selectedDocument.content}
                  </pre>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default BaseConhecimento
