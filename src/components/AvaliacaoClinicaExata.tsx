import React, { useState, useEffect, useRef } from 'react'
import { avaliacaoClinica } from '../services/avaliacaoClinicaExata'

interface AvaliacaoClinicaExataProps {
  onNoaFalando?: (falando: boolean) => void
}

export const AvaliacaoClinicaExata: React.FC<AvaliacaoClinicaExataProps> = ({ onNoaFalando }) => {
  const [mensagem, setMensagem] = useState<string>('')
  const [resposta, setResposta] = useState<string>('')
  const [historico, setHistorico] = useState<{ tipo: 'sistema' | 'usuario'; texto: string }[]>([])
  const [aguardandoResposta, setAguardandoResposta] = useState<boolean>(false)
  const [avaliacaoIniciada, setAvaliacaoIniciada] = useState<boolean>(false)
  const [avaliacaoConcluida, setAvaliacaoConcluida] = useState<boolean>(false)
  const [relatorioDisponivel, setRelatorioDisponivel] = useState<boolean>(false)

  const chatRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Scroll automático para o final do chat
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [historico])

  const iniciarAvaliacao = () => {
    const primeiraPergunta = avaliacaoClinica.iniciarAvaliacao()
    setMensagem(primeiraPergunta)
    setHistorico([{ tipo: 'sistema', texto: primeiraPergunta }])
    setAguardandoResposta(true)
    setAvaliacaoIniciada(true)
    
    // Nôa fala quando inicia a avaliação
    if (onNoaFalando) {
      onNoaFalando(true)
      setTimeout(() => onNoaFalando(false), 2000) // Para de falar após 2 segundos
    }
    
    console.log('🚀 Avaliação iniciada com a instrução exata do Dr. Ricardo Valença')
  }

  const enviarResposta = () => {
    if (!resposta.trim() || !aguardandoResposta) return

    // Adicionar resposta do usuário ao histórico
    const novoHistorico = [...historico, { tipo: 'usuario' as const, texto: resposta }]
    setHistorico(novoHistorico)

    console.log(`💬 Usuário respondeu: "${resposta}"`)
    console.log(`📍 Estado antes do processamento:`, avaliacaoClinica.getEstado())

    // Processar resposta e obter próxima pergunta
    const proximaPergunta = avaliacaoClinica.processarResposta(resposta)

    const estadoAtual = avaliacaoClinica.getEstado()
    console.log(`📊 Estado após processamento:`, estadoAtual)
    console.log(`📍 Etapa: ${estadoAtual.etapaAtual}`)

    if (estadoAtual.etapaAtual === 'desenvolvimento_indiciario') {
      console.log(`🎯 Aspecto atual: ${estadoAtual.aspectoAtual + 1}/7`)
      const aspectos = ['ONDE', 'QUANDO', 'COMO', 'O QUE MAIS', 'MELHORA', 'PIORA', 'IMPACTO']
      console.log(`🔍 Próximo aspecto: ${aspectos[estadoAtual.aspectoAtual] || 'CONCLUÍDO'}`)
    }

    // Verificar se a avaliação foi concluída
    if (proximaPergunta.includes('Seu relatório resumido está pronto para download')) {
      setAvaliacaoConcluida(true)
      setRelatorioDisponivel(true)
      setAguardandoResposta(false)
      console.log('✅ Avaliação concluída - relatório disponível')
    }

    // Adicionar resposta do sistema ao histórico
    setHistorico([...novoHistorico, { tipo: 'sistema', texto: proximaPergunta }])
    setMensagem(proximaPergunta)
    setResposta('')
    
    // Nôa fala quando ela responde
    if (onNoaFalando) {
      onNoaFalando(true)
      setTimeout(() => onNoaFalando(false), 3000) // Para de falar após 3 segundos
    }

    console.log(`⏳ Aguardando resposta: ${avaliacaoClinica.isAguardandoResposta()}`)
  }

  const baixarRelatorio = () => {
    const relatorio = avaliacaoClinica.gerarRelatorioFinal()
    const blob = new Blob([relatorio], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `relatorio-avaliacao-clinica-${new Date().toLocaleDateString('pt-BR').replace(/\//g, '-')}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    console.log('📄 Relatório baixado com sucesso')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      enviarResposta()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto bg-slate-700 rounded-lg shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 text-white p-6">
          <h1 className="text-2xl font-bold">Avaliação Clínica Inicial</h1>
          <p className="text-emerald-100 mt-2">Método Dr. Ricardo Valença - Nôa Esperanza</p>
          {avaliacaoIniciada && (
            <div className="mt-3 text-sm text-emerald-100">
              Etapa atual:{' '}
              <span className="font-semibold">{avaliacaoClinica.getEstado().etapaAtual}</span>
              {avaliacaoClinica.getEstado().etapaAtual === 'desenvolvimento_indiciario' && (
                <span className="ml-2">
                  (Aspecto {avaliacaoClinica.getEstado().aspectoAtual + 1}/7)
                </span>
              )}
            </div>
          )}
        </div>

        {/* Chat Area */}
        <div className="h-96 overflow-y-auto p-6 space-y-4" ref={chatRef}>
          {!avaliacaoIniciada ? (
            <div className="text-center py-8">
              <div className="bg-slate-600 border border-slate-500 rounded-lg p-6 mb-6">
                <h2 className="text-lg font-semibold text-white mb-2">
                  Bem-vindo à Avaliação Clínica Inicial
                </h2>
                <p className="text-emerald-300 mb-4">
                  Este sistema segue exatamente o método desenvolvido pelo Dr. Ricardo Valença para
                  realizar uma avaliação clínica inicial completa e estruturada.
                </p>
                <div className="text-left text-sm text-emerald-200">
                  <p className="font-semibold mb-2">A avaliação incluirá:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Abertura e apresentação</li>
                    <li>Formação da lista indiciária</li>
                    <li>Identificação da queixa principal</li>
                    <li>Desenvolvimento indiciário (7 aspectos)</li>
                    <li>História patológica pregressa</li>
                    <li>História familiar (materna e paterna)</li>
                    <li>Hábitos de vida</li>
                    <li>Medicações e alergias</li>
                    <li>Fechamento consensual com hipóteses</li>
                    <li>Relatório final</li>
                  </ul>
                </div>
              </div>
              <button
                onClick={iniciarAvaliacao}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-md"
              >
                Iniciar Avaliação Clínica
              </button>
            </div>
          ) : (
            <>
              {historico.map((item, index) => (
                <div
                  key={index}
                  className={`flex ${item.tipo === 'usuario' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-3xl p-4 rounded-lg ${
                      item.tipo === 'usuario'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{item.texto}</div>
                    {item.tipo === 'sistema' && (
                      <div className="text-xs mt-2 opacity-70">Nôa Esperanza</div>
                    )}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Input Area */}
        {avaliacaoIniciada && !avaliacaoConcluida && (
          <div className="border-t border-slate-600 bg-slate-600 p-4">
            <div className="flex space-x-3">
              <textarea
                value={resposta}
                onChange={e => setResposta(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua resposta..."
                className="flex-1 p-3 border border-slate-500 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none placeholder-gray-400"
                rows={2}
                disabled={!aguardandoResposta}
              />
              <button
                onClick={enviarResposta}
                disabled={!resposta.trim() || !aguardandoResposta}
                className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
              >
                Enviar
              </button>
            </div>
            {!aguardandoResposta && (
              <div className="text-center text-gray-500 text-sm mt-2">
                Processando sua resposta...
              </div>
            )}
          </div>
        )}

        {/* Relatório Download */}
        {relatorioDisponivel && (
          <div className="border-t border-slate-600 bg-slate-600 p-4">
            <div className="text-center">
              <div className="text-emerald-300 font-semibold mb-3">
                ✅ Avaliação Clínica Concluída!
              </div>
              <button
                onClick={baixarRelatorio}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md"
              >
                📄 Baixar Relatório Completo
              </button>
              <div className="text-sm text-emerald-200 mt-2">
                Recomendação: Agende sua consulta com Dr. Ricardo Valença
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-slate-600 text-center p-4 text-sm text-slate-300">
          <p>
            Método de Avaliação Clínica desenvolvido pelo Dr. Ricardo Valença
            <br />
            Implementado pela Nôa Esperanza
          </p>
        </div>
      </div>
    </div>
  )
}

export default AvaliacaoClinicaExata
