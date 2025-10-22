import React, { useState } from 'react'
import { NoaSymbolicNFT } from '../services/noaBlockchainService'

interface SymbolicNFTDisplayProps {
  nft: NoaSymbolicNFT
  onDownload?: () => void
  size?: 'small' | 'medium' | 'large'
}

export const SymbolicNFTDisplay: React.FC<SymbolicNFTDisplayProps> = ({
  nft,
  onDownload,
  size = 'medium'
}) => {
  const [showDetails, setShowDetails] = useState(false)

  const sizeClasses = {
    small: 'w-32 h-32',
    medium: 'w-48 h-48',
    large: 'w-64 h-64'
  }

  const downloadNFT = () => {
    const nftData = {
      ...nft,
      certificacao_completa: {
        blockchain: 'Nôa Esperanza Symbolic Chain',
        type: 'Certificação de Escuta Clínica',
        immutable: true,
        verified: true
      }
    }

    const blob = new Blob([JSON.stringify(nftData, null, 2)], { 
      type: 'application/json' 
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `nft_escuta_${nft.id}.json`
    a.click()
    URL.revokeObjectURL(url)
    
    if (onDownload) onDownload()
  }

  return (
    <div className="bg-slate-800/50 rounded-xl p-6 border border-emerald-400/20 backdrop-blur-sm">
      {/* Header do NFT */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm">🪙</span>
          </div>
          <div>
            <h3 className="text-emerald-400 font-semibold text-sm">NFT Simbólico Nôa</h3>
            <p className="text-gray-400 text-xs">Certificação de Escuta</p>
          </div>
        </div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <i className={`fas fa-${showDetails ? 'eye-slash' : 'eye'} text-sm`}></i>
        </button>
      </div>

      {/* Arte Visual do NFT */}
      <div className="flex justify-center mb-4">
        <div 
          className={`${sizeClasses[size]} rounded-lg overflow-hidden border-2 border-emerald-400/30`}
          dangerouslySetInnerHTML={{ __html: nft.arte.svg }}
        />
      </div>

      {/* Informações Básicas */}
      <div className="space-y-3">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Evento</p>
          <p className="text-emerald-400 font-medium">{nft.evento}</p>
        </div>

        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Resumo Simbólico</p>
          <p className="text-gray-300 text-sm leading-relaxed italic">
            "{nft.resumoSimbolico}"
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-gray-400 uppercase tracking-wide">Data</p>
            <p className="text-white">{nft.data}</p>
          </div>
          <div>
            <p className="text-gray-400 uppercase tracking-wide">Metodologia</p>
            <p className="text-white">{nft.metadados.metodologia}</p>
          </div>
        </div>

        {/* Hash de Certificação */}
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Hash Blockchain</p>
          <div className="bg-slate-900/50 rounded p-2 mt-1">
            <p className="text-emerald-400 font-mono text-xs break-all">{nft.hash}</p>
          </div>
        </div>

        {showDetails && (
          <div className="space-y-3 pt-3 border-t border-gray-700">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">ID do Paciente (Anonimizado)</p>
              <p className="text-gray-300 font-mono text-xs">{nft.pacienteHash}</p>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Assinatura Digital</p>
              <p className="text-gray-300 font-mono text-xs">{nft.certificacao.assinatura}</p>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">QR Code de Verificação</p>
              <p className="text-blue-400 text-xs underline">{nft.certificacao.qrCode}</p>
            </div>

            {nft.metadados.momentoEspecial && (
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Momento Especial</p>
                <p className="text-gray-300 text-xs italic">"{nft.metadados.momentoEspecial}"</p>
              </div>
            )}
          </div>
        )}

        {/* Status de Verificação */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
            <span className="text-emerald-400 text-xs">Verificado na Blockchain</span>
          </div>
          <span className="text-gray-400 text-xs">
            {new Date(nft.certificacao.timestamp).toLocaleString('pt-BR')}
          </span>
        </div>

        {/* Ações */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={downloadNFT}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            <i className="fas fa-download text-xs"></i>
            Baixar Certificado
          </button>
          <button
            onClick={() => navigator.clipboard.writeText(nft.hash)}
            className="bg-slate-700 hover:bg-slate-600 text-gray-300 px-4 py-2 rounded-lg text-sm transition-colors"
            title="Copiar Hash"
          >
            <i className="fas fa-copy text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  )
}

interface NFTGalleryProps {
  nfts: NoaSymbolicNFT[]
  title?: string
}

export const NFTGallery: React.FC<NFTGalleryProps> = ({ 
  nfts, 
  title = "Seus NFTs de Escuta Certificada" 
}) => {
  if (nfts.length === 0) {
    return (
      <div className="bg-slate-800/50 rounded-xl p-8 border border-gray-700 text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span className="text-white text-2xl">🪙</span>
        </div>
        <h3 className="text-white font-semibold mb-2">Nenhum NFT Simbólico</h3>
        <p className="text-gray-400 text-sm">
          Complete uma avaliação clínica para receber seu primeiro certificado de escuta.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-white flex items-center gap-3">
        <span className="text-2xl">🪙</span>
        {title}
        <span className="bg-emerald-600 text-white px-2 py-1 rounded-full text-xs">
          {nfts.length}
        </span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nfts.map((nft) => (
          <SymbolicNFTDisplay
            key={nft.id}
            nft={nft}
            size="medium"
          />
        ))}
      </div>
    </div>
  )
}