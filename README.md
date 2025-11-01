# ☕ Java Legacy Refactor

<p align="center">
  <img src="https://img.shields.io/badge/Java-8%20|%2011%20|%2017%20|%2021-orange?style=for-the-badge&logo=java" alt="Java Versions">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Python-3.8+-3776AB?style=for-the-badge&logo=python" alt="Python">
  <img src="https://img.shields.io/badge/OpenAI-GPT--4-412991?style=for-the-badge&logo=openai" alt="OpenAI">
</p>

**IDE moderna com IA para refatoração automática de código Java legado.** Migre projetos Java antigos para versões modernas usando inteligência artificial, com visualização em tempo real das alterações.

<p align="center">
  <img src="https://img.shields.io/badge/Status-Produção-success?style=flat-square" alt="Status">
  <img src="https://img.shields.io/badge/Versão-2.0-blue?style=flat-square" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License">
</p>

---

## 🎯 O Que Faz

Refatora automaticamente código Java de versões antigas (6, 7, 8) para versões modernas (11, 17, 21) aplicando:

- ✨ **Lambdas e Streams** (Java 8+)
- 🔄 **Try-with-resources** (Java 7+)
- 💎 **Records e Pattern Matching** (Java 17+)
- 🚀 **Virtual Threads** (Java 21+)
- 📝 **Type Inference (var)** (Java 11+)
- 🎯 E muito mais...

## 🖥️ Interface Moderna

```
┌──────────────┬─────────────────────┬─────────────────────┬───────────────┐
│ 📁 EXPLORER  │  📄 CÓDIGO ANTES   │  ✨ CÓDIGO DEPOIS  │   💬 CHAT     │
│              │     (Original)      │    (Refatorado)     │               │
│  📁 src      │                     │                     │  ⏸ Pausar    │
│   ├─ ✓ Main  │  List<String> l =  │  var l = List.of(); │  ⏹ Cancelar  │
│   ├─ ⏳ Svc   │    new ArrayList(); │                     │               │
│   └─ 📄 Util │        ↑            │        ↑            │  ██████░ 80%  │
│              │   (destacado)       │    (destacado)      │               │
└──────────────┴─────────────────────┴─────────────────────┴───────────────┘
```

### 🎨 Recursos da IDE

- **🗂️ Explorador de Arquivos**: Navegue pela estrutura do projeto em árvore
- **🔍 Diff Visual**: Veja exatamente o que foi alterado (antes/depois)
- **⏯️ Controles de Execução**: Pause, retome ou cancele a qualquer momento
- **📊 Progresso em Tempo Real**: Acompanhe o status de cada arquivo
- **💎 Design Moderno**: Interface GitHub Dark com ícones Phosphor

---

## 🚀 Início Rápido

### Pré-requisitos

