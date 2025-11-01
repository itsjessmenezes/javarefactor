# Changelog - Java Legacy Refactor

## [2.0.0] - 2025-11-01

### 🎉 Mudanças Principais

#### Arquitetura Completa Frontend + Backend
- **Frontend React** separado do backend
- **API REST** com Flask para comunicação
- Interface web substitui o uso via terminal

#### Interface Conversacional
- **Chat interativo** guiado pela IA
- Fluxo de conversa natural:
  1. IA pergunta o caminho do projeto
  2. IA pede as versões (formato: "de X para Y")
  3. IA confirma e inicia a refatoração
- Mensagens limpas apenas entre usuário e assistente
- Progresso em tempo real no chat

#### Estrutura Reorganizada
```
java-legacy-refactor/
├── backend/           # API Flask + lógica Python
│   ├── app.py        # API REST principal
│   ├── main.py       # CLI (mantido para compatibilidade)
│   ├── ai/           # Serviços OpenAI
│   ├── core/         # Motores de refatoração
│   ├── config/       # Configurações
│   └── utils/        # Utilitários
├── frontend/         # React App
│   ├── src/
│   │   ├── App.js           # Componente principal
│   │   ├── components/      # Componentes React
│   │   ├── services/        # Cliente API
│   │   └── styles/          # CSS
│   └── public/
└── README.md         # Documentação atualizada
```

### ✨ Novos Recursos

#### Backend
- API Flask com endpoints REST:
  - `/api/health` - Health check
  - `/api/project/analyze` - Analisa projeto
  - `/api/refactor/validate` - Valida versões
  - `/api/refactor/start` - Inicia refatoração
  - `/api/refactor/status/<id>` - Status em tempo real
  - `/api/versions` - Versões suportadas
- CORS configurado para o frontend
- Threading para refatoração assíncrona
- Polling de status em tempo real

#### Frontend
- Interface moderna com tema dark (VS Code-like)
- 3 painéis: Código original | Código refatorado | Chat
- Chat conversacional com a IA
- Input de texto simples para mensagens
- Detecção inteligente de padrões (ex: "de 8 para 11")
- Confirmação antes de iniciar refatoração
- Feedback visual do progresso

#### Scripts e Documentação
- `start.sh` - Inicia frontend + backend automaticamente
- `stop.sh` - Para todos os serviços
- `QUICKSTART.md` - Guia de início rápido
- `CHANGELOG.md` - Este arquivo
- `.gitignore` atualizado
- README completo com exemplos

### 🔧 Melhorias

- Separação clara de responsabilidades (frontend/backend)
- Experiência do usuário muito melhorada
- Interface moderna e profissional
- Chat mais natural e intuitivo
- Documentação expandida
- Configuração mais simples

### 🐛 Correções

- Validação de caminho de saída automática
- Melhor tratamento de erros
- Mensagens de erro mais claras
- Compatibilidade com CLI mantida

### 🗑️ Removido

- Formulários complexos no chat
- Checkboxes de status
- Barras de progresso visuais (substituídas por texto)
- Campos de configuração no chat (substituídos por conversa)

### 📝 Notas de Migração

#### De v1.x para v2.0

**Usuários da CLI:**
A CLI ainda funciona! Use `backend/main.py` da mesma forma:
```bash
cd backend
python main.py <projeto> <from> <to> [output]
```

**Novos Usuários:**
Use a interface web:
```bash
./start.sh
# Acesse http://localhost:3000
```

**Configuração:**
Mova seu arquivo `.env` para `backend/.env`

### 🎯 Roadmap Futuro

- [ ] Upload de projeto via interface
- [ ] Download de arquivos refatorados via interface
- [ ] Visualização diff lado a lado real-time
- [ ] Histórico de refatorações
- [ ] Suporte a múltiplos projetos
- [ ] Autenticação de usuários
- [ ] Temas personalizáveis

---

## [1.0.0] - 2024-XX-XX

### Versão Inicial
- CLI Python para refatoração de código Java
- Integração com OpenAI GPT-4
- Suporte a versões Java 6-21
- Modo copy e in-place
- Sistema de logging

