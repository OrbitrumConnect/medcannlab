// Serviço para compartilhamento de dados do paciente
export interface PatientData {
  id: string
  nome: string
  email: string
  dataNascimento: string
  telefone: string
  endereco: string
  historicoMedico: string[]
  medicamentos: string[]
  alergias: string[]
  kpis: {
    pressaoArterial: string
    glicemia: string
    creatinina: string
    proteinuria: string
    ultimaConsulta: string
  }
  avaliacoes: any[]
  relatorios: any[]
  chatHistory: any[]
}

export interface SharingRequest {
  id: string
  pacienteId: string
  medicoId: string
  tipo: 'avaliacao' | 'kpis' | 'agenda' | 'relatorio' | 'chat'
  dados: any
  status: 'pendente' | 'aprovado' | 'rejeitado'
  dataCriacao: string
  dataResposta?: string
}

class PatientDataSharingService {
  private baseUrl = '/api/patient-data'

  // Simular dados do paciente para demonstração
  private mockPatientData: PatientData = {
    id: 'patient-001',
    nome: 'Maria Silva',
    email: 'maria.silva@email.com',
    dataNascimento: '1985-03-15',
    telefone: '(11) 99999-9999',
    endereco: 'Rua das Flores, 123 - São Paulo/SP',
    historicoMedico: ['Fibromialgia', 'Ansiedade', 'Depressão'],
    medicamentos: ['CBD 10mg', 'Fluoxetina 20mg'],
    alergias: ['Penicilina'],
    kpis: {
      pressaoArterial: '120/80 mmHg',
      glicemia: '95 mg/dL',
      creatinina: '0.8 mg/dL',
      proteinuria: '150 mg/24h',
      ultimaConsulta: '2025-01-15'
    },
    avaliacoes: [
      {
        id: '1',
        data: '2025-01-20',
        tipo: 'Avaliação Clínica Inicial',
        status: 'Completo',
        dados: {
          sintomas: ['Dor crônica', 'Ansiedade'],
          medicamentos: ['CBD 10mg'],
          historico: 'Paciente com fibromialgia há 3 anos'
        }
      }
    ],
    relatorios: [
      {
        id: '1',
        tipo: 'Avaliação Clínica',
        data: '2025-01-20',
        status: 'Completo'
      },
      {
        id: '2',
        tipo: 'Exames Laboratoriais',
        data: '2025-01-18',
        status: 'Pendente'
      }
    ],
    chatHistory: [
      {
        data: '2025-01-20',
        mensagem: 'Paciente relatou melhora na dor',
        tipo: 'paciente'
      },
      {
        data: '2025-01-20',
        mensagem: 'Continue com a medicação prescrita',
        tipo: 'medico'
      }
    ]
  }

  async getPatientData(patientId: string): Promise<PatientData> {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Retornar dados mockados
      return this.mockPatientData
    } catch (error) {
      console.error('Erro ao carregar dados do paciente:', error)
      throw error
    }
  }

  async savePatientData(data: Partial<PatientData>): Promise<void> {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // Atualizar dados mockados
      this.mockPatientData = { ...this.mockPatientData, ...data }
      
      console.log('Dados do paciente salvos:', data)
    } catch (error) {
      console.error('Erro ao salvar dados do paciente:', error)
      throw error
    }
  }

  async createSharingRequest(request: Omit<SharingRequest, 'id' | 'dataCriacao'>): Promise<SharingRequest> {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 300))
      
      const newRequest: SharingRequest = {
        ...request,
        id: `req-${Date.now()}`,
        dataCriacao: new Date().toISOString()
      }
      
      console.log('Solicitação de compartilhamento criada:', newRequest)
      return newRequest
    } catch (error) {
      console.error('Erro ao criar solicitação de compartilhamento:', error)
      throw error
    }
  }

  async getSharingRequests(patientId: string): Promise<SharingRequest[]> {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // Retornar solicitações mockadas
      return [
        {
          id: 'req-1',
          pacienteId,
          medicoId: 'medico-001',
          tipo: 'avaliacao',
          dados: { sintomas: ['Dor crônica'], medicamentos: ['CBD 10mg'] },
          status: 'pendente',
          dataCriacao: '2025-01-20T10:00:00Z'
        }
      ]
    } catch (error) {
      console.error('Erro ao carregar solicitações de compartilhamento:', error)
      throw error
    }
  }

  async updateSharingRequest(requestId: string, status: 'aprovado' | 'rejeitado'): Promise<void> {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 300))
      
      console.log(`Solicitação ${requestId} ${status}`)
    } catch (error) {
      console.error('Erro ao atualizar solicitação de compartilhamento:', error)
      throw error
    }
  }
}

export const patientDataSharingService = new PatientDataSharingService()
