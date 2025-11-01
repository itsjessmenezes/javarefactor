# Java Legacy Refactor 🔄

Uma ferramenta inteligente para refatoração automática de código Java legado usando Inteligência Artificial. Transforma código Java de versões antigas (6, 7, 8) para versões modernas (11, 17, 21) aplicando as melhores práticas e recursos das versões mais recentes.

## 🚀 Características

- **Refatoração Inteligente**: Utiliza OpenAI GPT-4 para análise e transformação de código
- **Interface Web Moderna**: Frontend React com interface de chat intuitiva
- **API RESTful**: Backend Flask com endpoints para refatoração
- **Múltiplas Versões**: Suporte para migração entre Java 6, 7, 8, 11, 17 e 21
- **Dois Modos de Operação**:
  - **Copy Mode**: Cria uma cópia refatorada do projeto
  - **In-Place Mode**: Modifica os arquivos originais com backup automático
- **Features Modernas**: Aplica automaticamente recursos como:
  - **Java 7**: try-with-resources, diamond operator, strings in switch
  - **Java 8**: lambdas, streams, Optional, method references
  - **Java 11**: HTTP client, var keyword, string methods
  - **Java 17**: sealed classes, pattern matching, records, text blocks
  - **Java 21**: virtual threads, string templates, sequenced collections
- **Progresso em Tempo Real**: Acompanhe o progresso da refatoração via interface web
- **Logging Completo**: Sistema de logs detalhado com arquivo de log
- **Tratamento de Erros**: Recuperação automática e backup em caso de falhas
- **Rate Limiting**: Controle de taxa para evitar sobrecarga da API

## 📁 Estrutura do Projeto

```
java-legacy-refactor/
├── backend/                    # Backend Python/Flask
│   ├── app.py                 # API Flask principal
│   ├── main.py                # CLI (modo terminal - legado)
│   ├── requirements.txt       # Dependências Python
│   ├── env.example            # Exemplo de configuração
│   ├── ai/                    # Serviços de IA
│   ├── core/                  # Lógica principal
│   ├── config/                # Configurações
│   └── utils/                 # Utilitários
├── frontend/                  # Frontend React
│   ├── src/
│   │   ├── App.js             # Componente principal
│   │   ├── components/        # Componentes React
│   │   ├── services/          # Serviços API
│   │   └── styles/            # Estilos CSS
│   ├── public/                # Arquivos públicos
│   └── package.json           # Dependências Node.js
└── README.md                  # Este arquivo
```

## 📋 Pré-requisitos

### Backend
- **Python 3.8+**
- **OpenAI API Key** (GPT-4 recomendado)

### Frontend
- **Node.js 16+** e **npm**

## ⚠️ Problemas com "Erro ao conectar com a API"?

**Veja a solução rápida:** [SOLUCAO_RAPIDA.md](SOLUCAO_RAPIDA.md)

**Ou execute:**
```bash
./check.sh  # Verifica e instala tudo automaticamente
```

## 🛠️ Instalação

### 1. Backend

1. **Entre na pasta backend**:
```bash
cd backend
```

2. **Crie um ambiente virtual**:
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate     # Windows
```

3. **Instale as dependências**:
```bash
pip install -r requirements.txt
```

4. **Configure a API Key**:
Crie um arquivo `.env` na pasta `backend/`:
```env
OPENAI_API_KEY=sua_chave_api_aqui
OPENAI_MODEL=gpt-4-1106-preview
OPENAI_TEMPERATURE=0.1
OPENAI_MAX_TOKENS=4000
```

**Ou use o arquivo de exemplo:**
```bash
cp env.example .env
# Edite o arquivo .env com sua API key
```

5. **Execute o servidor**:
```bash
python app.py
```

O servidor estará rodando em `http://localhost:5000`

### 2. Frontend

1. **Entre na pasta frontend**:
```bash
cd frontend
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Configure a URL da API** (opcional):
Crie um arquivo `.env` na pasta `frontend/`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. **Execute o frontend**:
```bash
npm start
```

O frontend estará rodando em `http://localhost:3000`

## 🎯 Como Usar

### Interface Web (Recomendado)

1. **Inicie o backend**:
```bash
cd backend
source venv/bin/activate  # Linux/Mac
python app.py
```

