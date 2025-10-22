import { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import GPTPBuilder from '../components/GPTPBuilder'
import { supabase } from '../integrations/supabase/client'
import { clinicalAssessmentService } from '../services/clinicalAssessmentService'
import { useAuth } from '../contexts/AuthContext'

interface AdminDashboardProps {
  addNotification: (message: string, type?: 'info' | 'success' | 'warning' | 'error') => void
}

interface SystemMetrics {
  totalUsers: number
  activeUsers: number
  totalAssessments: number
  completedAssessments: number
  totalRevenue: number
  monthlyRevenue: number
  systemUptime: number
  errorRate: number
}

interface UserTypeMetrics {
  pacientes: {
    total: number
    ativos: number
    avaliacoesCompletas: number
    kpisClinicos: {
      pressaoArterial: number
      glicemia: number
      creatinina: number
      proteinuria: number
    }
  }
  medicos: {
    total: number
    ativos: number
    casosCompartilhados: number
    cursosConcluidos: number
    chatGlobal: {
      mensagens: number
      medicosOnline: number
    }
  }
  estudantes: {
    total: number
    ativos: number
    modulosCompletos: number
    simulacoesPraticas: number
    certificados: number
  }
}

interface SemanticKPIs {
  avaliacoesSemanticas: {
    total: number
    completas: number
    emAndamento: number
    taxaConclusao: number
  }
  chatInteracoes: {
    totalMensagens: number
    respostasNoa: number
    satisfacao: number
  }
  compartilhamentoDados: {
    totalCompartilhamentos: number
    aprovados: number
    pendentes: number
  }
}

interface UserActivity {
  id: string
  name: string
  type: 'paciente' | 'medico' | 'aluno' | 'admin'
  lastActivity: string
  status: 'online' | 'offline'
  actions: number
}

interface SystemAlert {
  id: string
  type: 'info' | 'warning' | 'error' | 'success'
  message: string
  timestamp: string
  resolved: boolean
}

const AdminDashboard = ({ addNotification }: AdminDashboardProps) => {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [solicitacoesMedicos, setSolicitacoesMedicos] = useState<any[]>([])
  const [medicosDisponiveis, setMedicosDisponiveis] = useState<any[]>([])
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    totalUsers: 0,
    activeUsers: 0,
    totalAssessments: 0,
    completedAssessments: 0,
    totalRevenue: 0,
    monthlyRevenue: 0,
    systemUptime: 99.9,
    errorRate: 0.1
  })
  const [userTypeMetrics, setUserTypeMetrics] = useState<UserTypeMetrics>({
    pacientes: {
      total: 0,
      ativos: 0,
      avaliacoesCompletas: 0,
      kpisClinicos: {
        pressaoArterial: 0,
        glicemia: 0,
        creatinina: 0,
        proteinuria: 0
      }
    },
    medicos: {
      total: 0,
      ativos: 0,
      casosCompartilhados: 0,
      cursosConcluidos: 0,
      chatGlobal: {
        mensagens: 0,
        medicosOnline: 0
      }
    },
    estudantes: {
      total: 0,
      ativos: 0,
      modulosCompletos: 0,
      simulacoesPraticas: 0,
      certificados: 0
    }
  })
  const [semanticKPIs, setSemanticKPIs] = useState<SemanticKPIs>({
    avaliacoesSemanticas: {
      total: 0,
      completas: 0,
      emAndamento: 0,
      taxaConclusao: 0
    },
    chatInteracoes: {
      totalMensagens: 0,
      respostasNoa: 0,
      satisfacao: 0
    },
    compartilhamentoDados: {
      totalCompartilhamentos: 0,
      aprovados: 0,
      pendentes: 0
    }
  })
  const [userActivities, setUserActivities] = useState<UserActivity[]>([])
  const [systemAlerts, setSystemAlerts] = useState<SystemAlert[]>([])
  const [totalAssessments, setTotalAssessments] = useState<number>(0)
  const { user, userProfile } = useAuth()
  const builderUserId = user?.id || 'admin-system'
  const builderUserName = userProfile?.name || user?.email || 'Administrador'
  const builderUserType = useMemo(
    () =>
      (userProfile?.user_type as
        | 'paciente'
        | 'aluno'
        | 'profissional'
        | 'admin'
        | 'medico'
        | undefined) || 'admin',
    [userProfile?.user_type]
  )

  const loadSystemData = async () => {
    try {
      // Carregar métricas do sistema
      setSystemMetrics({
        totalUsers: 1247,
        activeUsers: 892,
        totalAssessments: 3421,
        completedAssessments: 2891,
        totalRevenue: 125000,
        monthlyRevenue: 18500,
        systemUptime: 99.9,
        errorRate: 0.1
      })

      // Carregar métricas por tipo de usuário
      setUserTypeMetrics({
        pacientes: {
          total: 892,
          ativos: 647,
          avaliacoesCompletas: 2341,
          kpisClinicos: {
            pressaoArterial: 1247,
            glicemia: 1156,
            creatinina: 892,
            proteinuria: 634
          }
        },
        medicos: {
          total: 156,
          ativos: 89,
          casosCompartilhados: 234,
          cursosConcluidos: 67,
          chatGlobal: {
            mensagens: 1247,
            medicosOnline: 23
          }
        },
        estudantes: {
          total: 199,
          ativos: 156,
          modulosCompletos: 445,
          simulacoesPraticas: 234,
          certificados: 89
        }
      })

      // Carregar KPIs semânticos
      setSemanticKPIs({
        avaliacoesSemanticas: {
          total: 3421,
          completas: 2891,
          emAndamento: 530,
          taxaConclusao: 84.5
        },
        chatInteracoes: {
          totalMensagens: 12470,
          respostasNoa: 11230,
          satisfacao: 4.7
        },
        compartilhamentoDados: {
          totalCompartilhamentos: 456,
          aprovados: 389,
          pendentes: 67
        }
      })

      // Carregar atividades de usuários
      setUserActivities([
        {
          id: '1',
          name: 'Dr. Ricardo Valença',
          type: 'medico',
          lastActivity: '2 min atrás',
          status: 'online',
          actions: 45
        },
        {
          id: '2',
          name: 'Maria Silva',
          type: 'paciente',
          lastActivity: '5 min atrás',
          status: 'online',
          actions: 12
        },
        {
          id: '3',
          name: 'Ana Costa',
          type: 'aluno',
          lastActivity: '1 hora atrás',
          status: 'offline',
          actions: 8
        },
        {
          id: '4',
          name: 'João Santos',
          type: 'paciente',
          lastActivity: '3 horas atrás',
          status: 'offline',
          actions: 23
        }
      ])

      // Carregar alertas do sistema
      setSystemAlerts([
        {
          id: '1',
          type: 'warning',
          message: 'Alto uso de CPU detectado',
          timestamp: '2025-01-20T10:30:00Z',
          resolved: false
        },
        {
          id: '2',
          type: 'info',
          message: 'Backup automático concluído',
          timestamp: '2025-01-20T09:00:00Z',
          resolved: true
        },
        {
          id: '3',
          type: 'error',
          message: 'Falha na conexão com Supabase',
          timestamp: '2025-01-20T08:45:00Z',
          resolved: false
        }
      ])

      // Carregar avaliações
      const { count, error } = await supabase
        .from('avaliacoes_iniciais')
        .select('*', { count: 'exact', head: true })
      if (!error && typeof count === 'number') {
        setTotalAssessments(count)
      } else {
        const localTotal = Number(localStorage.getItem('kpi_total_assessments') || '3421')
        setTotalAssessments(localTotal)
      }
    } catch (error) {
      console.error('Erro ao carregar dados do sistema:', error)
    }
  }

  useEffect(() => {
    addNotification('Dashboard Administrativo carregado - Sistema completo ativo', 'success')
    loadSystemData()
    loadSolicitacoesMedicos()
    loadMedicosDisponiveis()
  }, [addNotification])

  const loadSolicitacoesMedicos = async () => {
    // Simular carregamento de solicitações
    const solicitacoes = [
      {
        id: 'solic-1',
        pacienteId: 'paciente-1',
        pacienteNome: 'Maria Silva',
        dataSolicitacao: '2025-01-20T10:00:00Z',
        status: 'pendente',
        motivo: 'Paciente solicita médico acolhedor para acompanhamento especializado',
        prioridade: 'alta',
        especialidadeRequerida: 'Nefrologia'
      },
      {
        id: 'solic-2',
        pacienteId: 'paciente-2',
        pacienteNome: 'João Santos',
        dataSolicitacao: '2025-01-19T14:30:00Z',
        status: 'pendente',
        motivo: 'Necessidade de médico para acompanhamento de DRC',
        prioridade: 'media',
        especialidadeRequerida: 'Nefrologia'
      }
    ]
    setSolicitacoesMedicos(solicitacoes)
  }

  const loadMedicosDisponiveis = async () => {
    // Simular carregamento de médicos disponíveis
    const medicos = [
      {
        id: 'medico-1',
        nome: 'Dr. Ricardo Valença',
        especialidade: 'Nefrologia',
        crm: '123456-SP',
        hospital: 'Hospital das Clínicas',
        pacientesAtivos: 15,
        disponibilidade: 'disponivel',
        rating: 4.8
      },
      {
        id: 'medico-2',
        nome: 'Dra. Ana Costa',
        especialidade: 'Nefrologia',
        crm: '789012-SP',
        hospital: 'Hospital Sírio-Libanês',
        pacientesAtivos: 12,
        disponibilidade: 'disponivel',
        rating: 4.9
      },
      {
        id: 'medico-3',
        nome: 'Dr. Carlos Mendes',
        especialidade: 'Neurologia',
        crm: '345678-SP',
        hospital: 'Hospital Albert Einstein',
        pacientesAtivos: 18,
        disponibilidade: 'ocupado',
        rating: 4.7
      }
    ]
    setMedicosDisponiveis(medicos)
  }

  const handleAprovarSolicitacao = (solicitacaoId: string, medicoId: string) => {
    setSolicitacoesMedicos(prev => 
      prev.map(solic => 
        solicitacaoId === solic.id 
          ? { ...solic, status: 'aprovada', medicoAtribuido: medicoId }
          : solic
      )
    )
    addNotification('Solicitação aprovada e médico atribuído!', 'success')
  }

  const handleRejeitarSolicitacao = (solicitacaoId: string) => {
    setSolicitacoesMedicos(prev => 
      prev.map(solic => 
        solicitacaoId === solic.id 
          ? { ...solic, status: 'rejeitada' }
          : solic
      )
    )
    addNotification('Solicitação rejeitada', 'warning')
  }

  const simulateClinicalAssessment = async () => {
    try {
      // Iniciar avaliação simulada
      const assessment = clinicalAssessmentService.startAssessment('sim_paciente')

      const next = () => clinicalAssessmentService.getNextQuestion()
      const answer = (q: string, a: string, category: any) =>
        clinicalAssessmentService.recordResponse(q, a, category)

      // Identificação
      answer(next(), 'João da Silva', 'identification' as any)
      answer(next(), 'Dor de cabeça crônica há meses', 'complaints')

      // Lista indiciária
      answer('O que mais?', 'Insônia frequente', 'complaints')
      answer('O que mais?', 'Ansiedade em períodos de estresse', 'complaints')
      answer('O que mais?', 'não, nada mais', 'complaints')
      next()

      // Queixa principal
      answer(
        'De todas essas questões, qual mais o(a) incomoda?',
        'Dor de cabeça crônica',
        'complaints'
      )

      // Desenvolvimento da queixa
      answer('Onde você sente dor de cabeça crônica?', 'Região frontal e têmporas', 'complaints')
      answer('Quando essa dor de cabeça crônica começou?', 'Há cerca de 8 meses', 'complaints')
      answer(
        'Como é a dor de cabeça crônica?',
        'Latejante, intensidade moderada a forte',
        'complaints'
      )
      answer(
        'O que mais você sente quando está com a dor de cabeça crônica?',
        'Náusea leve e fotofobia',
        'complaints'
      )
      answer(
        'O que parece melhorar a dor de cabeça crônica?',
        'Ambiente escuro e repouso',
        'complaints'
      )
      answer(
        'O que parece piorar a dor de cabeça crônica?',
        'Estresse e falta de sono',
        'complaints'
      )
      next()

      // História patológica pregressa
      answer(
        'E agora, sobre o restante sua vida até aqui...',
        'Infecção renal na infância',
        'history'
      )
      answer('O que mais?', 'Crise de enxaqueca aos 22 anos', 'history')
      answer('O que mais?', 'não, nada mais', 'history')
      next()

      // História familiar
      answer(
        'E na sua família? Começando pela parte de sua mãe...',
        'Mãe com enxaqueca e hipertensão',
        'family'
      )
      answer('O que mais?', 'Avó materna com diabetes', 'family')
      answer('O que mais?', 'não, nada mais', 'family')
      answer('E por parte de seu pai?', 'Pai com hipertensão', 'family')
      answer('O que mais?', 'Avô paterno com AVC aos 70 anos', 'family')
      answer('O que mais?', 'não, nada mais', 'family')
      next()

      // Hábitos de vida
      answer('Além dos hábitos de vida...', 'Sono irregular (5-6h/noite)', 'habits')
      answer('O que mais?', 'Café 3x/dia', 'habits')
      answer('O que mais?', 'Exercício leve 2x/semana', 'habits')
      answer('O que mais?', 'não, nada mais', 'habits')
      next()

      // Perguntas finais
      answer(
        'Você tem alguma alergia (mudança de tempo, medicação, poeira...)?',
        'Alergia a dipirona; mudança de tempo',
        'medications'
      )
      answer(
        'Quais as medicações que você utiliza regularmente?',
        'Magnésio e riboflavina',
        'medications'
      )
      answer(
        'Quais as medicações você utiliza esporadicamente...',
        'Ibuprofeno eventualmente por orientação médica',
        'medications'
      )

      // Revisão e geração do relatório
      const summary = next() // "Vamos revisar..."
      const final = next() // Gera o relatório (summary)
      const result = await clinicalAssessmentService.completeAssessment()

      // Guardar para o dashboard do paciente (fallback local)
      try {
        localStorage.setItem('kpi_last_assessment_report', JSON.stringify({ summary: final }))
        localStorage.setItem('kpi_last_assessment_nft', result.nftHash)
      } catch {}

      addNotification(
        'Avaliação clínica simulada com sucesso. Relatório disponível no perfil do paciente.',
        'success'
      )
      // @ts-ignore: loadAssessmentsKPI might be unavailable
      if (typeof loadAssessmentsKPI === 'function') {
      loadAssessmentsKPI()
      }
    } catch (e) {
      console.error(e)
      addNotification('Falha ao simular avaliação clínica', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="flex">
        {/* Sidebar com Ações Administrativas */}
        <div className="w-80 bg-slate-800 border-r border-slate-700 p-6 min-h-screen">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <i className="fas fa-cogs text-red-400"></i>
            Painel Administrativo
          </h3>
          
          <div className="space-y-3 mb-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-line', activeClass: 'bg-cyan-600', iconClass: 'text-cyan-400' },
              { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-bar', activeClass: 'bg-blue-600', iconClass: 'text-blue-400' },
              { id: 'users', label: 'Usuários', icon: 'fas fa-users', activeClass: 'bg-green-600', iconClass: 'text-green-400' },
              { id: 'kpis', label: 'KPIs por Tipo', icon: 'fas fa-heartbeat', activeClass: 'bg-red-600', iconClass: 'text-red-400' },
              { id: 'semantic', label: 'KPIs Semânticos', icon: 'fas fa-brain', activeClass: 'bg-purple-600', iconClass: 'text-purple-400' },
              { id: 'assessments', label: 'Avaliações', icon: 'fas fa-clipboard-check', activeClass: 'bg-yellow-600', iconClass: 'text-yellow-400' },
              { id: 'solicitacoes-medicos', label: 'Solicitações de Médicos', icon: 'fas fa-user-md', activeClass: 'bg-orange-600', iconClass: 'text-orange-400' },
              { id: 'revenue', label: 'Receita', icon: 'fas fa-dollar-sign', activeClass: 'bg-emerald-600', iconClass: 'text-emerald-400' },
              { id: 'system', label: 'Sistema', icon: 'fas fa-server', activeClass: 'bg-purple-600', iconClass: 'text-purple-400' },
              { id: 'alerts', label: 'Alertas', icon: 'fas fa-exclamation-triangle', activeClass: 'bg-red-600', iconClass: 'text-red-400' },
              { id: 'gpt-builder', label: 'GPT Builder', icon: 'fas fa-robot', activeClass: 'bg-indigo-600', iconClass: 'text-indigo-400' },
              { id: 'logs', label: 'Logs', icon: 'fas fa-file-alt', activeClass: 'bg-gray-600', iconClass: 'text-gray-400' },
              { id: 'settings', label: 'Configurações', icon: 'fas fa-cog', activeClass: 'bg-slate-600', iconClass: 'text-slate-400' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                  activeTab === tab.id
                    ? `${tab.activeClass} text-white`
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                <i className={`${tab.icon} ${tab.iconClass}`} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Resumo do Sistema */}
          <div className="bg-slate-700 rounded-lg p-4 mb-6">
            <h4 className="text-sm font-semibold text-white mb-3">📊 Resumo do Sistema</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Usuários Ativos</span>
                <span className="text-green-400 font-medium">{systemMetrics.activeUsers}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Avaliações Hoje</span>
                <span className="text-blue-400 font-medium">47</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Uptime</span>
                <span className="text-emerald-400 font-medium">{systemMetrics.systemUptime}%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Receita Mensal</span>
                <span className="text-yellow-400 font-medium">R$ {systemMetrics.monthlyRevenue.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Alertas do Sistema */}
          <div className="bg-slate-700 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-white mb-3">⚠️ Alertas Ativos</h4>
            <div className="space-y-2">
              {systemAlerts.filter(alert => !alert.resolved).slice(0, 3).map(alert => (
                <div key={alert.id} className="text-xs">
                  <div className={`flex items-center gap-2 ${
                    alert.type === 'error' ? 'text-red-400' :
                    alert.type === 'warning' ? 'text-yellow-400' :
                    'text-blue-400'
                  }`}>
                    <i className={`fas fa-${
                      alert.type === 'error' ? 'times-circle' :
                      alert.type === 'warning' ? 'exclamation-triangle' :
                      'info-circle'
                    }`}></i>
                    <span className="truncate">{alert.message}</span>
                  </div>
                </div>
              ))}
        </div>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="flex-1 flex flex-col h-screen">
          {/* Header */}
          <header className="p-6 pb-0 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link to="/app" className="text-cyan-300 hover:text-cyan-200 transition-colors">
                  <i className="fas fa-arrow-left mr-2" />
                  Voltar
          </Link>
                <div className="h-8 w-px bg-white/20" />
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center">
                    <i className="fas fa-shield-alt text-white text-xl" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">Dashboard Administrativo</h1>
                    <p className="text-cyan-300">MedCannLab - Sistema de Administração Completo</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-white/70">Admin: {userProfile?.name || 'Administrador'}</p>
                  <p className="text-xs text-red-400">Acesso Total</p>
                </div>
              </div>
            </div>
          </header>

          {/* Container Principal com Scroll */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
          {/* Conteúdo das Tabs */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Métricas Principais */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/30 transition-colors">
                      <i className="fas fa-users text-cyan-400 text-xl" />
                    </div>
                    <div className="text-right">
                      <p className="text-4xl font-bold text-cyan-400">{systemMetrics.totalUsers.toLocaleString()}</p>
                      <p className="text-sm text-white/70">Total de Usuários</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Ativos</span>
                      <span className="text-cyan-300 font-medium">{systemMetrics.activeUsers}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Novos hoje</span>
                      <span className="text-green-400 font-medium">23</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 rounded-xl p-6 border border-green-500/20 hover:border-green-400/40 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                      <i className="fas fa-clipboard-list text-green-400 text-xl" />
                    </div>
                    <div className="text-right">
                      <p className="text-4xl font-bold text-green-400">{systemMetrics.totalAssessments.toLocaleString()}</p>
                      <p className="text-sm text-white/70">Avaliações</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Concluídas</span>
                      <span className="text-green-300 font-medium">{systemMetrics.completedAssessments}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Taxa de conclusão</span>
                      <span className="text-emerald-400 font-medium">84.5%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 rounded-xl p-6 border border-yellow-500/20 hover:border-yellow-400/40 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center group-hover:bg-yellow-500/30 transition-colors">
                      <i className="fas fa-dollar-sign text-yellow-400 text-xl" />
                    </div>
                    <div className="text-right">
                      <p className="text-4xl font-bold text-yellow-400">R$ {systemMetrics.monthlyRevenue.toLocaleString()}</p>
                      <p className="text-sm text-white/70">Receita Mensal</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Total</span>
                      <span className="text-yellow-300 font-medium">R$ {systemMetrics.totalRevenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Crescimento</span>
                      <span className="text-green-400 font-medium">+12.5%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                      <i className="fas fa-server text-purple-400 text-xl" />
                    </div>
                    <div className="text-right">
                      <p className="text-4xl font-bold text-purple-400">{systemMetrics.systemUptime}%</p>
                      <p className="text-sm text-white/70">Uptime</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Erro Rate</span>
                      <span className="text-red-400 font-medium">{systemMetrics.errorRate}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Status</span>
                      <span className="text-green-400 font-medium">Estável</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gráficos e Atividades */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <i className="fas fa-chart-line text-cyan-400"></i>
                    Atividade dos Usuários
                  </h3>
                  <div className="space-y-3">
                    {userActivities.map(user => (
                      <div key={user.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            user.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
                          }`}></div>
                          <div>
                            <p className="text-sm font-medium text-white">{user.name}</p>
                            <p className="text-xs text-white/70 capitalize">{user.type}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-white/70">{user.lastActivity}</p>
                          <p className="text-xs text-cyan-400">{user.actions} ações</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <i className="fas fa-exclamation-triangle text-red-400"></i>
                    Alertas do Sistema
                  </h3>
                  <div className="space-y-3">
                    {systemAlerts.map(alert => (
                      <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                        alert.type === 'error' ? 'border-red-500 bg-red-500/10' :
                        alert.type === 'warning' ? 'border-yellow-500 bg-yellow-500/10' :
                        'border-blue-500 bg-blue-500/10'
                      }`}>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-white">{alert.message}</p>
                          <span className={`text-xs px-2 py-1 rounded ${
                            alert.resolved ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {alert.resolved ? 'Resolvido' : 'Ativo'}
                          </span>
                        </div>
                        <p className="text-xs text-white/70 mt-1">
                          {new Date(alert.timestamp).toLocaleString('pt-BR')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Analytics Avançados</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">📈 Métricas de Crescimento</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-white/70">Novos usuários (30 dias)</span>
                      <span className="text-green-400 font-semibold">+247</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Avaliações (30 dias)</span>
                      <span className="text-blue-400 font-semibold">+1,234</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Receita (30 dias)</span>
                      <span className="text-yellow-400 font-semibold">+R$ 18,500</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">🎯 Conversões</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-white/70">Taxa de conversão</span>
                      <span className="text-cyan-400 font-semibold">23.4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Retenção (30 dias)</span>
                      <span className="text-emerald-400 font-semibold">78.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Churn rate</span>
                      <span className="text-red-400 font-semibold">2.1%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'kpis' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">KPIs por Tipo de Usuário</h2>
              
              {/* Pacientes */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-user text-blue-400"></i>
                  👥 Pacientes ({userTypeMetrics.pacientes.total})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-blue-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Ativos</p>
                    <p className="text-2xl font-bold text-blue-400">{userTypeMetrics.pacientes.ativos}</p>
                  </div>
                  <div className="bg-green-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Avaliações Completas</p>
                    <p className="text-2xl font-bold text-green-400">{userTypeMetrics.pacientes.avaliacoesCompletas}</p>
                  </div>
                  <div className="bg-yellow-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">KPIs Clínicos</p>
                    <p className="text-2xl font-bold text-yellow-400">
                      {userTypeMetrics.pacientes.kpisClinicos.pressaoArterial + 
                       userTypeMetrics.pacientes.kpisClinicos.glicemia + 
                       userTypeMetrics.pacientes.kpisClinicos.creatinina + 
                       userTypeMetrics.pacientes.kpisClinicos.proteinuria}
                    </p>
                  </div>
                  <div className="bg-purple-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Taxa de Engajamento</p>
                    <p className="text-2xl font-bold text-purple-400">72.5%</p>
                  </div>
                </div>
              </div>

              {/* Médicos */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-user-md text-green-400"></i>
                  👨‍⚕️ Médicos ({userTypeMetrics.medicos.total})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-green-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Ativos</p>
                    <p className="text-2xl font-bold text-green-400">{userTypeMetrics.medicos.ativos}</p>
                  </div>
                  <div className="bg-cyan-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Casos Compartilhados</p>
                    <p className="text-2xl font-bold text-cyan-400">{userTypeMetrics.medicos.casosCompartilhados}</p>
                  </div>
                  <div className="bg-yellow-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Cursos Concluídos</p>
                    <p className="text-2xl font-bold text-yellow-400">{userTypeMetrics.medicos.cursosConcluidos}</p>
                  </div>
                  <div className="bg-purple-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Chat Global</p>
                    <p className="text-2xl font-bold text-purple-400">{userTypeMetrics.medicos.chatGlobal.mensagens}</p>
                  </div>
                </div>
              </div>

              {/* Estudantes */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap text-purple-400"></i>
                  🎓 Estudantes ({userTypeMetrics.estudantes.total})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-purple-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Ativos</p>
                    <p className="text-2xl font-bold text-purple-400">{userTypeMetrics.estudantes.ativos}</p>
                  </div>
                  <div className="bg-blue-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Módulos Completos</p>
                    <p className="text-2xl font-bold text-blue-400">{userTypeMetrics.estudantes.modulosCompletos}</p>
                  </div>
                  <div className="bg-green-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Simulações Práticas</p>
                    <p className="text-2xl font-bold text-green-400">{userTypeMetrics.estudantes.simulacoesPraticas}</p>
                  </div>
                  <div className="bg-yellow-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Certificados</p>
                    <p className="text-2xl font-bold text-yellow-400">{userTypeMetrics.estudantes.certificados}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'semantic' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">KPIs Semânticos e Clínicos</h2>
              
              {/* Avaliações Semânticas */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-brain text-purple-400"></i>
                  🧠 Avaliações Semânticas
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-purple-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Total</p>
                    <p className="text-2xl font-bold text-purple-400">{semanticKPIs.avaliacoesSemanticas.total}</p>
                  </div>
                  <div className="bg-green-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Completas</p>
                    <p className="text-2xl font-bold text-green-400">{semanticKPIs.avaliacoesSemanticas.completas}</p>
                  </div>
                  <div className="bg-yellow-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Em Andamento</p>
                    <p className="text-2xl font-bold text-yellow-400">{semanticKPIs.avaliacoesSemanticas.emAndamento}</p>
                  </div>
                  <div className="bg-cyan-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Taxa de Conclusão</p>
                    <p className="text-2xl font-bold text-cyan-400">{semanticKPIs.avaliacoesSemanticas.taxaConclusao}%</p>
                  </div>
                </div>
              </div>

              {/* Chat Interações */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-comments text-blue-400"></i>
                  💬 Chat Interações
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="bg-blue-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Total de Mensagens</p>
                    <p className="text-2xl font-bold text-blue-400">{semanticKPIs.chatInteracoes.totalMensagens.toLocaleString()}</p>
                  </div>
                  <div className="bg-green-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Respostas da Nôa</p>
                    <p className="text-2xl font-bold text-green-400">{semanticKPIs.chatInteracoes.respostasNoa.toLocaleString()}</p>
                  </div>
                  <div className="bg-yellow-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Satisfação</p>
                    <p className="text-2xl font-bold text-yellow-400">{semanticKPIs.chatInteracoes.satisfacao}/5</p>
                  </div>
                </div>
              </div>

              {/* Compartilhamento de Dados */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-share-alt text-emerald-400"></i>
                  📤 Compartilhamento de Dados
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="bg-emerald-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Total Compartilhamentos</p>
                    <p className="text-2xl font-bold text-emerald-400">{semanticKPIs.compartilhamentoDados.totalCompartilhamentos}</p>
                  </div>
                  <div className="bg-green-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Aprovados</p>
                    <p className="text-2xl font-bold text-green-400">{semanticKPIs.compartilhamentoDados.aprovados}</p>
                  </div>
                  <div className="bg-yellow-500/10 rounded-lg p-4">
                    <p className="text-sm text-white/70">Pendentes</p>
                    <p className="text-2xl font-bold text-yellow-400">{semanticKPIs.compartilhamentoDados.pendentes}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'solicitacoes-medicos' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Solicitações de Médicos</h2>
              
              {/* Resumo */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-orange-500/10 rounded-xl p-6 border border-orange-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-clock text-orange-400 text-xl"></i>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-orange-400">
                        {solicitacoesMedicos.filter(s => s.status === 'pendente').length}
                      </p>
                      <p className="text-sm text-white/70">Pendentes</p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500/10 rounded-xl p-6 border border-green-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-check text-green-400 text-xl"></i>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-400">
                        {solicitacoesMedicos.filter(s => s.status === 'aprovada').length}
                      </p>
                      <p className="text-sm text-white/70">Aprovadas</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-500/10 rounded-xl p-6 border border-blue-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-user-md text-blue-400 text-xl"></i>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-400">
                        {medicosDisponiveis.filter(m => m.disponibilidade === 'disponivel').length}
                      </p>
                      <p className="text-sm text-white/70">Médicos Disponíveis</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lista de Solicitações */}
              <div className="bg-white/5 rounded-xl border border-white/10">
                <div className="p-6 border-b border-white/10">
                  <h3 className="text-lg font-semibold text-white">Solicitações Pendentes</h3>
                  <p className="text-white/70">Gerencie as solicitações de médicos dos pacientes</p>
                </div>
                
                <div className="p-6 space-y-4">
                  {solicitacoesMedicos.filter(s => s.status === 'pendente').map(solicitacao => (
                    <div key={solicitacao.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-white">{solicitacao.pacienteNome}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              solicitacao.prioridade === 'alta' 
                                ? 'bg-red-500/20 text-red-400' 
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {solicitacao.prioridade === 'alta' ? 'Alta Prioridade' : 'Média Prioridade'}
                            </span>
                          </div>
                          <p className="text-sm text-white/70 mb-2">{solicitacao.motivo}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-400">
                            <span>Especialidade: {solicitacao.especialidadeRequerida}</span>
                            <span>Data: {new Date(solicitacao.dataSolicitacao).toLocaleDateString('pt-BR')}</span>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <select 
                            className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm"
                            onChange={(e) => {
                              if (e.target.value) {
                                handleAprovarSolicitacao(solicitacao.id, e.target.value)
                                e.target.value = ''
                              }
                            }}
                          >
                            <option value="">Atribuir Médico</option>
                            {medicosDisponiveis
                              .filter(m => m.disponibilidade === 'disponivel' && m.especialidade === solicitacao.especialidadeRequerida)
                              .map(medico => (
                                <option key={medico.id} value={medico.id}>
                                  {medico.nome} - {medico.hospital}
                                </option>
                              ))}
                          </select>
          <button
                            onClick={() => handleRejeitarSolicitacao(solicitacao.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
                            Rejeitar
          </button>
        </div>
                      </div>
                    </div>
                  ))}
                  
                  {solicitacoesMedicos.filter(s => s.status === 'pendente').length === 0 && (
                    <div className="text-center py-8">
                      <i className="fas fa-check-circle text-green-400 text-4xl mb-4"></i>
                      <p className="text-white/70">Nenhuma solicitação pendente</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Médicos Disponíveis */}
              <div className="bg-white/5 rounded-xl border border-white/10">
                <div className="p-6 border-b border-white/10">
                  <h3 className="text-lg font-semibold text-white">Médicos Disponíveis</h3>
                  <p className="text-white/70">Lista de médicos disponíveis para atribuição</p>
      </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {medicosDisponiveis.map(medico => (
                      <div key={medico.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                            <i className="fas fa-user-md text-white"></i>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-white">{medico.nome}</h4>
                            <p className="text-sm text-blue-300">{medico.especialidade}</p>
                          </div>
                          <div className={`w-3 h-3 rounded-full ${
                            medico.disponibilidade === 'disponivel' ? 'bg-green-400' : 'bg-red-400'
                          }`}></div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p className="text-white/70">CRM: {medico.crm}</p>
                          <p className="text-white/70">{medico.hospital}</p>
                          <p className="text-white/70">Pacientes: {medico.pacientesAtivos}</p>
                          <div className="flex items-center gap-1">
                            <i className="fas fa-star text-yellow-400"></i>
                            <span className="text-white/70">{medico.rating}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'gpt-builder' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">GPT Builder Administrativo</h2>
              <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                <div className="p-6 border-b border-white/10">
                  <h3 className="text-lg font-semibold">Ferramenta de Desenvolvimento de GPTs</h3>
                  <p className="text-white/70">Crie e configure GPTs especializados para administração do sistema</p>
                </div>
                <div className="h-[500px] bg-white/5 rounded-lg overflow-hidden">
        <GPTPBuilder 
          embedded
          userId={builderUserId} 
          userName={builderUserName} 
          userType={builderUserType} 
        />
                </div>
              </div>
            </div>
          )}

          {/* Outras tabs podem ser implementadas aqui */}
          {activeTab !== 'dashboard' && activeTab !== 'analytics' && activeTab !== 'gpt-builder' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Funcionalidade em Desenvolvimento</h2>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <p className="text-white/70">Esta funcionalidade está sendo desenvolvida e estará disponível em breve.</p>
              </div>
            </div>
          )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
function loadAssessmentsKPI() {
  throw new Error('Function not implemented.')
}

