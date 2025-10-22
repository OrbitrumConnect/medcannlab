// Configuração de desenvolvimento - MODO OFFLINE TOTAL

export function isDevelopment(): boolean {
  // Forçar sempre modo desenvolvimento offline
  return true
}

export function isDemoMode(): boolean {
  // Forçar modo demo para evitar conexões externas
  return true
}

export function isLocalMode(): boolean {
  // Sempre modo local
  return true
}

// Configuração para o logger
export const developmentConfig = {
  logging: {
    level: 'debug' as const,
    suppressWarnings: true,
    enableConsoleOutput: true,
  },
  offline: {
    forceMode: true,
    useLocalStorage: true,
    disableExternalConnections: true,
  },
  demo: {
    enabled: true,
    useDefaultData: true,
  },
}

export function getEnvironmentConfig() {
  const config = {
    isDevelopment: true,
    isDemoMode: true,
    isLocalMode: true,
    useLocalStorage: true,
    disableExternalConnections: true,
    useOfflineMode: true,
    ...developmentConfig,
  }

  console.log('🔧 Modo de desenvolvimento ativo')
  console.log('📊 Configurações:', config)

  return config
}

// Auto-inicializar configuração
getEnvironmentConfig()
