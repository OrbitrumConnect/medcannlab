import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Specialty } from '../App'

interface DashboardAlunoProps {
  currentSpecialty: Specialty
  addNotification: (message: string, type?: 'info' | 'success' | 'warning' | 'error') => void
}

const DashboardAluno = ({ currentSpecialty, addNotification }: DashboardAlunoProps) => {
  const [activeModule, setActiveModule] = useState(1)
  const [showModuleDetails, setShowModuleDetails] = useState(false)
  const [selectedModule, setSelectedModule] = useState<any>(null)
  const [showNotesModal, setShowNotesModal] = useState(false)
  const [showQuizModal, setShowQuizModal] = useState(false)
  const [showCaseModal, setShowCaseModal] = useState(false)
  const [selectedCase, setSelectedCase] = useState<any>(null)
  const [currentView, setCurrentView] = useState('overview')

  // Dados do curso Arte da Entrevista Clínica (REAL - Dr. Ricardo Valença)
  const courseData = {
    name: 'Arte da Entrevista Clínica',
    subtitle: 'Metodologia IMRE - 28 Blocos Estruturados',
    progress: 75,
    totalModules: 8,
    completedModules: 6,
    nextClass: 'Fechamento Consensual e NFT',
    instructor: 'Dr. Ricardo Valença',
    certification: 'Certificado Nôa Esperanza em Arte da Entrevista Clínica',
    studyHours: 24,
    totalHours: 32,
    students: 1247,
    rating: 4.9,
    startDate: '15/09/2025',
    expectedCompletion: '20/11/2025',
    practicalCases: 28, // 28 blocos IMRE
    completedCases: 21, // 6 módulos x 3.5 blocos
    methodology: 'Sistema IMRE (Abertura Exponencial → Desenvolvimento Indiciário → Fechamento Consensual)',
    concept: 'Transformar entrevista clínica em arte através de escuta ativa exponencial'
  }

  const courseModules = [
    {
      id: 1,
      title: 'Módulo 1: Apresentação Exponencial',
      blocks: ['Apresentação', 'Investigação Inicial', 'Contexto de Vida', 'Abertura do Espaço'],
      completed: true,
      current: false,
      duration: '4h',
      practicalCases: 3,
      description: 'Fundamentos da abertura exponencial na entrevista clínica aplicada à cannabis medicinal'
    },
    {
      id: 2,
      title: 'Módulo 2: História da Queixa Principal',
      blocks: ['Identificação da Queixa', 'Desenvolvimento Temporal', 'Fatores Desencadeantes', 'Impacto Funcional'],
      completed: true,
      current: false,
      duration: '4h',
      practicalCases: 4,
      description: 'Técnicas para extrair queixas relacionadas ao uso medicinal de cannabis'
    },
    {
      id: 3,
      title: 'Módulo 3: Exploração dos 7 Aspectos Fundamentais',
      blocks: ['ONDE', 'QUANDO', 'COMO', 'O QUE MAIS', 'MELHORA', 'PIORA', 'IMPACTO'],
      completed: true,
      current: false,
      duration: '5h',
      practicalCases: 7,
      description: 'Os 7 aspectos fundamentais aplicados ao contexto da cannabis medicinal'
    },
    {
      id: 4,
      title: 'Módulo 4: História Médica Pregressa',
      blocks: ['Doenças Anteriores', 'Medicações Atuais', 'Alergias', 'Cirurgias'],
      completed: true,
      current: false,
      duration: '3h',
      practicalCases: 4,
      description: 'Investigação completa do histórico médico relevante para prescrição de cannabis'
    },
    {
      id: 5,
      title: 'Módulo 5: História Familiar e Social',
      blocks: ['Antecedentes Familiares', 'Contexto Social', 'Apoio Familiar', 'Estigma e Aceitação'],
      completed: true,
      current: false,
      duration: '3h',
      practicalCases: 4,
      description: 'Aspectos familiares e sociais no uso de cannabis medicinal'
    },
    {
      id: 6,
      title: 'Módulo 6: Hábitos de Vida e Cannabis',
      blocks: ['Uso Recreativo Anterior', 'Experiências Prévias', 'Expectativas', 'Medos e Receios'],
      completed: true,
      current: false,
      duration: '4h',
      practicalCases: 4,
      description: 'Investigação específica sobre experiências com cannabis'
    },
    {
      id: 7,
      title: 'Módulo 7: Revisão de Sistemas Aplicada',
      blocks: ['Sistemas Neurológico', 'Gastroenterológico', 'Psiquiátrico', 'Outros'],
      completed: false,
      current: true,
      duration: '4h',
      practicalCases: 4,
      description: 'Revisão de sistemas focada nas indicações da cannabis medicinal'
    },
    {
      id: 8,
      title: 'Módulo 8: Fechamento Consensual e NFT',
      blocks: ['Síntese da Consulta', 'Plano Terapêutico', 'Consentimento Informado', 'Geração de NFT'],
      completed: false,
      current: false,
      duration: '5h',
      practicalCases: 4,
      description: 'Fechamento da consulta com geração automática de NFT certificando a escuta'
    }
  ]

  const practicalCases = [
    {
      id: 1,
      title: 'Caso Clínico: Epilepsia Refratária',
      description: 'Paciente de 34 anos com epilepsia refratária buscando cannabis medicinal',
      difficulty: 'Avançado',
      duration: '45 min',
      completed: true,
      nftGenerated: true,
      scenario: 'Consultório Dr. Ricardo Valença'
    },
    {
      id: 2,
      title: 'Caso Clínico: Dor Crônica Oncológica',
      description: 'Paciente oncológica com dor crônica severa',
      difficulty: 'Intermediário',
      duration: '30 min',
      completed: true,
      nftGenerated: true,
      scenario: 'Telemedicina'
    },
    {
      id: 3,
      title: 'Caso Clínico: Transtorno do Espectro Autista',
      description: 'Criança de 8 anos com TEA e crises comportamentais',
      difficulty: 'Avançado',
      duration: '60 min',
      completed: false,
      nftGenerated: false,
      scenario: 'Consultório com família'
    }
  ]

  const handleActionClick = (action: string) => {
    switch(action) {
      case 'Módulos do Curso':
        setCurrentView('modules')
        addNotification('Visualizando todos os módulos do curso', 'info')
        break
      case 'Simulações Práticas':
        setCurrentView('simulations')
        addNotification('Acessando simulações práticas', 'info')
        break
      case 'Anotações':
        setShowNotesModal(true)
        addNotification('Abrindo bloco de anotações', 'info')
        break
      case 'Avaliações':
        setCurrentView('assessments')
        addNotification('Visualizando avaliações disponíveis', 'info')
        break
      case 'Certificado':
        handleDownloadCertificate()
        break
      case 'Suporte':
        addNotification('Conectando com suporte ao aluno...', 'info')
        break
      default:
        addNotification(`Ação "${action}" executada`, 'success')
    }
  }

  const handleDownloadCertificate = () => {
    const certificateData = {
      studentName: 'Aluno Nôa Esperanza',
      courseName: courseData.name,
      completionDate: new Date().toLocaleDateString('pt-BR'),
      instructor: courseData.instructor,
      methodology: courseData.methodology,
      nftHash: `nft_cert_${Date.now()}`,
      blockchainValidation: true
    }
    
    const blob = new Blob([JSON.stringify(certificateData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'certificado_arte_entrevista_clinica.json'
    a.click()
    URL.revokeObjectURL(url)
    
    addNotification('Certificado com NFT baixado com sucesso!', 'success')
  }

  const handleStartStudy = () => {
    const currentModule = courseModules.find(m => m.current || !m.completed)
    if (currentModule) {
      setSelectedModule(currentModule)
      setShowModuleDetails(true)
      addNotification(`Iniciando estudo: ${currentModule.title}`, 'success')
    } else {
      addNotification('Todos os módulos foram concluídos!', 'success')
    }
  }

  const handleModuleClick = (module: any) => {
    if (module.completed || module.current) {
      setSelectedModule(module)
      setShowModuleDetails(true)
      addNotification(`Acessando: ${module.title}`, 'info')
    } else {
      addNotification('Este módulo ainda não está disponível', 'warning')
    }
  }

  const handleCaseClick = (practicalCase: any) => {
    setSelectedCase(practicalCase)
    setShowCaseModal(true)
    addNotification(`Iniciando caso prático: ${practicalCase.title}`, 'success')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 p-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-block text-blue-400 hover:text-blue-300">
            <i className="fas fa-arrow-left text-sm"></i> Voltar
          </Link>
          <div className="text-center">
            <h1 className="text-xl font-bold text-white">🎓 Dashboard do Aluno</h1>
            <p className="text-sm text-gray-400">Arte da Entrevista Clínica • Cannabis Medicinal</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 text-sm">🪙 NFT Habilitado</span>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar com Ações Rápidas */}
        <div className="w-80 bg-slate-800 border-r border-slate-700 p-6 min-h-screen">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <i className="fas fa-bolt text-yellow-400"></i>
            Ações Rápidas
          </h3>
          
          <div className="space-y-3 mb-8">
            <button
              onClick={() => handleActionClick('Módulos do Curso')}
              className="w-full text-left bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center gap-3"
            >
              <i className="fas fa-book text-blue-400"></i>
              <span>Módulos do Curso</span>
            </button>
            <button
              onClick={() => handleActionClick('Simulações Práticas')}
              className="w-full text-left bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center gap-3"
            >
              <i className="fas fa-flask text-green-400"></i>
              <span>Simulações Práticas</span>
            </button>
            <button
              onClick={() => handleActionClick('Anotações')}
              className="w-full text-left bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center gap-3"
            >
              <i className="fas fa-sticky-note text-yellow-400"></i>
              <span>Anotações</span>
            </button>
          </div>

          {/* Progresso do Curso */}
          <div className="bg-slate-700 rounded-lg p-4 mb-6">
            <h4 className="text-sm font-semibold text-white mb-3">📊 Progresso do Curso</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Módulos</span>
                <span className="text-white">{courseData.completedModules}/{courseData.totalModules}</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-2">
                <div 
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(courseData.completedModules / courseData.totalModules) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Blocos IMRE</span>
                <span className="text-white">{courseData.completedCases}/{courseData.practicalCases}</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(courseData.completedCases / courseData.practicalCases) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Próxima Aula */}
          <div className="bg-slate-700 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-white mb-3">⏭️ Próxima Aula</h4>
            <p className="text-xs text-gray-300 mb-2">{courseData.nextClass}</p>
            <div className="text-xs text-emerald-400">
              <i className="fas fa-clock mr-1"></i>
              {courseData.studyHours}h de {courseData.totalHours}h
            </div>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="flex-1 p-6">
        {/* Course Overview */}
        <div className="bg-slate-800 rounded-xl p-6 border border-emerald-400/20 mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-emerald-400">{courseData.name}</h2>
              <p className="text-gray-400">{courseData.subtitle}</p>
              <p className="text-sm text-gray-500 mt-1">Instrutor: {courseData.instructor}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-emerald-400">{courseData.progress}%</div>
              <div className="text-sm text-gray-400">Concluído</div>
            </div>
          </div>

          <div className="bg-slate-700 rounded-lg p-4 mb-4">
            <h3 className="text-lg font-semibold text-white mb-2">🔬 Metodologia IMRE</h3>
            <p className="text-gray-300 text-sm">{courseData.methodology}</p>
            <p className="text-emerald-400 text-sm mt-2 italic">"{courseData.concept}"</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center">
              <div className="text-xl font-bold text-white">{courseData.completedModules}/{courseData.totalModules}</div>
              <div className="text-xs text-gray-400">Módulos</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-white">{courseData.completedCases}/{courseData.practicalCases}</div>
              <div className="text-xs text-gray-400">Blocos IMRE</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-white">{courseData.studyHours}h</div>
              <div className="text-xs text-gray-400">Estudadas</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-emerald-400">{courseData.rating}⭐</div>
              <div className="text-xs text-gray-400">Avaliação</div>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={handleStartStudy}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              📚 Continuar Estudos
            </button>
            <button 
              onClick={() => setCurrentView('simulations')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              🧪 Simulações
            </button>
            <button 
              onClick={handleDownloadCertificate}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              🪙 Certificado NFT
            </button>
          </div>
        </div>

        {/* Content Views */}
        {currentView === 'modules' && (
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-xl font-semibold text-white mb-6">📚 Módulos do Curso</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {courseModules.map((module) => (
                <div
                  key={module.id}
                  onClick={() => handleModuleClick(module)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    module.completed 
                      ? 'bg-emerald-900/30 border-emerald-400/50 hover:bg-emerald-900/50' 
                      : module.current 
                        ? 'bg-blue-900/30 border-blue-400/50 hover:bg-blue-900/50'
                        : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white">Módulo {module.id}</span>
                    {module.completed && <span className="text-emerald-400">✅</span>}
                    {module.current && <span className="text-blue-400">🔄</span>}
                  </div>
                  <h4 className="font-medium text-white text-sm mb-2">{module.title}</h4>
                  <p className="text-gray-400 text-xs mb-3">{module.description}</p>
                  <div className="text-xs text-gray-500">
                    <div>⏱️ {module.duration}</div>
                    <div>🧪 {module.practicalCases} casos práticos</div>
                    <div>📋 {module.blocks.length} blocos IMRE</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentView === 'simulations' && (
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-xl font-semibold text-white mb-6">🧪 Simulações Práticas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {practicalCases.map((case_) => (
                <div
                  key={case_.id}
                  onClick={() => handleCaseClick(case_)}
                  className="p-4 bg-slate-700 hover:bg-slate-600 rounded-lg border border-slate-600 cursor-pointer transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      case_.difficulty === 'Avançado' ? 'bg-red-600 text-white' :
                      case_.difficulty === 'Intermediário' ? 'bg-yellow-600 text-white' :
                      'bg-green-600 text-white'
                    }`}>
                      {case_.difficulty}
                    </span>
                    {case_.nftGenerated && <span className="text-emerald-400">🪙</span>}
                  </div>
                  <h4 className="font-medium text-white mb-2">{case_.title}</h4>
                  <p className="text-gray-400 text-sm mb-3">{case_.description}</p>
                  <div className="text-xs text-gray-500">
                    <div>⏱️ {case_.duration}</div>
                    <div>📍 {case_.scenario}</div>
                    <div className={case_.completed ? 'text-emerald-400' : 'text-gray-500'}>
                      {case_.completed ? '✅ Concluído' : '⏳ Pendente'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Module Details Modal */}
        {showModuleDetails && selectedModule && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-xl p-6 max-w-2xl w-full border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">{selectedModule.title}</h3>
                <button 
                  onClick={() => setShowModuleDetails(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <p className="text-gray-400 mb-4">{selectedModule.description}</p>
              <div className="mb-4">
                <h4 className="text-lg font-medium text-white mb-2">📋 Blocos IMRE:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedModule.blocks.map((block: string, index: number) => (
                    <div key={index} className="bg-slate-700 p-3 rounded">
                      <span className="text-emerald-400 font-medium">{index + 1}.</span>
                      <span className="text-white ml-2">{block}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded transition-colors">
                  📚 Estudar Módulo
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors">
                  🧪 Simulação Prática
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Case Details Modal */}
        {showCaseModal && selectedCase && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-xl p-6 max-w-2xl w-full border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">{selectedCase.title}</h3>
                <button 
                  onClick={() => setShowCaseModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <p className="text-gray-400 mb-4">{selectedCase.description}</p>
              <div className="bg-slate-700 rounded-lg p-4 mb-4">
                <h4 className="text-lg font-medium text-white mb-2">🎯 Cenário:</h4>
                <p className="text-gray-300">{selectedCase.scenario}</p>
              </div>
              <div className="flex gap-3">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded transition-colors">
                  🚀 Iniciar Simulação
                </button>
                {selectedCase.nftGenerated && (
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded transition-colors">
                    🪙 Ver NFT Gerado
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}

export default DashboardAluno