- Python 3.8+
- Node.js 14+
- OpenAI API Key ([obtenha aqui](https://platform.openai.com/api-keys))

### 1️⃣ Clone o Repositório

```bash
git clone <repository-url>
cd java-legacy-refactor
```

### 2️⃣ Configuração Automática

```bash
./setup.sh
```

O script irá:
- ✅ Criar ambiente virtual Python
- ✅ Instalar dependências do backend
- ✅ Instalar dependências do frontend
- ✅ Criar arquivo `.env`

### 3️⃣ Configure a API Key

Edite o arquivo `backend/.env`:

```bash
OPENAI_API_KEY=sk-sua-chave-aqui
```

### 4️⃣ Inicie a Aplicação

```bash
./start.sh
```

Acesse: **http://localhost:3000**

---

## 📖 Como Usar

### Passo 1: Informe o Caminho do Projeto

```
🤖 Assistant: Olá! Me informe o caminho do projeto.
👤 Você: /path/to/seu/projeto-java
```

### Passo 2: Escolha as Versões

```
🤖 Assistant: Informe as versões de Java.
👤 Você: de 8 para 17
```

### Passo 3: Confirme

```
🤖 Assistant: ✓ Java 8 → Java 17
Features: var, try-with-resources, text blocks, records...
Deseja iniciar? (sim/não)
👤 Você: sim
```

### Passo 4: Acompanhe o Progresso

- 📁 Veja os arquivos sendo processados no Explorer
- 📄 Clique em arquivos processados para ver as alterações
- ⏸ Pause para revisar quando necessário
- ▶ Retome ou ⏹ Cancele conforme desejado

### Passo 5: Revise os Resultados

- ✅ Arquivos com check verde estão prontos
- 🔍 Compare o código original com o refatorado
- 📦 Encontre os arquivos em: `<projeto>_refactored/`

---

## 🛠️ Configuração Manual

### Backend

```bash
cd backend

# Criar ambiente virtual
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
.\venv\Scripts\activate   # Windows

# Instalar dependências
pip install -r requirements.txt

# Configurar .env
cp env.example .env
# Edite .env e adicione sua OPENAI_API_KEY

# Iniciar servidor
python app.py
```

**Backend rodando em:** http://localhost:5001

### Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar aplicação
npm start
```

**Frontend rodando em:** http://localhost:3000

---

## ⚙️ Configuração Avançada

### Variáveis de Ambiente

**Backend** (`backend/.env`):
```env
OPENAI_API_KEY=sk-sua-chave-aqui
OPENAI_MODEL=gpt-4
OPENAI_TEMPERATURE=0.3
OPENAI_MAX_TOKENS=2000
MAX_RETRIES=3
RATE_LIMIT_MS=1000
PORT=5001
```

**Frontend** (`.env`):
```env
REACT_APP_API_URL=http://localhost:5001/api
```

### Versões Java Suportadas

| Versão | Features Principais |
|--------|---------------------|
| **Java 7** | try-with-resources, diamond operator, strings in switch |
| **Java 8** | lambdas, streams, Optional, method references |
| **Java 11** | var keyword, HTTP client, string methods |
| **Java 17** | sealed classes, pattern matching, records, text blocks |
| **Java 21** | virtual threads, string templates, sequenced collections |

---

## 📁 Estrutura do Projeto

```
java-legacy-refactor/
├── backend/
│   ├── app.py                    # API Flask
│   ├── requirements.txt          # Dependências Python
│   ├── ai/
│   │   └── openai_service.py     # Integração OpenAI
│   ├── core/
│   │   ├── refactoring_engine.py # Motor de refatoração
│   │   ├── project_analyzer.py   # Análise de projetos
│   │   └── version_manager.py    # Gerenciador de versões
│   └── utils/
│       └── logger.py             # Sistema de logs
│
├── frontend/
│   ├── src/
│   │   ├── App.js                # Componente principal
│   │   ├── components/
│   │   │   ├── FileExplorer.js   # Explorador de arquivos
│   │   │   ├── DiffViewer.js     # Visualizador de diff
│   │   │   ├── ExecutionControls.js # Controles
│   │   │   └── ChatMessage.js    # Chat
│   │   ├── services/
│   │   │   └── api.js            # Cliente HTTP
│   │   └── styles/               # Estilos CSS
│   └── package.json
│
├── setup.sh                      # Setup automático
├── start.sh                      # Iniciar aplicação
└── README.md                     # Este arquivo
```

---

## 🎨 Recursos Visuais

### Explorador de Arquivos

```
📁 EXPLORER

📁 src
 ├─ 📁 main
 │  ├─ 📁 java
 │  │  ├─ 📄 Main.java     ✓   (Processado)
 │  │  ├─ 📄 Service.java  ⏳  (Processando)
 │  │  └─ 📄 Utils.java        (Pendente)
```

### Visualizador de Diff

Destaque automático de alterações:
- **🔴 Vermelho**: Código removido
- **🟢 Verde**: Código adicionado
- **⚪ Branco**: Código sem alteração

### Controles

```
[⏸ Pausar]  [⏹ Cancelar]
████████████████░░░░ 80%
```

---

## 🐛 Troubleshooting

### Porta já em uso

```bash
# Verificar processos
lsof -i :5001  # Backend
lsof -i :3000  # Frontend

# Matar processo
kill -9 <PID>
```

### Erro de API Key

```
❌ Erro: API key da OpenAI é necessária
```

**Solução**: Configure `OPENAI_API_KEY` no arquivo `backend/.env`

### Erro de conexão

```
❌ Erro ao conectar com a API
```

**Solução**: Verifique se o backend está rodando em http://localhost:5001

### Dependências não encontradas

**Backend:**
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

---

## 💡 Exemplos de Uso

### Exemplo 1: Java 8 → Java 11

**Antes:**
```java
List<String> items = new ArrayList<>();
items.add("a");
items.add("b");
```

**Depois:**
```java
var items = List.of("a", "b");
```

### Exemplo 2: Java 8 → Java 17

**Antes:**
```java
String text = "linha1\n" +
              "linha2\n" +
              "linha3";
```

**Depois:**
```java
String text = """
    linha1
    linha2
    linha3
    """;
```

### Exemplo 3: Java 11 → Java 21

**Antes:**
```java
new Thread(() -> {
    // tarefa demorada
}).start();
```

**Depois:**
```java
Thread.startVirtualThread(() -> {
    // tarefa demorada
});
```

---

## 🔒 Segurança

- ✅ API Key armazenada em arquivo `.env` (não commitado)
- ✅ Validação de paths de arquivo
- ✅ Rate limiting configurável
- ✅ CORS configurado apropriadamente
- ✅ Logs sanitizados

---

## 📊 Performance

- **Polling**: 1 segundo (ajustável)
- **Rate Limit**: 1000ms entre requisições (ajustável)
- **Threads**: Processamento assíncrono no backend
- **Cache**: Conteúdo de arquivos em memória durante execução

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto é parte do trabalho acadêmico FIAP.

---

## 🆘 Suporte

### Documentação Adicional

- **Funcionalidades Completas**: Veja `FEATURES.md`
- **Guia Visual**: Veja `INTERFACE_GUIDE.md`
- **Histórico de Mudanças**: Veja `CHANGELOG.md`

### Problemas Conhecidos

1. **Arquivos muito grandes**: Podem exceder o limite de tokens da OpenAI
2. **Projetos muito grandes**: Podem demorar (use pause/resume)
3. **Sintaxe complexa**: Pode precisar de revisão manual

### FAQ

**P: Quanto custa usar?**  
R: Depende do uso da API OpenAI. Cada arquivo consome tokens (~500-2000 tokens).

**P: Posso usar offline?**  
R: Não, requer conexão com a API da OpenAI.

**P: É seguro?**  
R: O código não é enviado para servidores externos além da OpenAI.

**P: Funciona com outros projetos?**  
R: Atualmente suporta apenas Java. Outras linguagens em desenvolvimento.

---

## 🎉 Créditos

Desenvolvido por **FIAP - Turma 2025**

### Tecnologias Utilizadas

- **Backend**: Python, Flask, OpenAI API
- **Frontend**: React, Phosphor Icons
- **Design**: GitHub Dark Theme
- **IA**: GPT-4 (OpenAI)

---

<p align="center">
  <strong>⭐ Se este projeto foi útil, considere dar uma estrela!</strong>
</p>

<p align="center">
  Feito com ❤️ para a comunidade Java
</p>
