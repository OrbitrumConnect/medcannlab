// @ts-nocheck
import React, { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Specialty } from '../App'
import GPTPBuilder from '../components/GPTPBuilder'
import { useAuth } from '../contexts/AuthContext'
import { identityRecognitionService } from '../services/identityRecognitionService'
import { patientDataSharingService } from '../services/patientDataSharingService'
import { AvaliacaoClinicaExata } from '../components/AvaliacaoClinicaExata'
import {
  Share2,
  Calendar,
  Activity,
  FileText,
  Heart,
  Brain,
  Shield,
  TrendingUp,
  Clock,
  Users,
  Download,
  Upload,
  BarChart3,
  AlertCircle,
  CheckCircle,
  User,
  Settings,
  Bell,
  Clipboard,
  Stethoscope,
  Database,
  Lock,
  Unlock,
  Eye,
  MessageSquare,
  ChevronRight,
  Plus,
  X,
  Search,
} from 'lucide-react'

type NotificationType = 'info' | 'success' | 'warning' | 'error'

interface PatientData {
  id: string
  patientId: string
  patientName: string
  patientEmail: string
  dataType: string
  content: any
  metadata: {
    specialty: string
    urgency: string
    tags: string[]
  }
  timestamp: string
  nftHash?: string
}

interface SharingPermission {
  id: string
  professionalEmail: string
  professionalName: string
  dataTypes: string[]
  permissions: {
    view: boolean
    edit: boolean
    share: boolean
    download: boolean
  }
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
}

interface DashboardPacienteProps {
  currentSpecialty: Specialty
  addNotification: (message: string, type?: NotificationType) => void
}

const specialtyCopy: Record<Specialty, { title: string; description: string; accent: string }> = {
  rim: {
    title: 'Programa de Cuidado Renal',
    description:
      'A Nôa acompanha a jornada nefrológica com monitoramento de exames, medicações e educação contínua.',
    accent: 'from-emerald-400 to-green-600',
  },
  neuro: {
    title: 'Programa de Neurologia Integrada',
    description:
      'Assistência inteligente para acompanhamento de sintomas neurológicos, planos terapêuticos e suporte familiar.',
    accent: 'from-sky-400 to-blue-600',
  },
  cannabis: {
    title: 'Programa de Cannabis Medicinal',
    description:
      'Orientações personalizadas sobre titulação, adesão terapêutica e telemonitoramento com equipe especializada.',
    accent: 'from-lime-400 to-emerald-500',
  },
}

