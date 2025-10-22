import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Specialty } from '../App'

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'patient' as 'patient' | 'doctor' | 'admin',
    specialty: 'rim' as Specialty,
    crm: '',
    phone: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { signUp } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    
    // Formatação automática do CRM (apenas números)
    if (name === 'crm') {
      const cleanValue = value.replace(/\D/g, '')
      setFormData(prev => ({
        ...prev,
        [name]: cleanValue,
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const validateCRM = (crm: string): boolean => {
    // Remove espaços e caracteres especiais
    const cleanCRM = crm.replace(/\D/g, '')
    
    // CRM deve ter entre 4 e 6 dígitos
    if (cleanCRM.length < 4 || cleanCRM.length > 6) {
      return false
    }
    
    // Verifica se contém apenas números
    return /^\d+$/.test(cleanCRM)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.password) {
      setError('Por favor, preencha todos os campos obrigatórios')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem')
      return
    }

    if (formData.password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres')
      return
    }

    if (formData.role === 'doctor') {
      if (!formData.crm) {
        setError('CRM é obrigatório para médicos')
        return
      }
      
      if (!validateCRM(formData.crm)) {
        setError('CRM deve conter entre 4 e 6 dígitos numéricos')
        return
      }
    }

    try {
      setError('')
      setLoading(true)

      const userData = {
        name: formData.name,
        role: formData.role,
        specialty: formData.role === 'doctor' ? formData.specialty : undefined,
        crm: formData.role === 'doctor' ? formData.crm : undefined,
        phone: formData.phone || undefined,
      }

      await signUp(formData.email, formData.password, userData)
      navigate('/app/')
    } catch (error: any) {
      setError(error.message || 'Erro ao criar conta')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-full overflow-hidden flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-6">
        <div className="premium-card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 via-green-500 to-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <img
                src="/logo-noa-triangulo.gif"
                alt="NOA Esperanza"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h1 className="text-2xl font-bold text-premium mb-2">Criar Conta</h1>
            <p className="text-gray-400">Junte-se à plataforma NOA Esperanza</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Nome Completo *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400"
                placeholder="Seu nome completo"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-2">
                Tipo de Usuário *
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400"
                required
              >
                <option value="patient">Paciente</option>
                <option value="doctor">Médico</option>
                <option value="admin">Administrador</option>
              </select>
            </div>

            {formData.role === 'doctor' && (
              <>
                <div>
                  <label
                    htmlFor="specialty"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Especialidade *
                  </label>
                  <select
                    id="specialty"
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400"
                    required
                  >
                    <option value="rim">Nefrologia</option>
                    <option value="neuro">Neurologia</option>
                    <option value="cannabis">Cannabis Medicinal</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="crm" className="block text-sm font-medium text-gray-300 mb-2">
                    CRM (Conselho Regional de Medicina) *
                  </label>
                  <input
                    id="crm"
                    name="crm"
                    type="text"
                    value={formData.crm}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-1 ${
                      formData.crm && !validateCRM(formData.crm)
                        ? 'border-red-500 focus:border-red-400 focus:ring-red-400'
                        : 'border-gray-600 focus:border-green-400 focus:ring-green-400'
                    }`}
                    placeholder="Ex: 123456"
                    maxLength={6}
                    required
                  />
                  {formData.crm && !validateCRM(formData.crm) && (
                    <p className="mt-1 text-sm text-red-400">
                      CRM deve conter entre 4 e 6 dígitos numéricos
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-400">
                    Digite apenas números (ex: 123456)
                  </p>
                </div>
              </>
            )}

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                Telefone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400"
                placeholder="(11) 99999-9999"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Senha *
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Confirmar Senha *
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
                loading
                  ? 'bg-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 transform hover:scale-105'
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Criando conta...
                </div>
              ) : (
                'Criar Conta'
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              Já tem uma conta?{' '}
              <Link to="/login" className="text-green-400 hover:text-green-300 font-medium">
                Faça login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
