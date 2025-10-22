import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'

interface UserTypeSelection {
  aluno: boolean
  profissional: boolean
  paciente: boolean
}

const HomePage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [currentStep, setCurrentStep] = useState<'welcome' | 'terms' | 'userType' | 'hybrid'>(
    'welcome'
  )
  const [userSelection, setUserSelection] = useState<UserTypeSelection>({
    aluno: false,
    profissional: false,
    paciente: false,
  })
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [generatedNFT, setGeneratedNFT] = useState<string | null>(null)

  // Valores da Campanha Escute-se
  const campanhaValues = [
    {
      title: 'Escuta Figital',
      description:
        'Transformamos a escuta clínica em uma experiência digital rastreável e certificada',
      icon: '👂',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Arte da Entrevista',
      description: 'Metodologia do Dr. Ricardo Valença com 28 blocos estruturados (IMRE)',
      icon: '🎨',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Blockchain Simbólica',
      description:
        'Certificação NFT sem valor monetário, focada na validação da escuta qualificada',
      icon: '🪙',
      color: 'from-purple-500 to-pink-600',
    },
    {
      title: 'Cuidado Multimodal',
      description: 'Integrando neurologia, cannabis medicinal e nefrologia em uma plataforma única',
      icon: '🏥',
      color: 'from-orange-500 to-red-600',
    },
  ]

  const userTypes = [
    {
      type: 'aluno',
      title: 'Sou Aluno',
      description: 'Curso Arte da Entrevista Clínica e metodologia IMRE',
      icon: '🎓',
      color: 'from-green-400 to-emerald-600',
      features: ['Curso completo', 'Simulações práticas', 'Certificação NFT', 'Avaliações'],
    },
    {
      type: 'profissional',
      title: 'Sou Profissional',
      description: 'Pesquisa, ensino e atendimento clínico especializado',
      icon: '👨‍⚕️',
      color: 'from-blue-400 to-cyan-600',
      features: ['LabPEC', 'Pesquisa com IA', 'Consultas', 'Publicações'],
    },
    {
      type: 'paciente',
      title: 'Sou Paciente',
      description: 'Avaliação clínica inicial e acompanhamento personalizado',
      icon: '🩺',
      color: 'from-purple-400 to-pink-600',
      features: ['Avaliação inicial', 'Relatórios', 'Telemedicina', 'NFT de escuta'],
    },
  ]

  const handleUserTypeToggle = (type: keyof UserTypeSelection) => {
    setUserSelection(prev => ({
      ...prev,
      [type]: !prev[type],
    }))
  }

  const handleContinue = () => {
    const selectedTypes = Object.entries(userSelection).filter(([_, selected]) => selected)

    if (selectedTypes.length === 0) {
      alert('Por favor, selecione pelo menos um tipo de usuário')
      return
    }

    // Gerar NFT simbólico
    const nftHash = `nft_${Date.now()}_${selectedTypes.map(([type]) => type).join('_')}`
    setGeneratedNFT(nftHash)

    // Se selecionou mais de um tipo, mostrar pergunta sobre perfil híbrido
    if (selectedTypes.length > 1) {
      setCurrentStep('hybrid')
    } else {
      // Navegar diretamente para o dashboard do tipo selecionado
      const [selectedType] = selectedTypes
      navigateToDashboard(selectedType[0])
    }
  }

  const navigateToDashboard = (userType: string) => {
    // Salvar seleção no localStorage
    localStorage.setItem('user_type_selection', JSON.stringify(userSelection))
    localStorage.setItem('user_nft_hash', generatedNFT || '')

    // Navegar para o dashboard apropriado
    switch (userType) {
      case 'aluno':
        navigate('/app/aluno')
        break
      case 'profissional':
        navigate('/app/profissional')
        break
      case 'paciente':
        navigate('/app/paciente')
        break
      default:
        navigate('/app/paciente')
    }
  }

  const handleHybridChoice = (primaryType: string) => {
    navigateToDashboard(primaryType)
  }

  // Redirecionar se já logado e com tipo definido
  useEffect(() => {
    if (user) {
      const savedSelection = localStorage.getItem('user_type_selection')
      if (savedSelection) {
        const selection = JSON.parse(savedSelection)
        const selectedTypes = Object.entries(selection).filter(([_, selected]) => selected)
        if (selectedTypes.length === 1) {
          navigateToDashboard(selectedTypes[0][0])
        }
      }
    }
  }, [user])

  return (
    <div className="min-h-screen max-h-screen overflow-y-auto bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="container mx-auto px-4 py-6 min-h-full">
        <AnimatePresence mode="wait">
          {/* Etapa 1: Bem-vindo à Campanha Escute-se */}
          {currentStep === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              {/* Logo e Título */}
              <div className="space-y-6">
                <div className="w-32 h-32 mx-auto bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full flex items-center justify-center mb-6">
                  <img
                    src="/logo-noa-triangulo.gif"
                    alt="Nôa Esperanza"
                    className="w-24 h-24 object-cover rounded-full"
                  />
                </div>

                <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
                  Nôa Esperanza
                </h1>

                <h2 className="text-2xl font-semibold text-gray-300">
                  Campanha <span className="text-emerald-400">"Escute-se"</span>
                </h2>

                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                  Plataforma pioneira em escuta clínica figital com certificação blockchain
                  simbólica. Transformando a arte da entrevista médica através da metodologia do Dr.
                  Ricardo Valença.
                </p>
              </div>

              {/* Cards dos Valores */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-12">
                {campanhaValues.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-gradient-to-br ${value.color} p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
                  >
                    <div className="text-4xl mb-4">{value.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-sm opacity-90">{value.description}</p>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() => setCurrentStep('terms')}
                className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Conhecer a Plataforma
              </button>
            </motion.div>
          )}

          {/* Etapa 2: Termos de Segurança Blockchain */}
          {currentStep === 'terms' && (
            <motion.div
              key="terms"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-emerald-400 mb-4">
                  Termos de Segurança e Blockchain
                </h2>
                <p className="text-gray-400">Por favor, leia e aceite os termos para continuar</p>
              </div>

              <div className="bg-slate-800 rounded-xl p-8 border border-emerald-400/30">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">🔒</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">Proteção de Dados</h3>
                      <p className="text-gray-300">
                        Todos os seus dados são protegidos por criptografia avançada e tecnologia
                        blockchain simbólica, garantindo total segurança, integridade e controle
                        sobre suas informações médicas.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">🪙</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">NFT Simbólica</h3>
                      <p className="text-gray-300">
                        Nossos NFTs são puramente simbólicos, <strong>SEM VALOR MONETÁRIO</strong>,
                        focados exclusivamente na certificação da qualidade da escuta clínica e
                        validação metodológica.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">📋</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">Uso dos Dados</h3>
                      <p className="text-gray-300">
                        Seus dados são utilizados exclusivamente para fins médicos, educacionais e
                        de pesquisa, sempre respeitando a LGPD e princípios éticos da medicina.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-slate-700 rounded-lg">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={e => setAcceptedTerms(e.target.checked)}
                      className="mt-1 w-5 h-5 text-emerald-600 bg-slate-600 border-slate-500 rounded focus:ring-emerald-500"
                    />
                    <span className="text-gray-300">
                      Li e aceito os termos de segurança, privacidade e uso da plataforma Nôa
                      Esperanza. Compreendo que os NFTs são simbólicos e sem valor monetário.
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setCurrentStep('welcome')}
                  className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Voltar
                </button>
                <button
                  onClick={() => setCurrentStep('userType')}
                  disabled={!acceptedTerms}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    acceptedTerms
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Aceitar e Continuar
                </button>
              </div>
            </motion.div>
          )}

          {/* Etapa 3: Seleção de Tipo de Usuário */}
          {currentStep === 'userType' && (
            <motion.div
              key="userType"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto space-y-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-emerald-400 mb-4">Selecione seu Perfil</h2>
                <p className="text-gray-400">
                  Você pode escolher mais de uma opção para ter acesso a dashboards híbridos
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8 max-w-7xl mx-auto">
                {userTypes.map(type => (
                  <motion.div
                    key={type.type}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleUserTypeToggle(type.type as keyof UserTypeSelection)}
                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all duration-300 min-h-[280px] flex flex-col justify-between ${
                      userSelection[type.type as keyof UserTypeSelection]
                        ? `bg-gradient-to-br ${type.color} border-white shadow-2xl`
                        : 'bg-slate-800 border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-center space-y-2 flex-1">
                      <div className="text-4xl mb-2">{type.icon}</div>
                      <h3 className="text-lg font-bold text-white">{type.title}</h3>
                      <p
                        className={`text-xs leading-tight ${
                          userSelection[type.type as keyof UserTypeSelection]
                            ? 'text-white/90'
                            : 'text-gray-400'
                        }`}
                      >
                        {type.description}
                      </p>

                      <div className="space-y-0.5 mt-2">
                        {type.features.map((feature, index) => (
                          <div
                            key={index}
                            className={`text-xs flex items-center justify-center gap-1 ${
                              userSelection[type.type as keyof UserTypeSelection]
                                ? 'text-white/80'
                                : 'text-gray-500'
                            }`}
                          >
                            <span>•</span>
                            <span className="truncate">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {userSelection[type.type as keyof UserTypeSelection] && (
                        <div className="mt-2 flex items-center justify-center gap-1 text-white">
                          <span className="text-lg">✓</span>
                          <span className="font-medium text-xs">Selecionado</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-4 justify-center pt-6">
                <button
                  onClick={() => setCurrentStep('terms')}
                  className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Voltar
                </button>
                <button
                  onClick={handleContinue}
                  disabled={Object.values(userSelection).every(selected => !selected)}
                  className={`px-8 py-2 rounded-lg font-medium transition-colors ${
                    Object.values(userSelection).some(selected => selected)
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Continuar e Gerar NFT
                </button>
              </div>
            </motion.div>
          )}

          {/* Etapa 4: Dashboard Híbrido */}
          {currentStep === 'hybrid' && (
            <motion.div
              key="hybrid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-emerald-400 mb-4">
                  Perfil Híbrido Detectado
                </h2>
                <p className="text-gray-400">
                  Você selecionou múltiplos perfis. Qual dashboard gostaria de acessar primeiro?
                </p>
              </div>

              {/* NFT Gerado */}
              {generatedNFT && (
                <div className="bg-slate-800 rounded-xl p-6 border border-emerald-400/30 mb-8">
                  <div className="text-center">
                    <div className="text-4xl mb-4">🪙</div>
                    <h3 className="text-xl font-bold text-emerald-400 mb-2">
                      NFT Simbólica Gerada!
                    </h3>
                    <p className="text-gray-300 mb-4">
                      Sua certificação de escuta clínica foi criada com sucesso
                    </p>
                    <div className="bg-slate-700 rounded-lg p-4">
                      <code className="text-emerald-400 text-sm font-mono">{generatedNFT}</code>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(userSelection)
                  .filter(([_, selected]) => selected)
                  .map(([type]) => {
                    const typeData = userTypes.find(t => t.type === type)
                    if (!typeData) return null

                    return (
                      <motion.div
                        key={type}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleHybridChoice(type)}
                        className={`cursor-pointer p-6 rounded-xl bg-gradient-to-br ${typeData.color} border-2 border-white/20 shadow-lg hover:shadow-xl transition-all duration-300`}
                      >
                        <div className="text-center text-white">
                          <div className="text-4xl mb-4">{typeData.icon}</div>
                          <h3 className="text-xl font-bold mb-2">{typeData.title}</h3>
                          <p className="text-sm opacity-90 mb-4">{typeData.description}</p>
                          <div className="bg-white/20 rounded-lg p-2">
                            <span className="font-medium">Acessar Dashboard</span>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
              </div>

              <div className="text-center">
                <p className="text-gray-400 text-sm">
                  Você pode alternar entre os dashboards a qualquer momento através do menu da
                  plataforma
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default HomePage
