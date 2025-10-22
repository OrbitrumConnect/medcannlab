import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Specialty } from '../App'
import Sidebar from '../components/Sidebar'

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

  const handleTakeNotes = () => {
    setShowNotesModal(true)
    addNotification('Bloco de anotações aberto', 'info')
  }

  const handlePracticeQuiz = () => {
    setShowQuizModal(true)
    addNotification('Quiz prático iniciado!', 'success')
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

  const handleCaseClick = (caseItem: any) => {
    if (caseItem.completed || caseItem.current) {
      setSelectedCase(caseItem)
      setShowCaseModal(true)
      addNotification(`Abrindo caso prático: ${caseItem.title}`, 'info')
    } else {
      addNotification('Este caso prático ainda não está disponível', 'warning')
    }
  }

  const handleDownloadCertificate = () => {
    if (courseData.progress >= 80) {
      // Simular download
      const link = document.createElement('a')
      link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Certificado Nôa Esperanza - Arte da Entrevista Clínica')
      link.download = 'certificado-noa-esperanza.txt'
      link.click()
      addNotification('Certificado baixado com sucesso!', 'success')
    } else {
      addNotification('Complete pelo menos 80% do curso para obter o certificado', 'warning')
    }
  }

  const handleExportProgress = () => {
    const progressData = {
      course: courseData.name,
      progress: courseData.progress,
      completedModules: courseData.completedModules,
      totalModules: courseData.totalModules,
      studyHours: courseData.studyHours,
      exportDate: new Date().toISOString()
    }
    
    const dataStr = JSON.stringify(progressData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'progresso-curso-noa.json'
    link.click()
    URL.revokeObjectURL(url)
    addNotification('Progresso exportado com sucesso!', 'success')
  }

  const handleStartAssessment = (assessment: any) => {
    addNotification(`Iniciando: ${assessment.title}`, 'info')
    // Simular início de avaliação
    setTimeout(() => {
      addNotification('Avaliação carregada! Boa sorte!', 'success')
    }, 1500)
  }

  // Itens da sidebar para alunos
  const sidebarItems = [
    {
      id: 'modulos',
      label: 'Módulos do Curso',
      icon: 'fa-play-circle',
      color: 'blue',
      action: () => handleActionClick('Módulos do Curso')
    },
    {
      id: 'simulacoes',
      label: 'Simulações',
      icon: 'fa-user-md',
      color: 'green',
      action: () => handleActionClick('Simulações Práticas')
    },
    {
      id: 'anotacoes',
      label: 'Minhas Anotações',
      icon: 'fa-sticky-note',
      color: 'yellow',
      action: () => handleActionClick('Anotações')
    },
    {
      id: 'avaliacoes',
      label: 'Avaliações',
      icon: 'fa-clipboard-check',
      color: 'purple',
      action: () => handleActionClick('Avaliações')
    },
    {
      id: 'certificado',
      label: 'Certificado',
      icon: 'fa-certificate',
      color: 'orange',
      action: () => handleActionClick('Certificado')
    },
    {
      id: 'suporte',
      label: 'Suporte ao Aluno',
      icon: 'fa-headset',
      color: 'blue',
      action: () => handleActionClick('Suporte')
    }
  ]

  // Módulos do curso baseados na metodologia real IMRE - 28 Blocos
  const courseModules = [
    { 
      id: 1, 
      title: 'Abertura Exponencial', 
      duration: '4h', 
      completed: true,
      objectives: ['Apresentação mútua empática', 'Estabelecimento de rapport', 'Criação de ambiente seguro'],
      practicalCases: 4, // Blocos 1-4
      competencies: ['Acolhimento humanizado', 'Escuta ativa inicial'],
      blocks: ['1. Abertura Exponencial', '2. Cannabis Medicinal', '3. Lista Indiciária', '4. Queixa Principal']
    },
    { 
      id: 2, 
      title: 'Características da Queixa', 
      duration: '4h', 
      completed: true,
      objectives: ['Localização precisa', 'Caracterização detalhada', 'Evolução temporal'],
      practicalCases: 6, // Blocos 5-10
      competencies: ['Investigação sistemática', 'Técnica "O que mais?"'],
      blocks: ['5. Localização', '6. Tempo Evolução', '7. Características', '8. Sintomas Associados', '9. Fatores Melhora', '10. Fatores Piora']
    },
    { 
      id: 3, 
      title: 'História Médica e Familiar', 
      duration: '4h', 
      completed: true,
      objectives: ['Antecedentes pessoais', 'Hereditariedade familiar', 'Contexto de saúde'],
      practicalCases: 8, // Blocos 11-18
      competencies: ['Anamnese completa', 'Investigação hereditária'],
      blocks: ['11-12. História Médica', '13-14. Família Materna', '15-16. Família Paterna', '17-18. Hábitos de Vida']
    },
    { 
      id: 4, 
      title: 'Medicações e Alergias', 
      duration: '3h', 
      completed: true,
      objectives: ['Medicação regular', 'Uso esporádico', 'Reações alérgicas'],
      practicalCases: 3, // Blocos 19-21
      competencies: ['Farmacologia clínica', 'Segurança medicamentosa'],
      blocks: ['19. Alergias', '20. Medicação Regular', '21. Medicação Esporádica']
    },
    { 
      id: 5, 
      title: 'Fechamento Consensual', 
      duration: '4h', 
      completed: true,
      objectives: ['Revisão da história', 'Validação com paciente', 'Consenso diagnóstico'],
      practicalCases: 7, // Blocos 22-28
      competencies: ['Síntese clínica', 'Comunicação de conclusões'],
      blocks: ['22. Revisão História', '23. Feedback Usuário', '24. Validação Final', '25. Informações Adicionais', '26. Hipóteses Sindrômicas', '27. Recomendação', '28. Encerramento + NFT']
    },
    { 
      id: 6, 
      title: 'Narrativa Clínica e NFT', 
      duration: '4h', 
      completed: true,
      objectives: ['Relatório narrativo', 'NFT "Escute-se"', 'Blockchain seguro'],
      practicalCases: 1,
      competencies: ['Documentação clínica', 'Incentivo mínimo do relato'],
      blocks: ['Geração automática de relatório', 'Criação de NFT', 'Armazenamento blockchain']
    },
    { 
      id: 7, 
      title: 'Casos Clínicos Avançados', 
      duration: '5h', 
      completed: false, 
      current: true,
      objectives: ['Aplicação prática', 'Situações complexas', 'Integração de conhecimentos'],
      practicalCases: 4,
      competencies: ['Raciocínio clínico', 'Tomada de decisão', 'Manejo de casos difíceis'],
      blocks: ['Casos Neurológicos', 'Casos Nefrológicos', 'Cannabis Medicinal', 'Emergências']
    },
    { 
      id: 8, 
      title: 'Triaxialidade: Ensino, Pesquisa, Clínica', 
      duration: '5h', 
      completed: false,
      objectives: ['Três eixos da metodologia', 'Integração sistêmica', 'Aplicação profissional'],
      practicalCases: 3,
      competencies: ['Visão sistêmica', 'Metodologia triaxial', 'Prática integrada'],
      blocks: ['Eixo Ensino', 'Eixo Pesquisa', 'Eixo Clínica']
    }
  ]

  // Casos práticos baseados nos 28 blocos IMRE
  const practicalCases = [
    {
      id: 1,
      title: 'Abertura Exponencial - Paciente Ansioso',
      module: 'Blocos 1-4: Abertura',
      difficulty: 'Básico',
      duration: '15 min',
      completed: true,
      score: 92,
      scenario: 'Aplicar técnica de abertura exponencial com paciente que apresenta ansiedade inicial',
      imreBlock: 'Bloco 1: Abertura Exponencial'
    },
    {
      id: 2,
      title: 'Lista Indiciária - "O que trouxe você aqui?"',
      module: 'Blocos 1-4: Abertura',
      difficulty: 'Básico',
      duration: '20 min',
      completed: true,
      score: 95,
      scenario: 'Aplicar técnica "O que mais?" até detectar frases de parada natural',
      imreBlock: 'Bloco 3: Lista Indiciária'
    },
    {
      id: 3,
      title: 'Caracterização de Dor Crônica',
      module: 'Blocos 5-10: Características',
      difficulty: 'Intermediário',
      duration: '25 min',
      completed: true,
      score: 88,
      scenario: 'Investigar localização, tempo, características e fatores da dor',
      imreBlock: 'Blocos 5-10: Desenvolvimento Indiciário'
    },
    {
      id: 4,
      title: 'História Familiar Complexa',
      module: 'Blocos 11-18: História',
      difficulty: 'Avançado',
      duration: '30 min',
      completed: true,
      score: 89,
      scenario: 'Investigar hereditariedade materna e paterna em família com múltiplas patologias',
      imreBlock: 'Blocos 13-16: Família Materna/Paterna'
    },
    {
      id: 5,
      title: 'Cannabis Medicinal - Investigação Prévia',
      module: 'Blocos 1-4: Abertura',
      difficulty: 'Intermediário',
      duration: '20 min',
      completed: false,
      current: true,
      scenario: 'Investigar uso prévio de cannabis medicinal seguindo protocolo do Dr. Ricardo',
      imreBlock: 'Bloco 2: Cannabis Medicinal'
    },
    {
      id: 6,
      title: 'Fechamento Consensual com NFT',
      module: 'Blocos 22-28: Fechamento',
      difficulty: 'Avançado',
      duration: '35 min',
      completed: false,
      scenario: 'Realizar fechamento consensual completo e gerar NFT "Escute-se"',
      imreBlock: 'Blocos 22-28: Consensual + NFT'
    }
  ]

  // Avaliações e quizzes
  const assessments = [
    {
      id: 1,
      title: 'Quiz: Fundamentos da Comunicação',
      type: 'Quiz Teórico',
      questions: 20,
      timeLimit: '30 min',
      completed: true,
      score: 88,
      attempts: 1,
      maxAttempts: 3
    },
    {
      id: 2,
      title: 'Avaliação Prática: Anamnese',
      type: 'Simulação',
      questions: 1,
      timeLimit: '45 min',
      completed: true,
      score: 91,
      attempts: 1,
      maxAttempts: 2
    },
    {
      id: 3,
      title: 'Exame Final: Módulos 1-6',
      type: 'Avaliação Formal',
      questions: 50,
      timeLimit: '90 min',
      completed: true,
      score: 89,
      attempts: 1,
      maxAttempts: 2
    },
    {
      id: 4,
      title: 'Quiz: Situações Difíceis',
      type: 'Quiz Teórico',
      questions: 15,
      timeLimit: '25 min',
      completed: false,
      available: true
    }
  ]

  // Competências desenvolvidas na metodologia IMRE
  const competencies = [
    { name: 'Abertura Exponencial', level: 94, category: 'Técnica IMRE' },
    { name: 'Lista Indiciária ("O que mais?")', level: 91, category: 'Técnica IMRE' },
    { name: 'Desenvolvimento Indiciário', level: 87, category: 'Técnica IMRE' },
    { name: 'Fechamento Consensual', level: 85, category: 'Técnica IMRE' },
    { name: 'Escuta Ativa Exponencial', level: 92, category: 'Fundamento' },
    { name: 'NFT "Escute-se"', level: 88, category: 'Inovação' }
  ]

  return (
    <div className="h-full overflow-hidden">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-3 mb-1">
        <div className="premium-card p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Link to="/" className="text-yellow-400 hover:text-yellow-300">
                <i className="fas fa-arrow-left text-sm"></i>
              </Link>
              <div className="flex items-center gap-1">
                <div className="w-6 h-6 rounded-lg bg-blue-500 bg-opacity-20 flex items-center justify-center glow-blue">
                  <i className="fas fa-graduation-cap text-xs text-blue-400"></i>
                </div>
                <div>
                  <h1 className="text-sm font-bold text-premium">Dashboard Aluno</h1>
                  <p className="text-blue-400 text-xs">{courseData.name}</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-1">
              <button
                onClick={handleStartStudy}
                className="premium-button flex items-center gap-1 text-xs px-2 py-1 hover:scale-105 transition-transform"
              >
                <i className="fas fa-play text-xs"></i>
                <span className="text-xs">Continuar Estudo</span>
              </button>
              <button
                onClick={handleTakeNotes}
                className="premium-button flex items-center gap-1 text-xs px-2 py-1 hover:scale-105 transition-transform"
              >
                <i className="fas fa-edit text-xs"></i>
                <span className="text-xs">Fazer Anotações</span>
              </button>
              <button
                onClick={handlePracticeQuiz}
                className="premium-button flex items-center gap-1 text-xs px-2 py-1 hover:scale-105 transition-transform"
              >
                <i className="fas fa-question-circle text-xs"></i>
                <span className="text-xs">Quiz Prático</span>
              </button>
              <button
                onClick={handleExportProgress}
                className="premium-button flex items-center gap-1 text-xs px-2 py-1 hover:scale-105 transition-transform"
              >
                <i className="fas fa-download text-xs"></i>
                <span className="text-xs">Exportar</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="h-full flex">
        {/* Sidebar Fixa - Lateral Esquerda */}
        <div className="w-80 flex-shrink-0 bg-white/10 backdrop-blur-sm border-r border-white/20 p-4 fixed left-0 top-[7vh] h-[79.5vh] overflow-y-auto z-20">
          <Sidebar 
            title="Acesso Rápido" 
            items={sidebarItems}
            className="h-full"
          />
        </div>

        {/* Conteúdo Principal */}
        <div className="flex-1 ml-80 p-4 h-full overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 h-full items-start">
              {/* Progresso e Métricas */}
              <div className="lg:col-span-2 space-y-3">
                {/* Card de Progresso Principal */}
                <div className="premium-card p-3">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-blue-500 bg-opacity-20 flex items-center justify-center">
                        <i className="fas fa-chart-line text-sm text-blue-400"></i>
                      </div>
                      <div className="text-xl font-bold text-blue-400 mb-1">
                        {courseData.progress}%
                      </div>
                      <div className="text-gray-400 text-sm">Progresso</div>
                      <div className="text-sm text-green-400">+15% esta semana</div>
                    </div>

                    <div className="text-center">
                      <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
                        <i className="fas fa-check-circle text-sm text-green-400"></i>
                      </div>
                      <div className="text-xl font-bold text-green-400 mb-1">
                        {courseData.completedModules}/{courseData.totalModules}
                      </div>
                      <div className="text-gray-400 text-sm">Módulos</div>
                      <div className="text-sm text-yellow-400">2 restantes</div>
                    </div>

                    <div className="text-center">
                      <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-purple-500 bg-opacity-20 flex items-center justify-center">
                        <i className="fas fa-clock text-sm text-purple-400"></i>
                      </div>
                      <div className="text-xl font-bold text-purple-400 mb-1">
                        {courseData.studyHours}h
                      </div>
                      <div className="text-gray-400 text-sm">Estudadas</div>
                      <div className="text-sm text-blue-400">{courseData.totalHours - courseData.studyHours}h restantes</div>
                    </div>
                  </div>
                </div>

                {/* Metodologia IMRE - 28 Blocos */}
                <div className="premium-card p-3">
                  <h3 className="text-premium text-sm font-semibold mb-3">Metodologia IMRE - 28 Blocos</h3>
                  <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-3 border border-blue-500/20 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <i className="fas fa-lightbulb text-white text-xs"></i>
                      </div>
                      <h4 className="text-blue-400 font-medium text-sm">Conceito Central</h4>
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      {courseData.concept}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                    <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-2">
                      <div className="flex items-center gap-1 mb-1">
                        <i className="fas fa-door-open text-green-400"></i>
                        <span className="text-green-400 font-medium">Abertura</span>
                      </div>
                      <div className="text-gray-400">Blocos 1-4</div>
                      <div className="text-gray-300 text-xs">Exponencial</div>
                    </div>
                    
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-2">
                      <div className="flex items-center gap-1 mb-1">
                        <i className="fas fa-search text-blue-400"></i>
                        <span className="text-blue-400 font-medium">Desenvolvimento</span>
                      </div>
                      <div className="text-gray-400">Blocos 5-21</div>
                      <div className="text-gray-300 text-xs">Indiciário</div>
                    </div>
                    
                    <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2">
                      <div className="flex items-center gap-1 mb-1">
                        <i className="fas fa-handshake text-purple-400"></i>
                        <span className="text-purple-400 font-medium">Fechamento</span>
                      </div>
                      <div className="text-gray-400">Blocos 22-28</div>
                      <div className="text-gray-300 text-xs">Consensual</div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-xs text-gray-400">
                      <i className="fas fa-cube mr-1"></i>
                      Blocos Concluídos: {courseData.completedCases}/28
                    </div>
                    <div className="w-24 bg-gray-700 rounded-full h-1">
                      <div 
                        className="h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-full"
                        style={{ width: `${(courseData.completedCases / 28) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Estatísticas Detalhadas */}
                <div className="premium-card p-3">
                  <h3 className="text-premium text-sm font-semibold mb-3">Estatísticas do Curso</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="text-center">
                      <div className="w-6 h-6 mx-auto mb-1 rounded-full bg-orange-500 bg-opacity-20 flex items-center justify-center">
                        <i className="fas fa-star text-xs text-orange-400"></i>
                      </div>
                      <div className="text-lg font-bold text-orange-400">{courseData.rating}</div>
                      <div className="text-gray-400 text-xs">Avaliação</div>
                    </div>
                    <div className="text-center">
                      <div className="w-6 h-6 mx-auto mb-1 rounded-full bg-cyan-500 bg-opacity-20 flex items-center justify-center">
                        <i className="fas fa-users text-xs text-cyan-400"></i>
                      </div>
                      <div className="text-lg font-bold text-cyan-400">{courseData.students}</div>
                      <div className="text-gray-400 text-xs">Alunos</div>
                    </div>
                    <div className="text-center">
                      <div className="w-6 h-6 mx-auto mb-1 rounded-full bg-pink-500 bg-opacity-20 flex items-center justify-center">
                        <i className="fas fa-clipboard-list text-xs text-pink-400"></i>
                      </div>
                      <div className="text-lg font-bold text-pink-400">{courseData.completedCases}/{courseData.practicalCases}</div>
                      <div className="text-gray-400 text-xs">Casos</div>
                    </div>
                    <div className="text-center">
                      <div className="w-6 h-6 mx-auto mb-1 rounded-full bg-emerald-500 bg-opacity-20 flex items-center justify-center">
                        <i className="fas fa-calendar text-xs text-emerald-400"></i>
                      </div>
                      <div className="text-lg font-bold text-emerald-400">20/11</div>
                      <div className="text-gray-400 text-xs">Conclusão</div>
                    </div>
                  </div>
                </div>

                {/* Próximas Atividades */}
                <div className="premium-card p-3">
                  <h3 className="text-premium text-sm font-semibold mb-3">Próximas Atividades - Metodologia IMRE</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-blue-500 bg-opacity-10 rounded-lg border border-blue-500/20">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                          <i className="fas fa-play text-white text-xs"></i>
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">Módulo 7: Casos Clínicos Avançados</div>
                          <div className="text-gray-400 text-xs">Aplicação prática dos 28 blocos IMRE</div>
                        </div>
                      </div>
                      <div className="text-blue-400 text-xs">Hoje 15:00</div>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-purple-500 bg-opacity-10 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                          <i className="fas fa-cannabis text-white text-xs"></i>
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">Caso Prático: Cannabis Medicinal</div>
                          <div className="text-gray-400 text-xs">Bloco 2 - Investigação de uso prévio</div>
                        </div>
                      </div>
                      <div className="text-purple-400 text-xs">Disponível</div>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-green-500 bg-opacity-10 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <i className="fas fa-certificate text-white text-xs"></i>
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">NFT "Escute-se" - Projeto Final</div>
                          <div className="text-gray-400 text-xs">Blocos 22-28: Fechamento Consensual</div>
                        </div>
                      </div>
                      <div className="text-green-400 text-xs">15/10</div>
                    </div>
                  </div>
                </div>

                {/* Módulos do Curso */}
                <div className="premium-card p-2">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-premium text-sm font-semibold">Módulos do Curso</h3>
                    <button
                      onClick={() => handleActionClick('Ver Todos os Módulos')}
                      className="text-yellow-400 hover:text-yellow-300 text-sm"
                    >
                      Ver todos <i className="fas fa-arrow-right ml-1"></i>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {courseModules.slice(5, 8).map((module) => (
                      <div
                        key={module.id}
                        className={`flex items-center justify-between p-2 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer ${
                          module.current ? 'bg-blue-500 bg-opacity-20 border border-blue-500/30' : 
                          module.completed ? 'bg-green-500 bg-opacity-10' : 'bg-gray-800 bg-opacity-50'
                        }`}
                        onClick={() => handleModuleClick(module)}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            module.completed ? 'bg-green-500' : 
                            module.current ? 'bg-blue-500' : 'bg-gray-600'
                          }`}>
                            <i className={`fas ${
                              module.completed ? 'fa-check' : 
                              module.current ? 'fa-play' : 'fa-lock'
                            } text-white text-xs`}></i>
                          </div>
                          <div>
                            <div className="font-medium text-white text-sm">
                              Módulo {module.id}: {module.title}
                            </div>
                            <div className="text-sm text-gray-400">
                              Duração: {module.duration}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`inline-block px-2 py-1 rounded-full text-sm font-medium ${
                            module.completed ? 'bg-green-500 bg-opacity-20 text-green-400' :
                            module.current ? 'bg-blue-500 bg-opacity-20 text-blue-400' :
                            'bg-gray-500 bg-opacity-20 text-gray-400'
                          }`}>
                            {module.completed ? 'Concluído' : 
                             module.current ? 'Em Andamento' : 'Bloqueado'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Painel Lateral */}
              <div className="lg:col-span-1 space-y-2">
                {/* Próxima Aula */}
                <div className="premium-card p-2">
                  <h3 className="text-premium text-sm font-semibold mb-2">Próxima Aula</h3>
                  
                  <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-3 rounded-lg border border-blue-500/30">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                        <i className="fas fa-play text-white text-sm"></i>
                      </div>
                      <div>
                        <div className="font-medium text-white text-sm">
                          {courseData.nextClass}
                        </div>
                        <div className="text-blue-400 text-xs">
                          Módulo 7 • 5h de duração
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleActionClick('Iniciar Próxima Aula')}
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                    >
                      Continuar Estudo
                    </button>
                  </div>
                </div>

                {/* Informações do Curso */}
                <div className="premium-card p-2">
                  <h3 className="text-premium text-sm font-semibold mb-2">Informações do Curso</h3>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Instrutor:</span>
                      <span className="text-white">{courseData.instructor}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Certificação:</span>
                      <span className="text-yellow-400">{courseData.certification}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Carga Horária:</span>
                      <span className="text-white">{courseData.totalHours}h</span>
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-400">Progresso Geral</span>
                        <span className="text-blue-400">{courseData.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${courseData.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Atividades Recentes */}
                <div className="premium-card p-2">
                  <h3 className="text-premium text-sm font-semibold mb-2">Atividades Recentes</h3>
                  
                  <div className="space-y-2">
                    {[
                      { activity: 'Quiz Módulo 6', score: '95%', time: '2h atrás' },
                      { activity: 'Simulação Prática', score: '88%', time: '1 dia atrás' },
                      { activity: 'Anotações Módulo 5', score: '✓', time: '2 dias atrás' }
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-2 bg-gray-800 bg-opacity-30 rounded-lg"
                      >
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                          <i className="fas fa-check text-white text-xs"></i>
                        </div>
                        <div className="flex-1">
                          <div className="text-white text-sm font-medium">
                            {item.activity}
                          </div>
                          <div className="text-gray-400 text-xs">
                            {item.time}
                          </div>
                        </div>
                        <div className="text-green-400 text-sm font-medium">
                          {item.score}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Coluna Lateral - Competências e Casos Práticos */}
              <div className="space-y-3">
                {/* Competências Desenvolvidas */}
                <div className="premium-card p-3">
                  <h3 className="text-premium text-sm font-semibold mb-3">Competências Desenvolvidas</h3>
                  <div className="space-y-3">
                    {competencies.map((comp, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-white text-xs font-medium">{comp.name}</span>
                          <span className="text-blue-400 text-xs">{comp.level}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full ${
                              comp.level >= 90 ? 'bg-green-500' : 
                              comp.level >= 80 ? 'bg-blue-500' : 'bg-yellow-500'
                            }`}
                            style={{ width: `${comp.level}%` }}
                          ></div>
                        </div>
                        <div className="text-gray-400 text-xs">{comp.category}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Casos Práticos */}
                <div className="premium-card p-3">
                  <h3 className="text-premium text-sm font-semibold mb-3">Casos Práticos</h3>
                  <div className="space-y-2">
                    {practicalCases.slice(0, 3).map((caso) => (
                      <div 
                        key={caso.id}
                        className={`p-2 rounded-lg border cursor-pointer hover:bg-opacity-20 transition-all ${
                          caso.completed ? 'bg-green-500 bg-opacity-10 border-green-500/30' :
                          caso.current ? 'bg-blue-500 bg-opacity-10 border-blue-500/30' :
                          'bg-gray-500 bg-opacity-10 border-gray-500/30'
                        }`}
                        onClick={() => handleCaseClick(caso)}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-white text-xs font-medium">{caso.title}</h4>
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                            caso.completed ? 'bg-green-500' : 
                            caso.current ? 'bg-blue-500' : 'bg-gray-500'
                          }`}>
                            <i className={`fas ${
                              caso.completed ? 'fa-check' : 
                              caso.current ? 'fa-play' : 'fa-lock'
                            } text-white text-xs`}></i>
                          </div>
                        </div>
                        <div className="text-gray-400 text-xs mb-1">{caso.module}</div>
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-1 py-0.5 rounded ${
                            caso.difficulty === 'Básico' ? 'bg-green-500 bg-opacity-20 text-green-400' :
                            caso.difficulty === 'Intermediário' ? 'bg-yellow-500 bg-opacity-20 text-yellow-400' :
                            'bg-red-500 bg-opacity-20 text-red-400'
                          }`}>
                            {caso.difficulty}
                          </span>
                          {caso.completed && (
                            <span className="text-green-400 text-xs font-bold">{caso.score}%</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => handleActionClick('Ver Todos os Casos')}
                    className="w-full mt-2 text-blue-400 hover:text-blue-300 text-xs text-center py-1"
                  >
                    Ver todos os casos →
                  </button>
                </div>

                {/* Avaliações Pendentes */}
                <div className="premium-card p-3">
                  <h3 className="text-premium text-sm font-semibold mb-3">Avaliações</h3>
                  <div className="space-y-2">
                    {assessments.filter(a => !a.completed).map((assessment) => (
                      <div 
                        key={assessment.id}
                        className="p-2 bg-yellow-500 bg-opacity-10 border border-yellow-500/30 rounded-lg cursor-pointer hover:bg-opacity-20 transform hover:scale-105 transition-all"
                        onClick={() => handleStartAssessment(assessment)}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-white text-xs font-medium">{assessment.title}</h4>
                          <div className="w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                            <i className="fas fa-clock text-white text-xs"></i>
                          </div>
                        </div>
                        <div className="text-gray-400 text-xs">{assessment.type}</div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-yellow-400 text-xs">{assessment.questions} questões</span>
                          <span className="text-yellow-400 text-xs">{assessment.timeLimit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Detalhes do Módulo */}
      {showModuleDetails && selectedModule && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">{selectedModule.title}</h3>
              <button 
                onClick={() => setShowModuleDetails(false)}
                className="text-gray-400 hover:text-white"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="text-green-400 font-semibold mb-2">Objetivos:</h4>
                <ul className="text-gray-300 space-y-1">
                  {selectedModule.objectives?.map((obj: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <i className="fas fa-check text-green-400 mt-1"></i>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-blue-400 font-semibold mb-2">Blocos IMRE:</h4>
                <ul className="text-gray-300 space-y-1">
                  {selectedModule.blocks?.map((block: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <i className="fas fa-cube text-blue-400 mt-1"></i>
                      {block}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-purple-400 font-semibold mb-2">Competências:</h4>
                <ul className="text-gray-300 space-y-1">
                  {selectedModule.competencies?.map((comp: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <i className="fas fa-star text-purple-400 mt-1"></i>
                      {comp}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-2 pt-4">
                <button 
                  onClick={() => {
                    setShowModuleDetails(false)
                    addNotification(`Iniciando: ${selectedModule.title}`, 'success')
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  Iniciar Módulo
                </button>
                <button 
                  onClick={() => setShowModuleDetails(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Anotações */}
      {showNotesModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Minhas Anotações</h3>
              <button 
                onClick={() => setShowNotesModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <textarea 
              className="w-full h-64 bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:border-blue-500"
              placeholder="Digite suas anotações sobre o curso Arte da Entrevista Clínica..."
            ></textarea>
            <div className="flex gap-2 mt-4">
              <button 
                onClick={() => {
                  setShowNotesModal(false)
                  addNotification('Anotações salvas com sucesso!', 'success')
                }}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
              >
                Salvar
              </button>
              <button 
                onClick={() => setShowNotesModal(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Quiz */}
      {showQuizModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Quiz Prático - Arte da Entrevista Clínica</h3>
              <button 
                onClick={() => setShowQuizModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="space-y-4">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="text-blue-400 font-semibold mb-2">Questão 1 de 10</h4>
                <p className="text-white mb-4">Qual é o primeiro bloco do sistema IMRE na Arte da Entrevista Clínica?</p>
                <div className="space-y-2">
                  <button className="w-full text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white">
                    A) Lista Indiciária
                  </button>
                  <button className="w-full text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white">
                    B) Abertura Exponencial
                  </button>
                  <button className="w-full text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white">
                    C) Cannabis Medicinal
                  </button>
                  <button className="w-full text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white">
                    D) Queixa Principal
                  </button>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setShowQuizModal(false)
                    addNotification('Resposta registrada! Continuando quiz...', 'success')
                  }}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
                >
                  Próxima
                </button>
                <button 
                  onClick={() => setShowQuizModal(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                >
                  Sair do Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Caso Prático */}
      {showCaseModal && selectedCase && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-3xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">{selectedCase.title}</h3>
              <button 
                onClick={() => setShowCaseModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-lg p-4 border border-green-500/20">
                <h4 className="text-green-400 font-semibold mb-2">Cenário Clínico:</h4>
                <p className="text-gray-300">{selectedCase.scenario}</p>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="text-blue-400 font-semibold mb-2">Bloco IMRE:</h4>
                <p className="text-gray-300">{selectedCase.imreBlock}</p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-sm text-gray-400">Dificuldade</div>
                  <div className={`font-semibold ${
                    selectedCase.difficulty === 'Básico' ? 'text-green-400' :
                    selectedCase.difficulty === 'Intermediário' ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {selectedCase.difficulty}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400">Duração</div>
                  <div className="text-white font-semibold">{selectedCase.duration}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400">Score</div>
                  <div className="text-green-400 font-semibold">
                    {selectedCase.completed ? `${selectedCase.score}%` : 'Não iniciado'}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <button 
                  onClick={() => {
                    setShowCaseModal(false)
                    addNotification(`Iniciando simulação: ${selectedCase.title}`, 'success')
                  }}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
                >
                  {selectedCase.completed ? 'Revisar Caso' : 'Iniciar Simulação'}
                </button>
                <button 
                  onClick={() => setShowCaseModal(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardAluno