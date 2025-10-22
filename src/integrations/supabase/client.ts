import { createClient } from '@supabase/supabase-js'

// FORÇA MODO OFFLINE TOTAL - evita problemas de CSP
const supabaseUrl = 'http://localhost:3003'
const supabaseKey = 'fake-key-offline-mode'

console.log('🔧 Supabase configurado em modo OFFLINE TOTAL')
console.log('⚠️ Todas as operações serão locais - sem conexões externas')

// Configuração fixa para modo offline
const isValidConfig = false // Sempre false para forçar modo local

export const supabase = createClient(supabaseUrl, supabaseKey)
