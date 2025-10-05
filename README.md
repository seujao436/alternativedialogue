# Alternative Dialogue 🎙️

> **Sandbox Interativo de IA com Áudio Nativo** - Converse por voz com IA usando a API Gemini Live do Google

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
[![Live Demo](https://img.shields.io/badge/Demo-Live-brightgreen)](https://alternative-dialogue.onrender.com)

## 🚀 Deploy Rápido (1 Clique)

### Option 1: Deploy Automático no Render
1. **Clique no botão "Deploy to Render" acima**
2. **Conecte sua conta GitHub**
3. **Configure a variável de ambiente `GEMINI_API_KEY`**
4. **Deploy automático!** ✨

### Option 2: Fork + Deploy Manual
```bash
# 1. Fork este repositório no GitHub
# 2. Clone seu fork
git clone https://github.com/SEU_USUARIO/alternative-dialogue.git
cd alternative-dialogue

# 3. Configure localmente (opcional)
npm install
echo "GEMINI_API_KEY=sua_chave_aqui" > .env.local
npm run dev
```

## 🔑 Configuração da API Gemini

### 1. **Obter Chave da API**
- Acesse [Google AI Studio](https://aistudio.google.com/app/apikey)
- Clique em **"Create API Key"**
- Copie a chave gerada

### 2. **Configurar no Render**
- No painel do Render, vá em **Environment**
- Adicione: `GEMINI_API_KEY` = `sua_chave_aqui`
- **Save Changes**

### 3. **Configurar Localmente** (Desenvolvimento)
```bash
# Crie arquivo .env.local
echo "GEMINI_API_KEY=sua_chave_api_gemini" > .env.local
```

## 📋 Pré-requisitos

- **Conta GitHub** (gratuita)
- **Conta Render** (gratuita) - [render.com](https://render.com)
- **Chave API Gemini** (gratuita) - [Google AI Studio](https://aistudio.google.com)
- **Node.js 18+** (apenas para desenvolvimento local)

## 🎯 O Que Esta Aplicação Faz?

### **💬 Conversa por Voz Inteligente**
- Fale naturalmente com a IA
- Respostas em tempo real por voz
- 33 vozes diferentes disponíveis

### **⚙️ Execução de Funções Automática**
A IA pode executar ações baseadas na conversa:

#### 🏪 **Atendimento ao Cliente**
- Processar devoluções
- Verificar status de pedidos
- Escalar para atendente humano

#### 👤 **Assistente Pessoal**
- Criar eventos no calendário
- Enviar emails
- Definir lembretes

#### 🗺️ **Sistema de Navegação**
- Encontrar rotas
- Buscar lugares próximos
- Informações de trânsito

## 🛠️ Deploy no Render (Passo a Passo)

### **Método 1: GitHub Integration (Recomendado)**

1. **Fork este repositório**
   ```
   https://github.com/SEU_USUARIO/alternative-dialogue
   ```

2. **Criar Web Service no Render**
   - Acesse [render.com](https://render.com)
   - Clique **"New +"** → **"Web Service"**
   - Conecte sua conta GitHub
   - Selecione o repositório `alternative-dialogue`

3. **Configurar Build Settings**
   ```yaml
   Name: alternative-dialogue
   Environment: Node
   Build Command: npm install && npm run build
   Start Command: npm run preview
   ```

4. **Environment Variables**
   ```
   GEMINI_API_KEY = sua_chave_api_gemini_aqui
   ```

5. **Deploy!**
   - Clique **"Create Web Service"**
   - Aguarde o deploy (2-3 minutos)
   - Acesse sua URL: `https://seu-app.onrender.com`

### **Método 2: Manual Deploy**

```bash
# 1. Preparar projeto
git clone https://github.com/SEU_USUARIO/alternative-dialogue.git
cd alternative-dialogue

# 2. Instalar dependências
npm install

# 3. Build de produção
npm run build

# 4. Testar localmente
npm run preview

# 5. Commit e push
git add .
git commit -m "Deploy setup"
git push origin main
```

## ⚡ Configuração Avançada

### **render.yaml** (Deploy Automático)
Crie na raiz do projeto:

```yaml
services:
  - type: web
    name: alternative-dialogue
    env: node
    buildCommand: npm install && npm run build
    startCommand: npm run preview
    envVars:
      - key: GEMINI_API_KEY
        fromDatabase: false
        generateValue: false
```

### **Package.json Scripts**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview --host 0.0.0.0 --port $PORT",
    "deploy": "npm run build && npm run preview"
  }
}
```

### **Vite Config para Produção**
```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: process.env.PORT ? parseInt(process.env.PORT) : 3000
  },
  preview: {
    host: '0.0.0.0',
    port: process.env.PORT ? parseInt(process.env.PORT) : 3000
  }
})
```

## 🔧 Desenvolvimento Local

### **Instalação**
```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/alternative-dialogue.git
cd alternative-dialogue

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com sua GEMINI_API_KEY

# Executar em desenvolvimento
npm run dev
```

### **Comandos Úteis**
```bash
npm run dev      # Desenvolvimento (localhost:5173)
npm run build    # Build de produção
npm run preview  # Testar build localmente
npm run deploy   # Build + Preview
```

## 🌐 URLs e Endpoints

### **Produção (Render)**
- **App Principal**: `https://seu-app.onrender.com`
- **Health Check**: `https://seu-app.onrender.com/`

### **Desenvolvimento**
- **Local**: `http://localhost:5173`
- **Network**: `http://SEU_IP:5173`

## 📊 Monitoramento e Logs

### **Render Dashboard**
- **Build Logs**: Veja progresso do deploy
- **Application Logs**: Debug de runtime
- **Metrics**: CPU, Memória, Requests

### **Debug Local**
```bash
# Ativar logs detalhados
export DEBUG=genai:*
npm run dev

# Verificar build
npm run build
npm run preview
```

## 🔒 Segurança e Variáveis

### **Variáveis de Ambiente Obrigatórias**
```env
GEMINI_API_KEY=sk-...  # Chave da API Gemini (obrigatória)
```

### **Variáveis Opcionais**
```env
PORT=3000              # Porta do servidor (auto no Render)
NODE_ENV=production    # Ambiente (auto no Render)
```

### **Segurança da API Key**
- ✅ **Nunca** commite a chave no código
- ✅ Use **variáveis de ambiente**
- ✅ Gere uma chave **específica** para produção
- ✅ **Monitore** o uso da API

## 🚨 Troubleshooting

### **Problemas Comuns**

#### ❌ **Deploy falha no Render**
```bash
# Verificar logs
# No Render Dashboard → Events → Build Logs

# Soluções comuns:
1. Verificar GEMINI_API_KEY configurada
2. Confirmar Node.js version no package.json
3. Verificar comandos de build corretos
```

#### ❌ **Aplicação não carrega**
```bash
# Verificar:
1. URL está correta (https://seu-app.onrender.com)
2. GEMINI_API_KEY está configurada
3. Não há erros no Application Logs
```

#### ❌ **Microfone não funciona**
```bash
# Soluções:
1. Usar HTTPS (obrigatório para microfone)
2. Permitir acesso ao microfone no browser
3. Testar em navegadores diferentes
```

#### ❌ **API Gemini não responde**
```bash
# Verificar:
1. Chave da API está correta
2. Quota da API não foi excedida
3. Região suportada
```

## 📈 Otimizações de Performance

### **Build Optimization**
```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          genai: ['@google/genai']
        }
      }
    }
  }
})
```

### **Render Optimizations**
- **Auto-deploy** no push para main
- **Build cache** para deploys mais rápidos
- **CDN global** para assets estáticos

## 🔄 CI/CD Automático

### **GitHub Actions** (Opcional)
```yaml
# .github/workflows/deploy.yml
name: Deploy to Render
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
```

## 📱 Recursos da Aplicação

### **Interface Moderna**
- 🎨 Design responsivo
- 🌙 Suporte a temas
- 📱 Mobile-friendly
- ⌨️ Atalhos de teclado

### **Funcionalidades Avançadas**
- 🎙️ Áudio em tempo real
- 📝 Transcrição ao vivo
- 🔧 Sistema de ferramentas modular
- 📊 Export de conversas
- 🔄 Reset de sessão

## 🤝 Contribuindo

### **Como Contribuir**
1. **Fork** o projeto
2. **Crie** uma branch (`git checkout -b feature/nova-feature`)
3. **Commite** (`git commit -m 'Adiciona nova feature'`)
4. **Push** (`git push origin feature/nova-feature`)
5. **Abra** um Pull Request

### **Desenvolvimento**
```bash
# Setup do ambiente
git clone https://github.com/SEU_USUARIO/alternative-dialogue.git
cd alternative-dialogue
npm install
npm run dev

# Executar testes (quando disponível)
npm test

# Build local
npm run build
```

## 📄 Licença

Este projeto é licenciado sob **Apache License 2.0** - veja [LICENSE.md](LICENSE.md) para detalhes.

## 🙏 Créditos

- **Google AI** - API Gemini Live
- **Render** - Plataforma de deploy
- **React Team** - Framework
- **Vite** - Build tool

---

## 🔗 Links Importantes

- 🌟 **[Live Demo](https://alternative-dialogue.onrender.com)**
- 📚 **[Documentação Gemini](https://ai.google.dev/docs)**
- 🚀 **[Render Docs](https://render.com/docs)**
- 💬 **[Issues GitHub](https://github.com/SEU_USUARIO/alternative-dialogue/issues)**

---

**🎉 Pronto para usar! Deploy em minutos, conversa por voz em tempo real! 🎙️✨**

> 💡 **Dica**: Após o deploy, teste primeiro a conexão e depois experimente diferentes prompts do sistema para personalizar sua IA!