import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface GPTPBuilderProps {
  onClose: () => void
  userId?: string
  userName?: string
  userType?: string
}

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const GPTPBuilder: React.FC<GPTPBuilderProps> = ({ onClose }) => {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [currentMessage, setCurrentMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    const welcomeMessage: ChatMessage = {
      id: 'welcome-1',
      role: 'assistant',
      content: '🌿 Olá! Sou a Nôa, especialista em Cannabis Medicinal, Neurologia e Nefrologia.',
      timestamp: new Date(),
    }
    setChatMessages([welcomeMessage])
  }, [])

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 rounded-2xl shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col border border-emerald-500/20">
        <div className="flex items-center justify-between p-6 border-b border-emerald-600/30">
          <h2 className="text-2xl font-bold text-emerald-100">🌿 Nôa Esperanza</h2>
          <button onClick={onClose} className="text-emerald-300 hover:text-white">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <div className="flex-1 p-6 text-white">
          <p>Template básico carregado com sucesso!</p>
        </div>
      </div>
    </div>
  )
}

export default GPTPBuilder