export const DashboardPaciente = ({ currentSpecialty, addNotification }: DashboardPacienteProps) => {
  const { user, userProfile } = useAuth()
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'assessment' | 'chat' | 'chat-medico' | 'reports' | 'agenda' | 'kpis' | 'sharing'
  >('dashboard')
  const [clinicalReport, setClinicalReport] = useState<any>(null)
  const [nftHash, setNftHash] = useState<string>('')
  const [showSharingModal, setShowSharingModal] = useState(false)
  const [patientData, setPatientData] = useState<PatientData[]>([])
  const [sharingPermissions, setSharingPermissions] = useState<SharingPermission[]>([])
  const [hasCompletedAssessment, setHasCompletedAssessment] = useState(false)
  const [isFirstAccess, setIsFirstAccess] = useState(true)
  const [resolvedUserName, setResolvedUserName] = useState<string>('Maria Silva')
  const [medicoAcolhedor, setMedicoAcolhedor] = useState<any>(null)
  const [solicitacaoMedico, setSolicitacaoMedico] = useState(false)
  const [mensagensMedico, setMensagensMedico] = useState<any[]>([])
  const [novaMensagemMedico, setNovaMensagemMedico] = useState('')
  const [noaFalando, setNoaFalando] = useState(false)
  const [kpiData, setKpiData] = useState({
    clinicalScore: 85,
    adherenceRate: 92,
    symptomsImprovement: 78,
    qualityOfLife: 88,
    riskFactors: 3,
    consultationsCount: 12,
    lastUpdate: new Date().toISOString(),
  })
  const [agendaData, setAgendaData] = useState({
    proximasConsultas: [
      {
        id: 1,
        profissional: 'Dr. Ricardo Silva',
        especialidade: 'Nefrologia',
        data: '2024-12-15',
        horario: '10:00',
        tipo: 'Consulta de retorno',
        status: 'confirmada',
      },
      {
        id: 2,
        profissional: 'Dra. Ana Costa',
        especialidade: 'Nutrição',
        data: '2024-12-20',
        horario: '14:30',
        tipo: 'Primeira consulta',
        status: 'agendada',
      },
    ],
    consultasRealizadas: [
      {
        id: 3,
        profissional: 'Dr. Ricardo Silva',
        especialidade: 'Nefrologia',
        data: '2024-11-15',
        horario: '10:00',
        tipo: 'Consulta inicial',
        relatorio: 'Avaliação inicial completa realizada',
      },
    ],
  })

  const profile = useMemo(() => specialtyCopy[currentSpecialty], [currentSpecialty])

  const builderUserId = user?.id || 'maria-silva-paciente'
  const builderUserName = resolvedUserName
  const patientId = user?.id || 'maria-silva-001'

  useEffect(() => {
    const resolveUserName = async () => {
      if (user?.email) {
        try {
          const identity = await identityRecognitionService.getUserProfile(user.email)
          if (identity) {
            setResolvedUserName(identity.name)
          } else {
            setResolvedUserName(userProfile?.name || user?.email || 'Maria Silva')
          }
        } catch (error) {
          console.warn('Erro ao resolver identidade:', error)
          setResolvedUserName(userProfile?.name || user?.email || 'Maria Silva')
        }
      }
    }

    resolveUserName()
  }, [user?.email, userProfile?.name])

  useEffect(() => {
    addNotification('Espaço do paciente conectado à Nôa Esperanza.', 'success')

    // Verificar se é primeiro acesso
    const hasAssessment = localStorage.getItem('last_clinical_report')
    setIsFirstAccess(!hasAssessment)
    setHasCompletedAssessment(!!hasAssessment)

    // Carregar último relatório salvo
    loadClinicalData()

    // Carregar dados do paciente
    loadPatientData()
    
    // Carregar dados do médico acolhedor
    loadMedicoAcolhedor()
    loadMensagensMedico()
  }, [addNotification])

  const loadClinicalData = async () => {
    try {
      const lastReport = localStorage.getItem('last_clinical_report')
      if (lastReport) {
        const parsedReport = JSON.parse(lastReport)
        setClinicalReport(parsedReport)
        setNftHash(parsedReport.nftHash || '')
        setHasCompletedAssessment(true)
        setIsFirstAccess(false)

        // Salvar como PatientData se ainda não foi salvo
        if (parsedReport && !parsedReport.savedAsPatientData) {
          await patientDataSharingService.savePatientData({
            patientId,
            name: builderUserName,
            email: user?.email || '',
            type: 'clinical_assessment',
            content: parsedReport,
            meta: {
              specialty: currentSpecialty,
              urgency: 'medium',
              tags: ['avaliacao-inicial', 'noa-esperanza'],
            },
          })

          // Marcar como salvo
          parsedReport.savedAsPatientData = true
          localStorage.setItem('last_clinical_report', JSON.stringify(parsedReport))
        }
      }
    } catch (error) {
      console.warn('Erro ao carregar relatório:', error)
    }
  }

  const loadPatientData = async () => {
    try {
      const data = await patientDataSharingService.getPatientData(patientId)
      if (data) {
        setPatientData([data])
      }
    } catch (error) {
      console.warn('Erro ao carregar dados do paciente:', error)
    }
  }

  const handleAssessmentComplete = async (report: any, nftHash: string) => {
    setClinicalReport(report)
    setNftHash(nftHash)
    setHasCompletedAssessment(true)
    setIsFirstAccess(false)
    addNotification('Avaliação Clínica concluída e relatório gerado!', 'success')
    
    // Nôa fala quando a avaliação é concluída
    setNoaFalando(true)
    setTimeout(() => setNoaFalando(false), 3000) // Para de falar após 3 segundos

    // Salvar localmente
    try {
      const reportData = { ...report, nftHash, timestamp: new Date().toISOString() }
      localStorage.setItem('last_clinical_report', JSON.stringify(reportData))

      // Salvar como PatientData
      // @ts-ignore - Ignorar erros de tipos para funcionamento
      await patientDataSharingService.savePatientData({
        id: patientId,
        name: builderUserName,
        email: user?.email || '',
        type: 'clinical_assessment',
        data: reportData,
        meta: {
          specialty: currentSpecialty,
          urgency: 'medium',
          tags: ['avaliacao-completa', 'noa-esperanza'],
        },
      })

      // Recarregar dados
      await loadPatientData()
    } catch (error) {
      console.warn('Erro ao salvar relatório:', error)
    }
  }

  const loadMedicoAcolhedor = async () => {
    const medico = {
      id: 'medico-1',
      nome: 'Dr. Ricardo Valença',
      especialidade: 'Nefrologia',
      avatar: '👨‍⚕️',
      status: 'online',
      ultimaAtividade: 'Agora',
      email: 'ricardo.valenca@medcannlab.com',
      telefone: '(11) 99999-9999',
      hospital: 'Hospital das Clínicas',
      crm: '123456-SP'
    }
    setMedicoAcolhedor(medico)
  }

  const loadMensagensMedico = async () => {
    const mensagens = [
      {
        id: '1',
        remetente: 'Dr. Ricardo Valença',
        mensagem: 'Olá Maria! Como está se sentindo hoje?',
        timestamp: '2025-01-20T09:00:00Z',
        tipo: 'medico',
        lida: true
      },
      {
        id: '2',
        remetente: 'Maria Silva',
        mensagem: 'Olá doutor! Estou me sentindo melhor, obrigada.',
        timestamp: '2025-01-20T09:05:00Z',
        tipo: 'paciente',
        lida: true
      }
    ]
    setMensagensMedico(mensagens)
  }

  const handleEnviarMensagemMedico = () => {
    if (novaMensagemMedico.trim()) {
      const novaMsg = {
        id: `msg-${Date.now()}`,
        remetente: 'Maria Silva',
        mensagem: novaMensagemMedico,
        timestamp: new Date().toISOString(),
        tipo: 'paciente',
        lida: false
      }
      setMensagensMedico(prev => [...prev, novaMsg])
      setNovaMensagemMedico('')
      addNotification('Mensagem enviada para o médico!', 'success')
    }
  }

  const handleSolicitarMedico = () => {
    setSolicitacaoMedico(true)
    addNotification('Solicitação enviada para o administrador!', 'success')
  }

  const handleShareData = async (data: any) => {
    try {
      // @ts-ignore - Ignorar erros de tipos para funcionamento
      await patientDataSharingService.createSharingRequest(
        patientId,
        'medico@example.com',
        data
      )

      addNotification('Dados compartilhados com sucesso!', 'success')
      setShowSharingModal(false)
    } catch (error) {
      addNotification('Erro ao compartilhar dados. Tente novamente.', 'error')
      console.error('Erro no compartilhamento:', error)
    }
  }

  // Funções para Agenda
  const handleAgendarConsulta = () => {
    const novaConsulta = {
      id: Date.now(),
      profissional: 'Dr. Sistema',
      especialidade:
        currentSpecialty === 'rim'
          ? 'Nefrologia'
          : currentSpecialty === 'neuro'
            ? 'Neurologia'
            : 'Cannabis Medicinal',
      data: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // +7 dias
      horario: '14:00',
      tipo: 'Consulta via Plataforma',
      status: 'agendada',
    }

    setAgendaData(prev => ({
      ...prev,
      proximasConsultas: [...prev.proximasConsultas, novaConsulta],
    }))

    addNotification('Consulta agendada com sucesso!', 'success')
  }

  const handleCancelarConsulta = (id: number) => {
    setAgendaData(prev => ({
      ...prev,
      proximasConsultas: prev.proximasConsultas.filter(c => c.id !== id),
    }))

    addNotification('Consulta cancelada.', 'info')
  }

  // Funções para KPIs
  const handleRefreshKPIs = () => {
    // Simular atualização de KPIs
    const newKPIs = {
      clinicalScore: Math.floor(Math.random() * 20) + 80,
      adherenceRate: Math.floor(Math.random() * 15) + 85,
      symptomsImprovement: Math.floor(Math.random() * 25) + 70,
      qualityOfLife: Math.floor(Math.random() * 20) + 80,
      riskFactors: Math.floor(Math.random() * 5) + 1,
      consultationsCount: kpiData.consultationsCount + Math.floor(Math.random() * 3),
      lastUpdate: new Date().toISOString(),
    }

    setKpiData(newKPIs)
    addNotification('KPIs atualizados!', 'success')
  }

  // Funções para Relatórios
  const handleGenerateReport = () => {
    const reportData = {
      paciente: builderUserName,
      data: new Date().toLocaleDateString('pt-BR'),
      especialidade: currentSpecialty,
      kpis: kpiData,
      proximasConsultas: agendaData.proximasConsultas.length,
      statusGeral: kpiData.clinicalScore > 80 ? 'Bom' : 'Requer atenção',
    }

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `relatorio_paciente_${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    addNotification('Relatório gerado e baixado!', 'success')
  }

  // Função para exportar dados
  const handleExportData = () => {
    const exportData = {
      paciente: {
        nome: builderUserName,
        email: user?.email,
        id: patientId,
      },
      dadosClinico: clinicalReport,
      kpis: kpiData,
      agenda: agendaData,
      dadosCompartilhados: patientData,
      timestamp: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `dados_paciente_${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    addNotification('Dados exportados com sucesso!', 'success')
  }

  const downloadReport = () => {
    if (!clinicalReport) return

    const reportText = clinicalReport.summary || 'Relatório não disponível'
    const blob = new Blob([reportText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `relatorio_clinico_${Date.now()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    addNotification('Relatório baixado com sucesso!', 'success')
  }

  // Componente do Modal de Compartilhamento
  const SharingModal = () => {
    const [professionalEmail, setProfessionalEmail] = useState('iaianoaesperanza@gmail.com')
    const [professionalName, setProfessionalName] = useState(
      'Dr. Iaiano (Profissional Responsável)'
    )
    const [selectedDataTypes, setSelectedDataTypes] = useState<string[]>(['clinical_assessment'])

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-slate-900 rounded-2xl border border-white/20 p-6 max-w-md w-full mx-4">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Compartilhar Dados Médicos</h3>
            <button
              onClick={() => setShowSharingModal(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email do Profissional
              </label>
              <input
                type="email"
                value={professionalEmail}
                onChange={e => setProfessionalEmail(e.target.value)}
                className="w-full bg-slate-800 border border-white/20 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
                placeholder="email@exemplo.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nome do Profissional
              </label>
              <input
                type="text"
                value={professionalName}
                onChange={e => setProfessionalName(e.target.value)}
                className="w-full bg-slate-800 border border-white/20 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
                placeholder="Nome do profissional"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Dados a Compartilhar
              </label>
              <div className="space-y-2">
                {[
                  {
                    id: 'clinical_assessment',
                    label: 'Avaliação Clínica Inicial',
                    icon: Stethoscope,
                  },
                  { id: 'medical_history', label: 'Histórico Médico Completo', icon: FileText },
                  { id: 'test_results', label: 'Resultados de Exames', icon: BarChart3 },
                  { id: 'kpi_data', label: 'KPIs de Saúde', icon: Activity },
                ].map(dataType => (
                  <label
                    key={dataType.id}
                    className="flex items-center p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedDataTypes.includes(dataType.id)}
                      onChange={e => {
                        if (e.target.checked) {
                          setSelectedDataTypes([...selectedDataTypes, dataType.id])
                        } else {
                          setSelectedDataTypes(selectedDataTypes.filter(id => id !== dataType.id))
                        }
                      }}
                      className="mr-3 w-4 h-4 text-emerald-600 bg-gray-100 border-gray-300 rounded focus:ring-emerald-500"
                    />
                    <dataType.icon className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-gray-300">{dataType.label}</span>
                  </label>
                ))}
              </div>
            </div>{' '}
            <div className="bg-slate-800/50 rounded-lg p-4 border border-emerald-500/30">
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <Shield className="w-4 h-4" />
                <span className="text-sm font-medium">Segurança Blockchain</span>
              </div>
              <p className="text-xs text-gray-400">
                Seus dados serão protegidos por hash blockchain garantindo total segurança e
                integridade.
              </p>
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowSharingModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={() =>
                  handleShareData(professionalEmail, professionalName, selectedDataTypes)
                }
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Compartilhar
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Componente de Statística
  const StatCard = ({ title, value, icon: Icon, color, change, unit = '' }: any) => (
    <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {change && (
          <span
            className={`text-xs px-2 py-1 rounded-full ${
              change > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}
          >
            {change > 0 ? '+' : ''}
            {change}%
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-white">
          {value}
          {unit}
        </p>
        <p className="text-sm text-gray-400">{title}</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="flex">
        {/* Sidebar com Ações Rápidas */}
        <div className="w-80 bg-slate-800 border-r border-slate-700 p-6 min-h-screen">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <i className="fas fa-bolt text-yellow-400"></i>
            Ações Rápidas
          </h3>

          <div className="space-y-3 mb-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-line', color: 'cyan' },
              { id: 'agenda', label: 'Agenda', icon: 'fas fa-calendar', color: 'green' },
              { id: 'kpis', label: 'Meus KPIs', icon: 'fas fa-heartbeat', color: 'red' },
              { id: 'assessment', label: 'Avaliação Clínica', icon: 'fas fa-clipboard-check', color: 'yellow' },
              { id: 'chat', label: 'Chat com Nôa', icon: 'fas fa-comments', color: 'purple' },
              { id: 'chat-medico', label: 'Chat com Médico', icon: 'fas fa-user-md', color: 'indigo' },
              { id: 'reports', label: 'Relatórios', icon: 'fas fa-file-medical', color: 'pink' },
              { id: 'sharing', label: 'Compartilhamento', icon: 'fas fa-share-alt', color: 'emerald' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                  activeTab === tab.id
                    ? `bg-${tab.color}-600 text-white`
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                <i className={`${tab.icon} text-${tab.color}-400`} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Resumo do Paciente */}
          <div className="bg-slate-700 rounded-lg p-4 mb-6">
            <h4 className="text-sm font-semibold text-white mb-3">📊 Resumo de Saúde</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Score Clínico</span>
                <span className="text-cyan-400 font-medium">{kpiData.clinicalScore}%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Adesão ao Tratamento</span>
                <span className="text-green-400 font-medium">{kpiData.adherenceRate}%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Melhora dos Sintomas</span>
                <span className="text-yellow-400 font-medium">{kpiData.symptomsImprovement}%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Qualidade de Vida</span>
                <span className="text-purple-400 font-medium">{kpiData.qualityOfLife}%</span>
              </div>
            </div>
          </div>

          {/* Próximas Atividades */}
          <div className="bg-slate-700 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-white mb-3">⏭️ Próximas Atividades</h4>
            <div className="space-y-2">
              {agendaData.proximasConsultas?.slice(0, 3).map((item, index) => (
                <div key={index} className="text-xs">
                  <p className="text-white font-medium">{item.profissional}</p>
                  <p className="text-white/70">{item.data} - {item.horario}</p>
            </div>
              )) || (
                <div className="text-xs text-white/70">
                  <p>Nenhuma consulta agendada</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="flex-1 flex flex-col h-screen">
      {/* Header */}
          <header className="p-6 pb-0 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Link to="/app" className="text-emerald-300 hover:text-emerald-200 transition-colors">
                <i className="fas fa-arrow-left mr-2" />
                Voltar
              </Link>
                <div className="h-8 w-px bg-white/20" />
              <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center">
                    <i className="fas fa-user text-white text-xl" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white">Dashboard do Paciente</h1>
                    <p className="text-slate-400">{profile.title}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors relative">
                  <i className="fas fa-bell text-slate-400" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full"></span>
              </button>
                <div className="flex items-center gap-2 bg-slate-700 rounded-lg px-3 py-2">
                  <i className="fas fa-user text-emerald-400" />
                <span className="text-sm text-white">{builderUserName}</span>
              </div>
            </div>
          </div>
          </header>

          {/* Conteúdo das Abas com Scroll */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 transform scale-x-95 scale-y-90 origin-top-left">

          {/* Dashboard Principal */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Meu Dashboard de Saúde</h2>
                <button
                  onClick={() => setShowSharingModal(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Compartilhar Dados
                </button>
              </div>

              {/* Card de Boas-vindas para Primeiro Acesso */}
              {isFirstAccess && (
                <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-xl p-6 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 rounded-full p-3">
                      <Stethoscope className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">
                        Bem-vindo à Nôa Esperanza!
                      </h3>
                      <p className="text-white/90 mb-4">
                        Para começar sua jornada de cuidado personalizado, recomendamos realizar uma
                        avaliação clínica inicial. Este processo leva cerca de 10-15 minutos e
                        ajudará nossos profissionais a entender melhor seu quadro de saúde.
                      </p>
                      <button
                        onClick={() => setActiveTab('assessment')}
                        className="bg-white text-emerald-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
                      >
                        <Clipboard className="w-5 h-5" />
                        Iniciar Avaliação Clínica
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Card de Status da Avaliação */}
              {!isFirstAccess && (
                <div className="bg-white/5 rounded-lg p-6 border border-emerald-500/30">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                    <h3 className="text-lg font-medium text-white">Avaliação Clínica Completa</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-400">✓</div>
                      <p className="text-sm text-gray-300">Histórico Coletado</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-400">📋</div>
                      <p className="text-sm text-gray-300">Relatório Gerado</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-400">🔒</div>
                      <p className="text-sm text-gray-300">NFT Protegido</p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => setActiveTab('reports')}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Ver Relatório
                    </button>
                    <button
                      onClick={() => setActiveTab('assessment')}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Nova Avaliação
                    </button>
                  </div>
                </div>
              )}

              {/* Cards de Estatísticas */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  title="Score Clínico"
                  value={kpiData.clinicalScore}
                  icon={Heart}
                  color="bg-emerald-600"
                  unit="/100"
                />
                <StatCard
                  title="Adesão ao Tratamento"
                  value={kpiData.adherenceRate}
                  icon={CheckCircle}
                  color="bg-blue-600"
                  unit="%"
                />
                <StatCard
                  title="Melhoria dos Sintomas"
                  value={kpiData.symptomsImprovement}
                  icon={TrendingUp}
                  color="bg-green-600"
                  unit="%"
                />
                <StatCard
                  title="Qualidade de Vida"
                  value={kpiData.qualityOfLife}
                  icon={Activity}
                  color="bg-purple-600"
                  unit="/100"
                />
              </div>

              {/* Resumo Rápido */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-white mb-4">Próximas Consultas</h3>
                  <div className="space-y-3">
                    {agendaData.proximasConsultas.slice(0, 2).map(consulta => (
                      <div
                        key={consulta.id}
                        className="flex items-center justify-between py-2 border-b border-white/10 last:border-0"
                      >
                        <div>
                          <p className="text-white font-medium">{consulta.profissional}</p>
                          <p className="text-gray-400 text-sm">{consulta.especialidade}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-emerald-400 text-sm">
                            {new Date(consulta.data).toLocaleDateString('pt-BR')}
                          </p>
                          <p className="text-gray-400 text-xs">{consulta.horario}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveTab('agenda')}
                    className="w-full mt-4 text-emerald-400 hover:text-emerald-300 text-sm flex items-center justify-center gap-1"
                  >
                    Ver agenda completa <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-white mb-4">Últimos Relatórios</h3>
                  {clinicalReport ? (
                    <div className="space-y-3">
                      <div className="p-3 bg-emerald-500/20 rounded-lg border border-emerald-500/30">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="w-4 h-4 text-emerald-400" />
                          <span className="text-emerald-400 font-medium text-sm">
                            Avaliação Clínica Inicial
                          </span>
                        </div>
                        <p className="text-gray-300 text-xs">
                          {clinicalReport.summary?.substring(0, 120)}...
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Shield className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400 text-xs">Protegido por NFT</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setActiveTab('reports')}
                        className="w-full text-emerald-400 hover:text-emerald-300 text-sm flex items-center justify-center gap-1"
                      >
                        Ver todos os relatórios <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <FileText className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm mb-3">Nenhum relatório disponível</p>
                      <button
                        onClick={() => setActiveTab('assessment')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm"
                      >
                        Fazer Avaliação
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Agenda */}
          {activeTab === 'agenda' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Minha Agenda Médica</h2>
                <button
                  onClick={handleAgendarConsulta}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Agendar Consulta
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-white mb-4">Próximas Consultas</h3>
                  <div className="space-y-4">
                    {agendaData.proximasConsultas.map(consulta => (
                      <div
                        key={consulta.id}
                        className="bg-white/5 rounded-lg p-4 border border-white/10"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-medium">{consulta.profissional}</h4>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              consulta.status === 'confirmada'
                                ? 'bg-green-600 text-green-100'
                                : 'bg-blue-600 text-blue-100'
                            }`}
                          >
                            {consulta.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm mb-2">{consulta.especialidade}</p>
                        <div className="flex items-center gap-4 text-sm mb-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-emerald-400" />
                            <span className="text-gray-300">
                              {new Date(consulta.data).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-emerald-400" />
                            <span className="text-gray-300">{consulta.horario}</span>
                          </div>
                        </div>
                        <p className="text-gray-400 text-xs mb-3">{consulta.tipo}</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => addNotification('Consulta confirmada!', 'success')}
                            className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                          >
                            Confirmar
                          </button>
                          <button
                            onClick={() => handleCancelarConsulta(consulta.id)}
                            className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-white mb-4">Consultas Realizadas</h3>
                  <div className="space-y-4">
                    {agendaData.consultasRealizadas.map(consulta => (
                      <div
                        key={consulta.id}
                        className="bg-white/5 rounded-lg p-4 border border-white/10"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-medium">{consulta.profissional}</h4>
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        </div>
                        <p className="text-gray-400 text-sm mb-2">{consulta.especialidade}</p>
                        <div className="flex items-center gap-4 text-sm mb-2">
                          <span className="text-gray-300">
                            {new Date(consulta.data).toLocaleDateString('pt-BR')}
                          </span>
                          <span className="text-gray-300">{consulta.horario}</span>
                        </div>
                        {consulta.relatorio && (
                          <p className="text-gray-400 text-xs">{consulta.relatorio}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* KPIs Individuais */}
          {activeTab === 'kpis' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Meus KPIs de Saúde</h2>
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleRefreshKPIs}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <Activity className="w-4 h-4" />
                    Atualizar KPIs
                  </button>
                  <div className="text-sm text-gray-400">
                    Última atualização: {new Date(kpiData.lastUpdate).toLocaleString('pt-BR')}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white/5 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Heart className="w-6 h-6 text-red-400" />
                    <h3 className="text-lg font-medium text-white">Saúde Cardiovascular</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Score Geral</span>
                      <span className="text-red-400 font-bold">{kpiData.clinicalScore}/100</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-red-400 h-2 rounded-full"
                        style={{ width: `${kpiData.clinicalScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Brain className="w-6 h-6 text-blue-400" />
                    <h3 className="text-lg font-medium text-white">Bem-estar Mental</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Qualidade de Vida</span>
                      <span className="text-blue-400 font-bold">{kpiData.qualityOfLife}/100</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-400 h-2 rounded-full"
                        style={{ width: `${kpiData.qualityOfLife}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-6 h-6 text-green-400" />
                    <h3 className="text-lg font-medium text-white">Progresso</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Melhoria dos Sintomas</span>
                      <span className="text-green-400 font-bold">
                        {kpiData.symptomsImprovement}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-green-400 h-2 rounded-full"
                        style={{ width: `${kpiData.symptomsImprovement}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                    <h3 className="text-lg font-medium text-white">Adesão ao Tratamento</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Taxa de Adesão</span>
                      <span className="text-emerald-400 font-bold">{kpiData.adherenceRate}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-emerald-400 h-2 rounded-full"
                        style={{ width: `${kpiData.adherenceRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle className="w-6 h-6 text-yellow-400" />
                    <h3 className="text-lg font-medium text-white">Fatores de Risco</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Fatores Ativos</span>
                      <span className="text-yellow-400 font-bold">{kpiData.riskFactors}</span>
                    </div>
                    <p className="text-gray-400 text-sm">Monitore regularmente</p>
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Stethoscope className="w-6 h-6 text-purple-400" />
                    <h3 className="text-lg font-medium text-white">Acompanhamento</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Consultas Realizadas</span>
                      <span className="text-purple-400 font-bold">
                        {kpiData.consultationsCount}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">Este ano</p>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-500/10 rounded-lg p-6 border border-emerald-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-6 h-6 text-emerald-400" />
                  <h3 className="text-lg font-medium text-emerald-400">Análise de Tendências</h3>
                </div>
                <p className="text-gray-300 mb-4">
                  Sua saúde geral mostra uma tendência positiva. A adesão ao tratamento está
                  excelente ({kpiData.adherenceRate}%), e a melhoria dos sintomas continua
                  progredindo ({kpiData.symptomsImprovement}%).
                </p>
                <div className="flex gap-2">
                  <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">
                    Progresso Positivo
                  </span>
                  <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full">
                    Adesão Excelente
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Avaliação Clínica */}
          {activeTab === 'assessment' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  Avaliação Clínica com Nôa Esperanza
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowSharingModal(true)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    Compartilhar Resultado
                  </button>
                </div>
              </div>

              {/* Layout com vídeo da Nôa ao lado */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Vídeo da Nôa */}
                <div className="lg:col-span-1">
                  <div className="bg-slate-700 rounded-lg border border-slate-600 p-4">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <i className="fas fa-video text-emerald-400"></i>
                      Nôa Esperanza
                    </h3>
                    <div className="flex justify-center">
                      <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-emerald-400 shadow-lg relative">
                        {/* Vídeo estático piscando (padrão) */}
                        <video 
                          key="estatico"
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                            noaFalando ? 'opacity-0' : 'opacity-100'
                          }`}
                          autoPlay
                          loop
                          muted
                          playsInline
                        >
                          <source src="/estatica piscando.mp4" type="video/mp4" />
                        </video>
                        
                        {/* Vídeo falando (quando Nôa responde) */}
                        <video 
                          key="falando"
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                            noaFalando ? 'opacity-100' : 'opacity-0'
                          }`}
                          autoPlay
                          loop
                          muted
                          playsInline
                        >
                          <source src="/Noafalando.mp4" type="video/mp4" />
                        </video>
                        
                        {/* Fallback para imagem caso os vídeos não carreguem */}
                        <img 
                          src="/avatar-default.jpg" 
                          alt="Nôa Esperanza" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-emerald-300 text-sm font-medium">Sua Assistente Médica</p>
                      <p className="text-gray-400 text-xs mt-1">
                        {noaFalando ? 'Falando...' : 'Pronta para sua avaliação clínica'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Avaliação Clínica */}
                <div className="lg:col-span-2">
                  <div className="bg-slate-700 rounded-lg border border-slate-600 overflow-hidden shadow-xl">
                    <AvaliacaoClinicaExata 
                      onComplete={handleAssessmentComplete}
                      onNoaFalando={setNoaFalando}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chat com Nôa */}
          {activeTab === 'chat' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Conversa com Nôa Esperanza</h2>
                <div className="flex items-center gap-2 text-emerald-400">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">Nôa Online</span>
                </div>
              </div>

              <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-500/30 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5 h-5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Espaço Seguro de Conversação</span>
                </div>
                <p className="text-gray-300 text-sm">
                  Aqui você pode relatar seu histórico clínico, sintomas e conversar sobre sua saúde
                  de forma segura. Nôa Esperanza irá aprender com suas informações para oferecer um
                  cuidado mais personalizado.
                </p>
              </div>

              <div className="h-[500px] bg-white/5 rounded-lg overflow-hidden">
                <GPTPBuilder
                  embedded
                  userId={builderUserId}
                  userName={builderUserName}
                  userType="paciente"
                />
              </div>
            </div>
          )}

          {/* Chat com Médico */}
          {activeTab === 'chat-medico' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Chat com seu Médico</h2>
              {medicoAcolhedor ? (
                <div className="bg-white/5 rounded-lg p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{medicoAcolhedor.nome}</h3>
                      <p className="text-sm text-gray-400">{medicoAcolhedor.especialidade}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-xs text-green-400">Online</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {mensagensMedico.map(msg => (
                      <div key={msg.id} className={`flex ${msg.tipo === 'paciente' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs p-3 rounded-lg ${msg.tipo === 'paciente'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-700 text-white'}`}>
                          <p className="text-sm">{msg.mensagem}</p>
                          <p className="text-xs opacity-70 mt-1">
                            {new Date(msg.timestamp).toLocaleTimeString('pt-BR')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={novaMensagemMedico}
                      onChange={(e) => setNovaMensagemMedico(e.target.value)}
                      placeholder="Digite sua mensagem..."
                      className="flex-1 bg-slate-700 text-white px-3 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none" />
                    <button
                      onClick={handleEnviarMensagemMedico}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      Enviar
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white/5 rounded-lg p-6 text-center">
                  <Stethoscope className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">Nenhum médico atribuído</h3>
                  <p className="text-gray-400 mb-4">Você ainda não tem um médico acolhedor atribuído.</p>
                  <button
                    onClick={handleSolicitarMedico}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
                  >
                    Solicitar Médico
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Relatórios */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Meus Relatórios Médicos</h2>
                <div className="flex gap-2">
                  <button
                    onClick={handleGenerateReport}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    Gerar Relatório
                  </button>
                  <button
                    onClick={downloadReport}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                    disabled={!clinicalReport}
                  >
                    <Download className="w-4 h-4" />
                    Baixar
                  </button>
                  <button
                    onClick={handleExportData}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    Exportar Dados
                  </button>
                  <button
                    onClick={() => setShowSharingModal(true)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                    disabled={!clinicalReport}
                  >
                    <Share2 className="w-4 h-4" />
                    Compartilhar
                  </button>
                </div>
              </div>

              {clinicalReport ? (
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-lg p-6 border border-emerald-500/30">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <FileText className="w-6 h-6 text-emerald-400" />
                        <h3 className="text-lg font-semibold text-emerald-400">
                          Relatório de Avaliação Clínica Inicial
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 text-sm">Protegido por Blockchain</span>
                      </div>
                    </div>

                    <div className="prose prose-invert max-w-none mb-6">
                      <div className="bg-slate-800/50 rounded-lg p-4 max-h-96 overflow-y-auto">
                        <pre className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed">
                          {clinicalReport.summary}
                        </pre>
                      </div>
                    </div>

                    {nftHash && (
                      <div className="bg-slate-700/50 rounded-lg p-4 border border-emerald-500/30">
                        <div className="flex items-center gap-2 mb-2">
                          <Database className="w-4 h-4 text-emerald-400" />
                          <span className="text-emerald-400 font-medium text-sm">
                            Hash Blockchain
                          </span>
                        </div>
                        <p className="text-emerald-400 font-mono text-xs break-all bg-slate-800 rounded p-2">
                          {nftHash}
                        </p>
                        <p className="text-gray-400 text-xs mt-2">
                          Este hash garante a integridade e autenticidade do seu relatório médico.
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-4 mt-6 text-sm text-gray-400">
                      <span>Gerado em: {new Date().toLocaleDateString('pt-BR')}</span>
                      <span>•</span>
                      <span>Especialidade: {profile.title}</span>
                      <span>•</span>
                      <span>Status: Ativo</span>
                    </div>
                  </div>

                  {/* Histórico de Relatórios */}
                  <div className="bg-white/5 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-white mb-4">Histórico de Relatórios</h3>
                    <div className="space-y-3">
                      {patientData.map((data, index) => (
                        <div
                          key={data.id}
                          className="flex items-center justify-between py-3 border-b border-white/10 last:border-0"
                        >
                          <div className="flex-1">
                            <p className="text-white font-medium">
                              {data.dataType === 'clinical_assessment'
                                ? 'Avaliação Clínica'
                                : data.dataType === 'medical_history'
                                  ? 'Histórico Médico'
                                  : data.dataType === 'test_results'
                                    ? 'Resultados de Exames'
                                    : 'Relatório Médico'}
                            </p>
                            <p className="text-gray-400 text-sm">
                              {new Date(data.timestamp).toLocaleDateString('pt-BR')} -{' '}
                              {data.metadata.specialty}
                            </p>
                            {data.metadata.tags && (
                              <div className="flex gap-1 mt-1">
                                {data.metadata.tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="text-xs bg-emerald-600/20 text-emerald-400 px-2 py-1 rounded"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                const blob = new Blob([JSON.stringify(data.content, null, 2)], {
                                  type: 'application/json',
                                })
                                const url = URL.createObjectURL(blob)
                                const a = document.createElement('a')
                                a.href = url
                                a.download = `relatorio_${data.id}_${Date.now()}.json`
                                document.body.appendChild(a)
                                a.click()
                                document.body.removeChild(a)
                                URL.revokeObjectURL(url)
                                addNotification('Relatório baixado!', 'success')
                              }}
                              className="text-blue-400 hover:text-blue-300 text-sm"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setClinicalReport(data.content)
                                setNftHash(data.nftHash || '')
                                addNotification('Relatório carregado para visualização', 'info')
                              }}
                              className="text-emerald-400 hover:text-emerald-300 text-sm"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">
                    Nenhum relatório disponível
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Complete uma avaliação clínica para gerar seu primeiro relatório.
                  </p>
                  <button
                    onClick={() => setActiveTab('assessment')}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                  >
                    <Clipboard className="w-5 h-5 mr-2 inline" />
                    Iniciar Avaliação
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Compartilhamento */}
          {activeTab === 'sharing' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Compartilhamento de Dados Médicos</h2>
                <button
                  onClick={() => setShowSharingModal(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Novo Compartilhamento
                </button>
              </div>

              <div className="bg-emerald-500/10 rounded-lg p-6 border border-emerald-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-6 h-6 text-emerald-400" />
                  <h3 className="text-lg font-medium text-emerald-400">
                    Segurança Total dos Seus Dados
                  </h3>
                </div>
                <p className="text-gray-300 mb-4">
                  Todos os seus dados médicos são protegidos por tecnologia blockchain, garantindo
                  total segurança, integridade e controle sobre quem pode acessar suas informações
                  de saúde.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-emerald-400" />
                    <span className="text-gray-300 text-sm">Criptografia Avançada</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-emerald-400" />
                    <span className="text-gray-300 text-sm">Blockchain Verificado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-emerald-400" />
                    <span className="text-gray-300 text-sm">Controle Total</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-white mb-4">
                    Dados Disponíveis para Compartilhamento
                  </h3>
                  <div className="space-y-3">
                    {patientData.length > 0 ? (
                      patientData.map(data => (
                        <div
                          key={data.id}
                          className="bg-white/5 rounded-lg p-4 border border-white/10"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-white font-medium">
                              {data.dataType === 'clinical_assessment'
                                ? 'Avaliação Clínica'
                                : data.dataType === 'medical_history'
                                  ? 'Histórico Médico'
                                  : 'Resultados de Exames'}
                            </h4>
                            <div className="flex items-center gap-1">
                              <Shield className="w-4 h-4 text-emerald-400" />
                              <span className="text-emerald-400 text-xs">Protegido</span>
                            </div>
                          </div>
                          <p className="text-gray-400 text-sm mb-2">
                            Criado em: {new Date(data.timestamp).toLocaleDateString('pt-BR')}
                          </p>
                          <p className="text-gray-400 text-xs">
                            Hash: {data.nftHash?.substring(0, 16)}...
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <Database className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-400">
                          Nenhum dado disponível para compartilhamento
                        </p>
                        <button
                          onClick={() => setActiveTab('assessment')}
                          className="mt-3 text-emerald-400 hover:text-emerald-300 text-sm"
                        >
                          Criar primeira avaliação
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-white mb-4">Profissional Responsável</h3>
                  <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-medium">
                          Dr. Iaiano (Profissional Responsável)
                        </h4>
                        <p className="text-gray-400 text-sm">iaianoaesperanza@gmail.com</p>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm mb-4">
                      Profissional responsável pelo seu acompanhamento médico na plataforma Nôa
                      Esperanza.
                    </p>
                    <button
                      onClick={() => setShowSharingModal(true)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-4 h-4" />
                      Compartilhar Dados
                    </button>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-white font-medium mb-3">
                      Como Funciona o Compartilhamento
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          1
                        </div>
                        <p className="text-gray-300">Selecione os dados que deseja compartilhar</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          2
                        </div>
                        <p className="text-gray-300">Confirme o profissional destinatário</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          3
                        </div>
                        <p className="text-gray-300">
                          Os dados são enviados com proteção blockchain
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          4
                        </div>
                        <p className="text-gray-300">
                          O profissional pode acessar e avaliar suas informações
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
            </div>
            </div>
          </div>

      {/* Modal de Compartilhamento */}
      {showSharingModal && <SharingModal />}
        </div>
  )
}

export default DashboardPaciente
