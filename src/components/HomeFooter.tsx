import React from 'react'
import { Link } from 'react-router-dom'

const HomeFooter = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900/60 via-purple-900/60 to-amber-600/60 border-t border-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-2">
        <div className="flex justify-between items-center">
          {/* Logo Compacto */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 via-green-500 to-yellow-500 rounded flex items-center justify-center overflow-hidden">
              <img
                src="/logo-noa-triangulo.gif"
                alt="MedCannLab"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-xs font-bold text-white">MEDCANNLAB</div>
            <div className="text-xs text-yellow-100">@ Nôa</div>
          </div>

          {/* Links Compactos */}
          <div className="flex items-center gap-4 text-xs">
            <Link to="/landing" className="text-gray-400 hover:text-white transition-colors">
              Sobre
            </Link>
            <Link to="/app/checkout" className="text-gray-400 hover:text-white transition-colors">
              Planos
            </Link>
            <a
              href="mailto:contato@medcanlab.com"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Contato
            </a>
          </div>

          {/* Copyright Compacto */}
          <div className="text-gray-500 text-xs">
            © 2024 MedCannLab
          </div>
        </div>
      </div>
    </footer>
  )
}

export default HomeFooter
