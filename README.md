# Java Legacy Refactor 🔄

Uma ferramenta inteligente para refatoração automática de código Java legado usando Inteligência Artificial. Transforma código Java de versões antigas (6, 7, 8) para versões modernas (11, 17, 21) aplicando as melhores práticas e recursos das versões mais recentes.

## 🚀 Características

- **Refatoração Inteligente**: Utiliza OpenAI GPT-4 para análise e transformação de código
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
- **Logging Completo**: Sistema de logs detalhado com arquivo de log
- **Tratamento de Erros**: Recuperação automática e backup em caso de falhas
- **Rate Limiting**: Controle de taxa para evitar sobrecarga da API

## 📋 Pré-requisitos

- **Python 3.8+**
- **OpenAI API Key** (GPT-4 recomendado)
- **Projeto Java** para refatoração

## 🛠️ Instalação

1. **Clone o repositório**:
```bash
git clone <repository-url>
cd java-legacy-refactor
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
Crie um arquivo `.env` na raiz do projeto:
```env
OPENAI_API_KEY=sua_chave_api_aqui
```

**Ou use o arquivo de exemplo:**
```bash
cp env.example .env
# Edite o arquivo .env com sua API key
```

## 🎯 Como Usar

### Sintaxe Básica

```bash
python main.py <caminho_projeto> <versao_origem> <versao_destino> [caminho_saida] [opcoes]
```

### Exemplos de Uso

#### 1. Modo Copy (Recomendado para testes)
```bash
# Refatora de Java 6 para Java 8, criando cópia em output/
python main.py meu-projeto 6 8 output

# Refatora de Java 8 para Java 11
python main.py projeto-legado 8 11 output-refatorado

# Refatora de Java 17 para Java 21 (última versão)
python main.py projeto 17 21 output-java21

# Com API key personalizada
python main.py projeto 7 17 output --api-key sk-...
```

#### 2. Modo In-Place (Modifica arquivos originais)
```bash
# ⚠️ ATENÇÃO: Modifica os arquivos originais!
python main.py meu-projeto 6 8 --mode in-place

# Refatoração completa para Java 21
python main.py projeto 8 21 --mode in-place

# Com API key personalizada
python main.py projeto 8 11 --mode in-place --api-key sk-...
```

### Parâmetros

- `project_path`: Caminho para o projeto Java
- `from_version`: Versão de origem (6, 7, 8, 11, 17, 21)
- `to_version`: Versão de destino (deve ser maior que a origem)
- `output_path`: Caminho de saída (obrigatório no modo copy)
- `--api-key`: OpenAI API key (opcional se configurada no .env)
- `--mode`: Modo de operação (`copy` ou `in-place`, padrão: `copy`)

## 🔧 Configuração Avançada

### Variáveis de Ambiente

Crie um arquivo `.env` para configurações personalizadas:

```env
# OpenAI Configuration
OPENAI_API_KEY=sua_chave_api_aqui
OPENAI_MODEL=gpt-4-1106-preview
OPENAI_TEMPERATURE=0.1
OPENAI_MAX_TOKENS=4000

# Retry Configuration
MAX_RETRIES=3
RETRY_DELAY_MS=2000
RATE_LIMIT_MS=1000

# Request Timeout
REQUEST_TIMEOUT=60
```

### Configurações Recomendadas

| Configuração | Valor | Descrição |
|--------------|-------|-----------|
| `OPENAI_MODEL` | `gpt-4-1106-preview` | Modelo mais avançado para refatoração |
| `OPENAI_TEMPERATURE` | `0.1` | Baixa temperatura para resultados consistentes |
| `RATE_LIMIT_MS` | `1000` | 1 segundo entre requisições |
| `MAX_RETRIES` | `3` | Tentativas em caso de erro |



## 📁 Estrutura do Projeto

```
java-legacy-refactor/
├── main.py                          # Ponto de entrada principal
├── requirements.txt                 # Dependências Python
├── env.example                      # Exemplo de configuração
├── .env                            # Configurações (criar)
├── ai/                             # Serviços de IA
│   ├── openai_service.py          # Integração com OpenAI
│   └── __init__.py
├── core/                           # Lógica principal
│   ├── refactoring_engine.py      # Motor de refatoração (copy mode)
│   ├── in_place_refactoring_engine.py  # Motor in-place
│   ├── project_analyzer.py        # Análise de projetos
│   └── version_manager.py         # Gerenciamento de versões
├── config/                         # Configurações
│   └── settings.py                # Configurações da aplicação
├── utils/                          # Utilitários
│   ├── file_utils.py              # Operações de arquivo
│   ├── logger.py                  # Sistema de logging
│   └── __init__.py
├── test-project/                   # Projeto de exemplo
│   ├── LegacyExample.java         # Código legado de exemplo
│   ├── Test.java                  # Teste simples
│   └── Resources.java             # Exemplo de classe CDI
└── venv/                          # Ambiente virtual (criar)
```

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

### Logs e Debug

- **Log File**: `refactoring.log` contém detalhes completos
- **Verbose Mode**: Configure `logging.INFO` para mais detalhes
- **API Errors**: Verifique a chave da API e limites de uso


## 📈 Estatísticas de Uso

### Casos de Uso
- ✅ **Migração de projetos legados** para versões modernas
- ✅ **Atualização incremental** de código Java
- ✅ **Aplicação de features modernas** (lambdas, streams, etc.)
- ✅ **Padronização de código** em projetos grandes