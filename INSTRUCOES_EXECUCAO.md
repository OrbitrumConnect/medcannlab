# 🚀 INSTRUÇÕES PARA EXECUTAR O PROJETO

## ❌ Problema Identificado
O projeto está em um caminho com acento: `C:\Users\phpg6\OneDrive\Área de Trabalho\medcannlab30`

O PowerShell e npm têm problemas com acentos no caminho, causando o erro:
```
ENOENT: no such file or directory, open 'C:\Users\phpg6\package.json'
```

## ✅ Soluções Criadas

### 1. **Script PowerShell Completo** (Recomendado)
```powershell
.\corrigir_caminho_e_executar.ps1
```
**O que faz:**
- Copia o projeto para um caminho sem acento
- Instala dependências
- Inicia o servidor

### 2. **Script PowerShell Simples**
```powershell
.\executar_direto.ps1
```
**O que faz:**
- Executa diretamente do caminho atual
- Instala dependências se necessário
- Inicia o servidor

### 3. **Arquivo Batch (.bat)**
```cmd
executar_projeto.bat
```
**O que faz:**
- Execução simples em duplo clique
- Instala dependências se necessário
- Inicia o servidor

## 🎯 Como Usar

### Opção 1: PowerShell (Recomendado)
1. Abra o PowerShell como Administrador
2. Navegue até a pasta do projeto:
   ```powershell
   cd "C:\Users\phpg6\OneDrive\Área de Trabalho\medcannlab30"
   ```
3. Execute o script:
   ```powershell
   .\corrigir_caminho_e_executar.ps1
   ```

### Opção 2: Duplo Clique
1. Clique duas vezes no arquivo `executar_projeto.bat`
2. Aguarde a instalação das dependências
3. O servidor será aberto automaticamente

### Opção 3: Comando Manual
Se preferir fazer manualmente:
```powershell
# Navegar para o projeto
cd "C:\Users\phpg6\OneDrive\Área de Trabalho\medcannlab30"

# Instalar dependências
npm install

# Iniciar servidor
npm run dev
```

## 🌐 Acesso ao Projeto
Após executar qualquer uma das opções, o projeto estará disponível em:
- **URL:** http://localhost:5173
- **Porta:** 5173

## 🔧 Solução Definitiva
Para evitar problemas futuros, recomendo:

1. **Mover o projeto** para um caminho sem acentos:
   ```
   De: C:\Users\phpg6\OneDrive\Área de Trabalho\medcannlab30
   Para: C:\Users\phpg6\OneDrive\Desktop\medcannlab30
   ```

2. **Ou criar uma pasta dedicada:**
   ```
   C:\Projects\medcannlab30
   ```

## 🆘 Troubleshooting

### Se der erro de permissão:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Se der erro de dependências:
```powershell
npm install --legacy-peer-deps
```

### Se der erro de porta ocupada:
```powershell
npm run dev -- --port 3000
```

## 📝 Notas Importantes
- O projeto usa **Vite** como bundler
- Porta padrão: **5173**
- Node.js versão recomendada: **16+**
- NPM versão recomendada: **8+**

---
**Criado por:** Assistente IA  
**Data:** $(Get-Date)  
**Status:** ✅ Pronto para uso
