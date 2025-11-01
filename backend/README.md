# Backend - Java Legacy Refactor

API Flask para refatoração de código Java legado usando IA.

## Instalação

```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
```

## Configuração

Crie um arquivo `.env`:
```env
OPENAI_API_KEY=sua_chave_api_aqui
OPENAI_MODEL=gpt-4-1106-preview
OPENAI_TEMPERATURE=0.1
OPENAI_MAX_TOKENS=4000
MAX_RETRIES=3
RETRY_DELAY_MS=2000
RATE_LIMIT_MS=1000
REQUEST_TIMEOUT=60
PORT=5000
```

## Execução

### Modo API (Web)
```bash
python app.py
```

### Modo CLI (Terminal)
```bash
python main.py <caminho_projeto> <versao_origem> <versao_destino> [caminho_saida]
```