2. **Inicie o frontend** (em outro terminal):
```bash
cd frontend
npm start
```

3. **Acesse o navegador**:
Abra `http://localhost:3000` no seu navegador

4. **Use a interface**:
   - Informe o caminho do projeto Java
   - Selecione a versão de origem e destino
   - (Opcional) Configure o caminho de saída e API Key
   - Clique em "Iniciar Refatoração"
   - Acompanhe o progresso em tempo real

### Modo CLI (Terminal)

Ainda é possível usar via terminal:

```bash
cd backend
source venv/bin/activate
python main.py <caminho_projeto> <versao_origem> <versao_destino> [caminho_saida] [opcoes]
```

**Exemplos:**
```bash
# Refatora de Java 6 para Java 8, criando cópia em output/
python main.py meu-projeto 6 8 output

# Refatora de Java 8 para Java 11
python main.py projeto-legado 8 11 output-refatorado

# Modo in-place (modifica arquivos originais)
python main.py meu-projeto 6 8 --mode in-place
```

## 🔧 API Endpoints

### `GET /api/health`
Verifica se a API está funcionando.

### `POST /api/project/analyze`
Analisa um projeto e retorna os arquivos Java encontrados.

**Body:**
```json
{
  "project_path": "/caminho/do/projeto"
}
```

### `POST /api/refactor/validate`
Valida os parâmetros de refatoração.

**Body:**
```json
{
  "from_version": 6,
  "to_version": 11
}
```

### `POST /api/refactor/start`
Inicia uma refatoração.

**Body:**
```json
{
  "project_path": "/caminho/do/projeto",
  "from_version": 6,
  "to_version": 11,
  "output_path": "/caminho/de/saida",
  "api_key": "sk-...",
  "mode": "copy"
}
```

**Response:**
```json
{
  "success": true,
  "refactor_id": "uuid-here",
  "message": "Refatoração iniciada"
}
```

### `GET /api/refactor/status/<refactor_id>`
Obtém o status de uma refatoração em andamento.

### `GET /api/versions`
Retorna as versões Java suportadas.

## 📊 Features por Versão

| Versão | Features Principais |
|--------|-------------------|
| **Java 7** | try-with-resources, diamond operator, strings in switch, binary literals |
| **Java 8** | lambdas, streams, Optional, method references, default methods |
| **Java 9** | modules, private interface methods, try-with-resources enhancement |
| **Java 10** | var keyword, garbage collector interface |
| **Java 11** | HTTP client, local variable syntax lambda, string methods |
| **Java 17** | sealed classes, pattern matching, records, text blocks |
| **Java 21** | virtual threads, string templates, sequenced collections |

## 🔄 Processo de Refatoração

### 1. Análise do Projeto
- Escaneia recursivamente todos os arquivos `.java`
- Identifica a estrutura do projeto
- Prepara os arquivos para processamento

### 2. Processamento por IA
- Para cada arquivo Java:
  - Envia o código para OpenAI GPT-4
  - Solicita refatoração específica para a versão alvo
  - Aplica as features modernas disponíveis

### 3. Aplicação das Mudanças
- **Copy Mode**: Salva arquivos refatorados em nova pasta
- **In-Place Mode**: Modifica arquivos originais com backup

### 4. Tratamento de Erros
- Logs detalhados de cada operação
- Backup automático em caso de falha
- Recuperação de arquivos originais se necessário

## 📈 Casos de Uso

- ✅ **Migração de projetos legados** para versões modernas
- ✅ **Atualização incremental** de código Java
- ✅ **Aplicação de features modernas** (lambdas, streams, etc.)
- ✅ **Padronização de código** em projetos grandes

## 🐛 Troubleshooting

### Backend não conecta
- Verifique se o servidor está rodando em `http://localhost:5000`
- Verifique se a porta não está em uso
- Verifique os logs no console

### Frontend não encontra API
- Verifique a variável `REACT_APP_API_URL` no `.env`
- Certifique-se de que o backend está rodando
- Verifique o CORS no backend (já configurado)

### Erro de API Key
- Verifique se o arquivo `.env` está na pasta `backend/`
- Verifique se a chave está correta
- Verifique os limites de uso da OpenAI

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, abra uma issue ou pull request.
