import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, X } from 'lucide-react'

const FloatingChatButton: React.FC = () => {
  const location = useLocation()
  const [isVisible, setIsVisible] = useState(true)

  // Don't show on login/register/landing pages or when already on chat page
  const hiddenPaths = ['/login', '/register', '/landing', '/chat', '/']
  const shouldShow = !hiddenPaths.includes(location.pathname) && isVisible

  if (!shouldShow) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link
        to="/chat"
        className="group flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        title="Chat Nôa - Assistente Persistente"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden group-hover:inline-block text-sm font-medium whitespace-nowrap">
          Chat Nôa
        </span>
      </Link>
    </div>
  )
}

export default FloatingChatButton
