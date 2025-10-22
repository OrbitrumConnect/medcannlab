import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Specialty } from '../App'
import GPTPBuilder from '../components/GPTPBuilder'

type NotificationType = 'info' | 'success' | 'warning' | 'error'

interface MedicoDashboardProps {
  currentSpecialty: Specialty
  addNotification: (message: string, type?: NotificationType) => void
}

interface PacienteData {
  id: string
  nome: string
  dataAvaliacao: string
  especialidade: string
  status: 'pendente' | 'revisado' | 'aprovado'
  dadosCompartilhados: any
  kpis: {
    pressaoArterial: string
    glicemia: string
    creatinina: string
    proteinuria: string
    ultimaConsulta: string
  }
  agenda: {
    proximaConsulta: string
    tipoConsulta: string
    observacoes: string
  }
  relatorios: any[]
  chatHistory: any[]
}

interface CasoClinico {
  id: string
  titulo: string
  descricao: string
  especialidade: string
  autor: string
  data: string
  visualizacoes: number
  comentarios: number
  tags: string[]
}

interface Curso {
  id: string
  titulo: string
  descricao: string
  duracao: string
  progresso: number
  certificado: boolean
}

interface CompartilhamentoDados {
  id: string
  paciente: string
  tipo: 'avaliacao' | 'kpis' | 'agenda' | 'relatorio' | 'chat'
  dados: any
  dataCompartilhamento: string
  status: 'novo' | 'visualizado' | 'respondido'
}

interface Medico {
  id: string
  nome: string
  especialidade: string
  avatar: string
  status: 'online' | 'offline' | 'ocupado'
  ultimaAtividade: string
  isAmigo: boolean
}

interface MensagemChat {
  id: string
  remetente: string
  destinatario?: string
  mensagem: string
  timestamp: string
  tipo: 'global' | 'privado'
  lida: boolean
}

