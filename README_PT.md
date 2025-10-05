# Alternative Dialogue 🎙️

Uma aplicação web avançada para conversas por voz em tempo real com IA usando a **API Gemini Live** do Google. Este sandbox interativo permite experimentar com streaming de áudio nativo e chamadas de função personalizáveis.

![Demo](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

## 🚀 Características Principais

- **🎤 Conversa por Voz em Tempo Real** - Fale naturalmente com a IA
- **⚙️ Chamadas de Função Inteligentes** - IA pode executar ações específicas
- **🎵 Áudio Nativo de Alta Qualidade** - Processamento de áudio avançado
- **📝 Transcrição Ao Vivo** - Veja o que está sendo dito em tempo real
- **🛠️ Sistema Modular de Ferramentas** - Adicione suas próprias funções
- **🎨 Interface Moderna e Responsiva** - Design clean e intuitivo

## 🏗️ Arquitetura

```mermaid
graph TD
    A[Interface React] --> B[LiveAPI Context]
    B --> C[GenAI Live Client]
    C --> D[Gemini API]
    
    E[Audio Recorder] --> F[Audio Worklets]
    F --> G[PCM16 Processing]
    G --> C
    
    C --> H[Audio Streamer]
    H --> I[Speakers]
    
    J[Function Calls] --> K[Tool System]
    K --> L[Customer Support | Personal Assistant | Navigation]
```

## 📦 Instalação e Configuração

### Pré-requisitos
- **Node.js** (versão 16 ou superior)
- **Chave da API Gemini** do Google

### Passos de Instalação

1. **Clone o repositório**
   ```bash
   git clone <seu-repositorio>
   cd alternative-dialogue
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure a chave da API**
   
   Crie um arquivo `.env.local` na raiz do projeto:
   ```env
   GEMINI_API_KEY=sua_chave_api_gemini_aqui
   ```
   
   > 💡 **Como obter a chave**: Visite [Google AI Studio](https://aistudio.google.com/app/apikey) para gerar sua chave da API

4. **Execute a aplicação**
   ```bash
   npm run dev
   ```

5. **Acesse no navegador**
   ```
   http://localhost:5173
   ```

## 🎯 Como Usar

### 1. **Iniciando uma Conversa**
- Clique no botão **▶️ Play** para conectar
- Permita acesso ao microfone quando solicitado
- Fale naturalmente - a IA irá responder por voz

### 2. **Configurando o Sistema**
- Clique no ícone **⚙️** no canto superior direito
- Personalize:
  - **Prompt do Sistema** - Define a personalidade da IA
  - **Modelo** - Selecione o modelo Gemini
  - **Voz** - Escolha entre 33 vozes diferentes

### 3. **Gerenciando Ferramentas**
- Na sidebar, ative/desative ferramentas específicas
- Adicione novas funções clicando em **"Add function call"**
- Edite ferramentas existentes com o ícone **✏️**

## 🛠️ Templates de Ferramentas

### 🏪 **Customer Support**
Ferramentas para atendimento ao cliente:
- `start_return` - Iniciar processo de devolução
- `get_order_status` - Verificar status de pedidos
- `speak_to_representative` - Escalar para atendente humano

### 👤 **Personal Assistant**
Ferramentas de assistente pessoal:
- `create_calendar_event` - Criar eventos no calendário
- `send_email` - Enviar emails
- `set_reminder` - Definir lembretes

### 🗺️ **Navigation System**
Ferramentas de navegação:
- `find_route` - Encontrar rotas
- `find_nearby_places` - Buscar lugares próximos
- `get_traffic_info` - Informações de trânsito

## 🔧 Tecnologias Utilizadas

### Frontend
- **React 19** + **TypeScript** - Interface moderna e tipada
- **Vite** - Build tool ultrarrápido
- **Zustand** - Gerenciamento de estado simples e eficiente

### Áudio e IA
- **@google/genai** - SDK oficial da API Gemini
- **Web Audio API** - Processamento de áudio nativo
- **Audio Worklets** - Processamento em thread separado

### Utilitários
- **EventEmitter3** - Sistema de eventos
- **Lodash** - Utilitários JavaScript
- **ClassNames** - Gerenciamento de classes CSS

## 📁 Estrutura do Projeto

```
alternative-dialogue/
├── components/
│   ├── console/
│   │   └── control-tray/         # Controles de áudio
│   ├── demo/
│   │   ├── streaming-console/    # Interface principal
│   │   ├── welcome-screen/       # Tela de boas-vindas
│   │   └── popup/               # Modais e popups
│   ├── Header.tsx               # Cabeçalho da aplicação
│   └── Sidebar.tsx              # Configurações e ferramentas
├── contexts/
│   └── LiveAPIContext.tsx       # Context da API Live
├── hooks/
│   └── media/
│       └── use-live-api.ts      # Hook principal da API
├── lib/
│   ├── tools/                   # Definições de ferramentas
│   ├── worklets/               # Audio worklets
│   ├── genai-live-client.ts    # Cliente da API Gemini
│   ├── audio-recorder.ts       # Gravação de áudio
│   ├── audio-streamer.ts       # Reprodução de áudio
│   └── state.ts                # Gerenciamento de estado
└── App.tsx                     # Componente principal
```

## 🎨 Personalização

### Adicionando Novas Ferramentas

1. **Via Interface**
   - Abra a sidebar de configurações
   - Clique em "Add function call"
   - Configure nome, descrição e parâmetros
   - Salve e ative a ferramenta

2. **Via Código**
   ```typescript
   // Em lib/tools/seu-template.ts
   export const minhasFerramentas: FunctionCall[] = [
     {
       name: 'minha_funcao',
       description: 'Descrição da função',
       parameters: {
         type: 'OBJECT',
         properties: {
           parametro: {
             type: 'STRING',
             description: 'Descrição do parâmetro'
           }
         },
         required: ['parametro']
       },
       isEnabled: true,
       scheduling: FunctionResponseScheduling.INTERRUPT
     }
   ];
   ```

### Personalizando Vozes

Escolha entre 33 vozes disponíveis:
- **Vozes Principais**: Zephyr, Puck, Charon, Luna, Nova
- **Vozes Temáticas**: Kore, Fenrir, Leda, Orus, Aoede
- **E muito mais**...

## 📊 Recursos Avançados

### **Transcrição em Tempo Real**
- Veja sua fala sendo transcrita ao vivo
- Acompanhe as respostas da IA sendo geradas
- Estados intermediários mostram o progresso

### **Análise de Volume**
- Feedback visual do volume do microfone
- Detecção automática de fala
- Controle de mute/unmute intuitivo

### **Export de Logs**
- Exporte conversas completas em JSON
- Inclui configurações e metadados
- Útil para análise e debugging

### **Sistema de Interrupção**
- IA pode interromper para executar funções
- Agendamento inteligente de respostas
- Feedback visual das chamadas de função

## 🔒 Segurança e Privacidade

- **Chave da API** armazenada localmente
- **Áudio** processado em tempo real (não armazenado)
- **Conversas** mantidas apenas na sessão atual
- **Função de reset** para limpar dados

## 🐛 Troubleshooting

### Problemas Comuns

**❌ Microfone não funciona**
- Verifique permissões do navegador
- Teste em `chrome://settings/content/microphone`
- Use HTTPS em produção

**❌ Conexão falha**
- Verifique sua chave da API Gemini
- Confirme conexão com internet estável
- Teste a chave no [AI Studio](https://aistudio.google.com/)

**❌ Áudio não reproduz**
- Verifique volume do sistema
- Teste em diferentes navegadores
- Verifique configurações de áudio do SO

### Logs e Debugging

```typescript
// Ativar logs detalhados no console
localStorage.setItem('debug', 'genai:*');
```

## 🤝 Contribuindo

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

## 📝 Scripts Disponíveis

```bash
npm run dev      # Executa em modo desenvolvimento
npm run build    # Gera build de produção
npm run preview  # Preview do build de produção
```

## 📄 Licença

Este projeto está licenciado sob a **Apache License 2.0** - veja o arquivo [LICENSE.md](LICENSE.md) para detalhes.

## 🙏 Agradecimentos

- **Google AI** pela API Gemini Live
- **Comunidade React** pelas ferramentas incríveis
- **Contribuidores** que ajudam a melhorar o projeto

---

## 🔗 Links Úteis

- [📚 Documentação da API Gemini](https://ai.google.dev/docs)
- [🎨 Google AI Studio](https://aistudio.google.com/)
- [⚛️ Documentação do React](https://react.dev/)
- [🔧 Vite Documentation](https://vitejs.dev/)

---

**Feito com ❤️ usando React e Gemini AI**

> 💡 **Dica**: Experimente diferentes prompts do sistema para criar personalidades únicas da IA!