const MedicoDashboard = ({ currentSpecialty, addNotification }: MedicoDashboardProps) => {
  const { user, userProfile } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [pacientes, setPacientes] = useState<PacienteData[]>([])
  const [casosClinicos, setCasosClinicos] = useState<CasoClinico[]>([])
  const [cursos, setCursos] = useState<Curso[]>([])
  const [compartilhamentos, setCompartilhamentos] = useState<CompartilhamentoDados[]>([])
  const [novoComentario, setNovoComentario] = useState('')
  const [selectedPaciente, setSelectedPaciente] = useState<PacienteData | null>(null)
  
  // Estados para chat global
  const [medicos, setMedicos] = useState<Medico[]>([])
  const [mensagens, setMensagens] = useState<MensagemChat[]>([])
  const [novaMensagem, setNovaMensagem] = useState('')
  const [chatAtivo, setChatAtivo] = useState<'global' | string>('global')
  const [medicoSelecionado, setMedicoSelecionado] = useState<Medico | null>(null)
  const [respostasPendentes, setRespostasPendentes] = useState<any[]>([])
  const [notificacoesChat, setNotificacoesChat] = useState<any[]>([])

  // Dados mockados para demonstração
  useEffect(() => {
    setPacientes([
      {
        id: '1',
        nome: 'Maria Silva',
        dataAvaliacao: '2025-01-20',
        especialidade: 'Cannabis Medicinal',
        status: 'pendente',
        dadosCompartilhados: {
          sintomas: ['Dor crônica', 'Ansiedade'],
          medicamentos: ['CBD 10mg'],
          historico: 'Paciente com fibromialgia há 3 anos'
        },
        kpis: {
          pressaoArterial: '120/80 mmHg',
          glicemia: '95 mg/dL',
          creatinina: '0.8 mg/dL',
          proteinuria: '150 mg/24h',
          ultimaConsulta: '2025-01-15'
        },
        agenda: {
          proximaConsulta: '2025-01-25 14:00',
          tipoConsulta: 'Retorno - Ajuste de medicação',
          observacoes: 'Avaliar resposta ao CBD'
        },
        relatorios: [
          { id: '1', tipo: 'Avaliação Clínica', data: '2025-01-20', status: 'Completo' },
          { id: '2', tipo: 'Exames Laboratoriais', data: '2025-01-18', status: 'Pendente' }
        ],
        chatHistory: [
          { data: '2025-01-20', mensagem: 'Paciente relatou melhora na dor', tipo: 'paciente' },
          { data: '2025-01-20', mensagem: 'Continue com a medicação prescrita', tipo: 'medico' }
        ]
      },
      {
        id: '2',
        nome: 'João Santos',
        dataAvaliacao: '2025-01-19',
        especialidade: 'Nefrologia',
        status: 'revisado',
        dadosCompartilhados: {
          sintomas: ['Edema', 'Hipertensão'],
          medicamentos: ['Losartana 50mg'],
          historico: 'DRC estágio 2'
        },
        kpis: {
          pressaoArterial: '140/90 mmHg',
          glicemia: '110 mg/dL',
          creatinina: '1.2 mg/dL',
          proteinuria: '300 mg/24h',
          ultimaConsulta: '2025-01-10'
        },
        agenda: {
          proximaConsulta: '2025-01-28 10:00',
          tipoConsulta: 'Consulta de rotina',
          observacoes: 'Monitorar função renal'
        },
        relatorios: [
          { id: '1', tipo: 'Avaliação Renal', data: '2025-01-19', status: 'Completo' },
          { id: '2', tipo: 'Ultrassom Renal', data: '2025-01-17', status: 'Completo' }
        ],
        chatHistory: [
          { data: '2025-01-19', mensagem: 'Aumentei a dose conforme orientado', tipo: 'paciente' },
          { data: '2025-01-19', mensagem: 'Ótimo! Vamos acompanhar a evolução', tipo: 'medico' }
        ]
      }
    ])

    setCompartilhamentos([
      {
        id: '1',
        paciente: 'Maria Silva',
        tipo: 'avaliacao',
        dados: { sintomas: ['Dor crônica'], medicamentos: ['CBD 10mg'] },
        dataCompartilhamento: '2025-01-20',
        status: 'novo'
      },
      {
        id: '2',
        paciente: 'João Santos',
        tipo: 'kpis',
        dados: { pressaoArterial: '140/90', creatinina: '1.2' },
        dataCompartilhamento: '2025-01-19',
        status: 'visualizado'
      }
    ])

    // Dados mockados para médicos online
    setMedicos([
      {
        id: 'medico-1',
        nome: 'Dr. Ricardo Valença',
        especialidade: 'Nefrologia',
        avatar: '👨‍⚕️',
        status: 'online',
        ultimaAtividade: 'Agora',
        isAmigo: true
      },
      {
        id: 'medico-2',
        nome: 'Dra. Ana Costa',
        especialidade: 'Cannabis Medicinal',
        avatar: '👩‍⚕️',
        status: 'online',
        ultimaAtividade: '2 min atrás',
        isAmigo: true
      },
      {
        id: 'medico-3',
        nome: 'Dr. Carlos Silva',
        especialidade: 'Neurologia',
        avatar: '👨‍⚕️',
        status: 'ocupado',
        ultimaAtividade: '5 min atrás',
        isAmigo: false
      },
      {
        id: 'medico-4',
        nome: 'Dra. Maria Santos',
        especialidade: 'Psiquiatria',
        avatar: '👩‍⚕️',
        status: 'offline',
        ultimaAtividade: '1 hora atrás',
        isAmigo: true
      },
      {
        id: 'medico-5',
        nome: 'Dr. João Oliveira',
        especialidade: 'Cardiologia',
        avatar: '👨‍⚕️',
        status: 'online',
        ultimaAtividade: 'Agora',
        isAmigo: false
      }
    ])

    // Mensagens mockadas
    setMensagens([
      {
        id: 'msg-1',
        remetente: 'Dr. Ricardo Valença',
        mensagem: 'Bom dia! Alguém tem experiência com protocolos de cannabis para DRC?',
        timestamp: '2025-01-20T09:00:00Z',
        tipo: 'global',
        lida: true
      },
      {
        id: 'msg-2',
        remetente: 'Dra. Ana Costa',
        mensagem: 'Bom dia Dr. Ricardo! Tenho alguns casos. Podemos conversar?',
        timestamp: '2025-01-20T09:05:00Z',
        tipo: 'global',
        lida: true
      },
      {
        id: 'msg-3',
        remetente: 'Dr. Carlos Silva',
        mensagem: 'Interessante! Tenho um paciente com DRC + epilepsia que poderia se beneficiar.',
        timestamp: '2025-01-20T09:10:00Z',
        tipo: 'global',
        lida: false
      }
    ])

    setCasosClinicos([
      {
        id: '1',
        titulo: 'Caso Complexo: DRC + Cannabis Medicinal',
        descricao: 'Paciente com DRC estágio 3 que iniciou tratamento com CBD para dor neuropática...',
        especialidade: 'Nefrologia',
        autor: 'Dr. Ricardo Valença',
        data: '2025-01-20',
        visualizacoes: 45,
        comentarios: 8,
        tags: ['DRC', 'Cannabis', 'Dor Neuropática']
      },
      {
        id: '2',
        titulo: 'Protocolo de Redução de Opioides',
        descricao: 'Estratégia de substituição gradual de opioides por cannabis medicinal...',
        especialidade: 'Cannabis Medicinal',
        autor: 'Dra. Ana Costa',
        data: '2025-01-18',
        visualizacoes: 32,
        comentarios: 5,
        tags: ['Opioides', 'Cannabis', 'Protocolo']
      }
    ])

    setCursos([
      {
        id: '1',
        titulo: 'Cannabis Medicinal Avançada',
        descricao: 'Curso completo sobre prescrição e acompanhamento de pacientes',
        duracao: '40 horas',
        progresso: 75,
        certificado: true
      },
      {
        id: '2',
        titulo: 'Nefrologia e Cannabis',
        descricao: 'Especialização em uso de cannabis para pacientes renais',
        duracao: '30 horas',
        progresso: 100,
        certificado: true
      }
    ])
  }, [])

  const loadRespostasPendentes = async () => {
    // Simular carregamento de respostas pendentes
    const pendentes = [
      {
        id: 'pendente-1',
        pacienteId: 'paciente-1',
        pacienteNome: 'Maria Silva',
        mensagem: 'Doutor, estou sentindo uma dor mais forte hoje. Devo aumentar a dose?',
        timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutos atrás
        tempoPendente: 45,
        prioridade: 'alta'
      },
      {
        id: 'pendente-2',
        pacienteId: 'paciente-2',
        pacienteNome: 'João Santos',
        mensagem: 'Os exames que você pediu já estão prontos. Quando posso agendar o retorno?',
        timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutos atrás
        tempoPendente: 30,
        prioridade: 'media'
      }
    ]
    setRespostasPendentes(pendentes)
  }

  const verificarRespostasPendentes = () => {
    const agora = new Date()
    const respostasUrgentes = respostasPendentes.filter(resposta => {
      const tempoPendente = Math.floor((agora.getTime() - resposta.timestamp.getTime()) / (1000 * 60))
      return tempoPendente >= 60 // Mais de 1 hora
    })

    if (respostasUrgentes.length > 0) {
      setNotificacoesChat(prev => [
        ...prev,
        ...respostasUrgentes.map(resposta => ({
          id: `notif-${resposta.id}`,
          tipo: 'resposta_pendente',
          mensagem: `Resposta pendente há ${Math.floor(resposta.tempoPendente / 60)}h para ${resposta.pacienteNome}`,
          timestamp: new Date(),
          prioridade: resposta.prioridade
        }))
      ])
      
      addNotification(`${respostasUrgentes.length} resposta(s) pendente(s) há mais de 1 hora!`, 'warning')
    }
  }

  const handleAprovarAvaliacao = (pacienteId: string) => {
    setPacientes(prev => 
      prev.map(p => 
        p.id === pacienteId ? { ...p, status: 'aprovado' as const } : p
      )
    )
    addNotification('Avaliação aprovada com sucesso!', 'success')
  }

  const handleCompartilharCaso = () => {
    addNotification('Caso clínico compartilhado no fórum!', 'success')
  }

  const handleAdicionarComentario = (casoId: string) => {
    if (novoComentario.trim()) {
      addNotification('Comentário adicionado com sucesso!', 'success')
      setNovoComentario('')
    }
  }

  // Funções para chat global
  const handleEnviarMensagem = () => {
    if (novaMensagem.trim()) {
      const novaMsg: MensagemChat = {
        id: `msg-${Date.now()}`,
        remetente: userProfile?.name || 'Dr. Profissional',
        destinatario: chatAtivo !== 'global' ? medicoSelecionado?.nome : undefined,
        mensagem: novaMensagem,
        timestamp: new Date().toISOString(),
        tipo: chatAtivo === 'global' ? 'global' : 'privado',
        lida: false
      }
      
      setMensagens(prev => [...prev, novaMsg])
      setNovaMensagem('')
      addNotification('Mensagem enviada!', 'success')
    }
  }

  const handleSelecionarMedico = (medico: Medico) => {
    setMedicoSelecionado(medico)
    setChatAtivo(medico.id)
  }

  const handleVoltarGlobal = () => {
    setChatAtivo('global')
    setMedicoSelecionado(null)
  }

  const toggleAmigo = (medicoId: string) => {
    setMedicos(prev => 
      prev.map(medico => 
        medico.id === medicoId 
          ? { ...medico, isAmigo: !medico.isAmigo }
          : medico
      )
    )
  }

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
              { id: 'pacientes', label: 'Pacientes', icon: 'fas fa-users', color: 'blue' },
              { id: 'agenda', label: 'Agenda', icon: 'fas fa-calendar', color: 'green' },
              { id: 'kpis', label: 'KPIs Pacientes', icon: 'fas fa-heartbeat', color: 'red' },
              { id: 'avaliacoes', label: 'Avaliações', icon: 'fas fa-clipboard-check', color: 'yellow' },
              { id: 'chat', label: 'Chat com Nôa', icon: 'fas fa-comments', color: 'purple' },
              { id: 'gpt-builder', label: 'GPT Builder', icon: 'fas fa-robot', color: 'indigo' },
              { id: 'relatorios', label: 'Relatórios', icon: 'fas fa-file-medical', color: 'pink' },
              { id: 'compartilhamento', label: 'Compartilhamento', icon: 'fas fa-share-alt', color: 'emerald' },
              { id: 'casos', label: 'Fórum de Casos', icon: 'fas fa-comments', color: 'orange' },
              { id: 'cursos', label: 'Cursos & Estudos', icon: 'fas fa-graduation-cap', color: 'teal' },
              { id: 'debates', label: 'Debates', icon: 'fas fa-microphone', color: 'rose' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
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

          {/* Resumo Profissional */}
          <div className="bg-slate-700 rounded-lg p-4 mb-6">
            <h4 className="text-sm font-semibold text-white mb-3">📊 Resumo Profissional</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Pacientes Ativos</span>
                <span className="text-cyan-400 font-medium">24</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Avaliações Pendentes</span>
                <span className="text-yellow-400 font-medium">8</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Casos Compartilhados</span>
                <span className="text-green-400 font-medium">12</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Cursos Concluídos</span>
                <span className="text-purple-400 font-medium">5</span>
              </div>
            </div>
          </div>

          {/* Próximas Atividades */}
          <div className="bg-slate-700 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-white mb-3">⏭️ Próximas Atividades</h4>
            <div className="space-y-2">
              <div className="text-xs">
                <p className="text-white font-medium">Consulta Urgente</p>
                <p className="text-white/70">Hoje, 14:30</p>
              </div>
              <div className="text-xs">
                <p className="text-white font-medium">Avaliação Pendente</p>
                <p className="text-white/70">Amanhã, 09:00</p>
              </div>
              <div className="text-xs">
                <p className="text-white font-medium">Reunião de Casos</p>
                <p className="text-white/70">Quarta, 16:00</p>
              </div>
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
                  <div className="h-12 w-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                    <i className="fas fa-user-md text-white text-xl" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">Centro Multimodal do Profissional</h1>
                    <p className="text-cyan-300">MedCannLab - Organize planos terapêuticos, supervisões e protocolos compartilhados em parceria com a Nôa Esperanza</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-white/70">Dr. {userProfile?.name || 'Médico'}</p>
                  <p className="text-xs text-cyan-300">Especialista em {currentSpecialty}</p>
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
                    <p className="text-4xl font-bold text-cyan-400">24</p>
                    <p className="text-sm text-white/70">Pacientes Ativos</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Em tratamento</span>
                    <span className="text-cyan-300 font-medium">18</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Novos esta semana</span>
                    <span className="text-green-400 font-medium">6</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 rounded-xl p-6 border border-yellow-500/20 hover:border-yellow-400/40 transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center group-hover:bg-yellow-500/30 transition-colors">
                    <i className="fas fa-clipboard-list text-yellow-400 text-xl" />
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-yellow-400">8</p>
                    <p className="text-sm text-white/70">Avaliações Pendentes</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Urgentes</span>
                    <span className="text-red-400 font-medium">3</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Prazo: 24h</span>
                    <span className="text-orange-400 font-medium">5</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 rounded-xl p-6 border border-green-500/20 hover:border-green-400/40 transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                    <i className="fas fa-share-alt text-green-400 text-xl" />
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-green-400">12</p>
                    <p className="text-sm text-white/70">Casos Compartilhados</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Esta semana</span>
                    <span className="text-green-300 font-medium">4</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Aguardando resposta</span>
                    <span className="text-purple-400 font-medium">2</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                    <i className="fas fa-graduation-cap text-purple-400 text-xl" />
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-purple-400">5</p>
                    <p className="text-sm text-white/70">Cursos Concluídos</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Este ano</span>
                    <span className="text-purple-300 font-medium">3</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Certificações</span>
                    <span className="text-emerald-400 font-medium">2</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notificações de Chat */}
            {notificacoesChat.length > 0 && (
              <div className="bg-red-500/10 rounded-xl p-6 border border-red-500/20">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-exclamation-triangle text-red-400"></i>
                  Respostas Pendentes
                </h3>
                <div className="space-y-3">
                  {notificacoesChat.map(notif => (
                    <div key={notif.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">{notif.mensagem}</p>
                          <p className="text-sm text-gray-400">
                            {new Date(notif.timestamp).toLocaleTimeString('pt-BR')}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            notif.prioridade === 'alta' 
                              ? 'bg-red-500/20 text-red-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {notif.prioridade === 'alta' ? 'Urgente' : 'Normal'}
                          </span>
                          <button
                            onClick={() => {
                              setNotificacoesChat(prev => prev.filter(n => n.id !== notif.id))
                              setActiveTab('chat')
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            Responder
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resumo Profissional */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-chart-line text-cyan-400"></i>
                  Resumo da Semana
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Consultas Realizadas</span>
                    <span className="text-cyan-400 font-semibold">18</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Avaliações Aprovadas</span>
                    <span className="text-green-400 font-semibold">15</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Casos em Discussão</span>
                    <span className="text-blue-400 font-semibold">7</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Horas de Estudo</span>
                    <span className="text-purple-400 font-semibold">12h</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <i className="fas fa-calendar-alt text-blue-400"></i>
                  Próximas Atividades
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">Consulta Urgente</p>
                      <p className="text-xs text-white/70">Hoje, 14:30 - Maria Silva</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">Avaliação Pendente</p>
                      <p className="text-xs text-white/70">Amanhã, 09:00 - João Santos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">Reunião de Casos</p>
                      <p className="text-xs text-white/70">Quarta, 16:00 - Equipe</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pacientes' && (
          <div className="space-y-6">
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h2 className="text-xl font-semibold">Avaliações Clínicas Compartilhadas</h2>
                <p className="text-white/70">Dados de avaliação clínica enviados pelos pacientes</p>
              </div>
              <div className="divide-y divide-white/10">
                {pacientes.map(paciente => (
                  <div key={paciente.id} className="p-6 hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{paciente.nome}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            paciente.status === 'pendente' ? 'bg-yellow-500/20 text-yellow-400' :
                            paciente.status === 'revisado' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {paciente.status}
                          </span>
                        </div>
                        <p className="text-white/70 text-sm mb-2">
                          Especialidade: {paciente.especialidade} • Data: {paciente.dataAvaliacao}
                        </p>
                        <div className="bg-white/5 rounded-lg p-4">
                          <h4 className="font-medium mb-2">Dados Compartilhados:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-white/70">Sintomas:</p>
                              <p className="text-cyan-300">{paciente.dadosCompartilhados.sintomas.join(', ')}</p>
                            </div>
                            <div>
                              <p className="text-white/70">Medicamentos:</p>
                              <p className="text-cyan-300">{paciente.dadosCompartilhados.medicamentos.join(', ')}</p>
                            </div>
                            <div>
                              <p className="text-white/70">Histórico:</p>
                              <p className="text-cyan-300">{paciente.dadosCompartilhados.historico}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 ml-4">
                        <button
                          onClick={() => handleAprovarAvaliacao(paciente.id)}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors"
                        >
                          Aprovar
                        </button>
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">
                          Revisar
                        </button>
                        <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-sm font-medium transition-colors">
                          Comentar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'agenda' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Agenda Médica</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-xl border border-white/10 p-6">
                <h3 className="text-lg font-semibold mb-4">Próximas Consultas</h3>
                <div className="space-y-4">
                  {pacientes.map(paciente => (
                    <div key={paciente.id} className="bg-white/5 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{paciente.nome}</h4>
                        <span className="text-sm text-cyan-300">{paciente.agenda.proximaConsulta}</span>
                      </div>
                      <p className="text-sm text-white/70 mb-2">{paciente.agenda.tipoConsulta}</p>
                      <p className="text-xs text-white/50">{paciente.agenda.observacoes}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 rounded-xl border border-white/10 p-6">
                <h3 className="text-lg font-semibold mb-4">Resumo da Semana</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Consultas Agendadas</span>
                    <span className="text-cyan-400 font-semibold">8</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Avaliações Pendentes</span>
                    <span className="text-yellow-400 font-semibold">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Relatórios para Revisar</span>
                    <span className="text-blue-400 font-semibold">5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'kpis' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">KPIs dos Pacientes</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pacientes.map(paciente => (
                <div key={paciente.id} className="bg-white/5 rounded-xl border border-white/10 p-6">
                  <h3 className="text-lg font-semibold mb-4">{paciente.nome}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-3">
                      <p className="text-sm text-white/70">Pressão Arterial</p>
                      <p className="text-lg font-semibold text-cyan-400">{paciente.kpis.pressaoArterial}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <p className="text-sm text-white/70">Glicemia</p>
                      <p className="text-lg font-semibold text-green-400">{paciente.kpis.glicemia}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <p className="text-sm text-white/70">Creatinina</p>
                      <p className="text-lg font-semibold text-yellow-400">{paciente.kpis.creatinina}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <p className="text-sm text-white/70">Proteinúria</p>
                      <p className="text-lg font-semibold text-red-400">{paciente.kpis.proteinuria}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-sm text-white/70">Última Consulta: {paciente.kpis.ultimaConsulta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'avaliacoes' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Avaliações Clínicas</h2>
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h3 className="text-lg font-semibold">Avaliações Recebidas</h3>
                <p className="text-white/70">Dados de avaliação clínica compartilhados pelos pacientes</p>
              </div>
              <div className="divide-y divide-white/10">
                {pacientes.map(paciente => (
                  <div key={paciente.id} className="p-6 hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-semibold">{paciente.nome}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            paciente.status === 'pendente' ? 'bg-yellow-500/20 text-yellow-400' :
                            paciente.status === 'revisado' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {paciente.status}
                          </span>
                        </div>
                        <p className="text-white/70 text-sm mb-2">
                          Data da Avaliação: {paciente.dataAvaliacao}
                        </p>
                        <div className="bg-white/5 rounded-lg p-4">
                          <h5 className="font-medium mb-2">Dados da Avaliação:</h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-white/70">Sintomas Relatados:</p>
                              <p className="text-cyan-300">{paciente.dadosCompartilhados.sintomas.join(', ')}</p>
                            </div>
                            <div>
                              <p className="text-white/70">Medicamentos em Uso:</p>
                              <p className="text-cyan-300">{paciente.dadosCompartilhados.medicamentos.join(', ')}</p>
                            </div>
                            <div className="md:col-span-2">
                              <p className="text-white/70">Histórico Clínico:</p>
                              <p className="text-cyan-300">{paciente.dadosCompartilhados.historico}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 ml-4">
                        <button
                          onClick={() => handleAprovarAvaliacao(paciente.id)}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors"
                        >
                          Aprovar
                        </button>
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">
                          Revisar
                        </button>
                        <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-sm font-medium transition-colors">
                          Comentar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Chat com Nôa</h2>
            <div className="bg-white/5 rounded-xl border border-white/10 p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2">Histórico de Conversas com Pacientes</h3>
                <p className="text-white/70">Acompanhe as interações dos pacientes com a Nôa</p>
              </div>
              <div className="space-y-4">
                {pacientes.map(paciente => (
                  <div key={paciente.id} className="bg-white/5 rounded-lg p-4">
                    <h4 className="font-medium mb-3">{paciente.nome}</h4>
                    <div className="space-y-2">
                      {paciente.chatHistory.map((chat, index) => (
                        <div key={index} className={`flex ${chat.tipo === 'medico' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-xs px-3 py-2 rounded-lg ${
                            chat.tipo === 'medico' 
                              ? 'bg-cyan-600 text-white' 
                              : 'bg-white/10 text-white/90'
                          }`}>
                            <p className="text-sm">{chat.mensagem}</p>
                            <p className="text-xs opacity-70 mt-1">{chat.data}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gpt-builder' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">GPT Builder Profissional</h2>
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h3 className="text-lg font-semibold">Ferramenta de Desenvolvimento de GPTs</h3>
                <p className="text-white/70">Crie e configure GPTs especializados para sua prática médica</p>
              </div>
              <div className="h-[500px] bg-white/5 rounded-lg overflow-hidden">
                <GPTPBuilder
                  embedded
                  userId={user?.id || 'medico-profissional'} 
                  userName={userProfile?.name || 'Dr. Profissional'} 
                  userType="profissional" 
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'relatorios' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Relatórios Médicos</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pacientes.map(paciente => (
                <div key={paciente.id} className="bg-white/5 rounded-xl border border-white/10 p-6">
                  <h3 className="text-lg font-semibold mb-4">{paciente.nome}</h3>
                  <div className="space-y-3">
                    {paciente.relatorios.map(relatorio => (
                      <div key={relatorio.id} className="bg-white/5 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{relatorio.tipo}</h4>
                            <p className="text-sm text-white/70">Data: {relatorio.data}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            relatorio.status === 'Completo' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {relatorio.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'compartilhamento' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Dados Compartilhados pelos Pacientes</h2>
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h3 className="text-lg font-semibold">Recebimento de Dados</h3>
                <p className="text-white/70">Dados compartilhados pelos pacientes para análise médica</p>
              </div>
              <div className="divide-y divide-white/10">
                {compartilhamentos.map(compartilhamento => (
                  <div key={compartilhamento.id} className="p-6 hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-semibold">{compartilhamento.paciente}</h4>
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-cyan-500/20 text-cyan-400">
                            {compartilhamento.tipo}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            compartilhamento.status === 'novo' ? 'bg-yellow-500/20 text-yellow-400' :
                            compartilhamento.status === 'visualizado' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {compartilhamento.status}
                          </span>
                        </div>
                        <p className="text-white/70 text-sm mb-2">
                          Data: {compartilhamento.dataCompartilhamento}
                        </p>
                        <div className="bg-white/5 rounded-lg p-4">
                          <h5 className="font-medium mb-2">Dados Compartilhados:</h5>
                          <pre className="text-sm text-cyan-300 whitespace-pre-wrap">
                            {JSON.stringify(compartilhamento.dados, null, 2)}
                          </pre>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 ml-4">
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">
                          Visualizar
                        </button>
                        <button className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors">
                          Responder
                        </button>
                        <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-sm font-medium transition-colors">
                          Salvar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'casos' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Fórum de Casos Clínicos</h2>
              <button
                onClick={handleCompartilharCaso}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-medium transition-colors"
              >
                <i className="fas fa-plus mr-2" />
                Compartilhar Caso
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {casosClinicos.map(caso => (
                <div key={caso.id} className="bg-white/5 rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold">{caso.titulo}</h3>
                    <div className="flex items-center gap-2 text-sm text-white/70">
                      <i className="fas fa-eye" />
                      {caso.visualizacoes}
                      <i className="fas fa-comment ml-2" />
                      {caso.comentarios}
                    </div>
                  </div>
                  <p className="text-white/70 mb-4">{caso.descricao}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-cyan-300">{caso.autor}</span>
                      <span className="text-sm text-white/50">•</span>
                      <span className="text-sm text-white/50">{caso.data}</span>
                    </div>
                    <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs">
                      {caso.especialidade}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {caso.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-white/10 rounded-full text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">
                      Ver Detalhes
                    </button>
                    <button className="px-3 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors">
                      <i className="fas fa-comment" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'cursos' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Cursos & Estudos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cursos.map(curso => (
                <div key={curso.id} className="bg-white/5 rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold">{curso.titulo}</h3>
                    {curso.certificado && (
                      <i className="fas fa-certificate text-yellow-400" />
                    )}
                  </div>
                  <p className="text-white/70 mb-4">{curso.descricao}</p>
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Progresso</span>
                      <span>{curso.progresso}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div 
                        className="bg-cyan-500 h-2 rounded-full transition-all"
                        style={{ width: `${curso.progresso}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/70">{curso.duracao}</span>
                    <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-sm font-medium transition-colors">
                      {curso.progresso === 100 ? 'Certificado' : 'Continuar'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'debates' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Chat Global entre Médicos</h2>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-white/70">
                    {medicos.filter(m => m.status === 'online').length} médicos online
                  </span>
                </div>
                {chatAtivo !== 'global' && (
                  <button
                    onClick={handleVoltarGlobal}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors"
                  >
                    <i className="fas fa-globe mr-2" />
                    Voltar ao Global
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Lista de Médicos Online */}
              <div className="lg:col-span-1">
                <div className="bg-white/5 rounded-xl border border-white/10 p-4">
                  <h3 className="text-lg font-semibold mb-4">Médicos Online</h3>
                  <div className="space-y-3">
                    {medicos.map(medico => (
                      <div
                        key={medico.id}
                        className={`p-3 rounded-lg cursor-pointer transition-all ${
                          chatAtivo === medico.id 
                            ? 'bg-cyan-600/20 border border-cyan-500/50' 
                            : 'bg-white/5 hover:bg-white/10'
                        }`}
                        onClick={() => handleSelecionarMedico(medico)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{medico.avatar}</div>
                            <div>
                              <p className="font-medium text-sm">{medico.nome}</p>
                              <p className="text-xs text-white/70">{medico.especialidade}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${
                              medico.status === 'online' ? 'bg-green-500' :
                              medico.status === 'ocupado' ? 'bg-yellow-500' : 'bg-gray-500'
                            }`}></div>
                            {medico.isAmigo && (
                              <i className="fas fa-heart text-red-400 text-xs"></i>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-white/50">{medico.ultimaAtividade}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleAmigo(medico.id)
                            }}
                            className={`text-xs px-2 py-1 rounded ${
                              medico.isAmigo 
                                ? 'bg-red-500/20 text-red-400' 
                                : 'bg-white/10 text-white/70'
                            }`}
                          >
                            {medico.isAmigo ? 'Amigo' : 'Adicionar'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Área de Chat */}
              <div className="lg:col-span-3">
                <div className="bg-white/5 rounded-xl border border-white/10 h-96 flex flex-col">
                  {/* Header do Chat */}
                  <div className="p-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      {chatAtivo === 'global' ? (
                        <>
                          <i className="fas fa-globe text-cyan-400"></i>
                          <h3 className="text-lg font-semibold">Chat Global</h3>
                          <span className="text-sm text-white/70">
                            {medicos.filter(m => m.status === 'online').length} médicos online
                          </span>
                        </>
                      ) : (
                        <>
                          <div className="text-2xl">{medicoSelecionado?.avatar}</div>
                          <div>
                            <h3 className="text-lg font-semibold">{medicoSelecionado?.nome}</h3>
                            <p className="text-sm text-white/70">{medicoSelecionado?.especialidade}</p>
                          </div>
                          <div className={`w-2 h-2 rounded-full ${
                            medicoSelecionado?.status === 'online' ? 'bg-green-500' :
                            medicoSelecionado?.status === 'ocupado' ? 'bg-yellow-500' : 'bg-gray-500'
                          }`}></div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Mensagens */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {mensagens
                      .filter(msg => 
                        chatAtivo === 'global' 
                          ? msg.tipo === 'global'
                          : msg.remetente === medicoSelecionado?.nome || 
                            msg.destinatario === medicoSelecionado?.nome
                      )
                      .map(mensagem => (
                        <div
                          key={mensagem.id}
                          className={`flex ${
                            mensagem.remetente === (userProfile?.name || 'Dr. Profissional') 
                              ? 'justify-end' 
                              : 'justify-start'
                          }`}
                        >
                          <div className={`max-w-xs px-4 py-2 rounded-lg ${
                            mensagem.remetente === (userProfile?.name || 'Dr. Profissional')
                              ? 'bg-cyan-600 text-white'
                              : 'bg-white/10 text-white/90'
                          }`}>
                            <p className="text-sm font-medium">{mensagem.remetente}</p>
                            <p className="text-sm">{mensagem.mensagem}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {new Date(mensagem.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>

                  {/* Input de Mensagem */}
                  <div className="p-4 border-t border-white/10">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={novaMensagem}
                        onChange={(e) => setNovaMensagem(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleEnviarMensagem()}
                        placeholder={
                          chatAtivo === 'global' 
                            ? 'Digite uma mensagem para todos os médicos...'
                            : `Mensagem para ${medicoSelecionado?.nome}...`
                        }
                        className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <button
                        onClick={handleEnviarMensagem}
                        className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-medium transition-colors"
                      >
                        <i className="fas fa-paper-plane"></i>
                      </button>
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
    </div>
  )
}

export default MedicoDashboard
