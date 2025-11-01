# 🚨 Solução Rápida - Erro de Conexão com API

Se você está vendo a mensagem **"Erro ao conectar com a API. Verifique se o backend está rodando"**, siga estes passos:

## ✅ Solução em 3 Passos

### 1️⃣ Execute o script de verificação

```bash
./check.sh
```

Este script vai verificar tudo e instalar o que estiver faltando.

### 2️⃣ Configure a API Key

**a) Crie o arquivo de configuração:**
```bash
cd backend
cp env.example .env
```

**b) Edite o arquivo `.env`:**
```bash
nano .env
# ou use seu editor favorito
```

**c) Adicione sua chave da OpenAI:**
```env
OPENAI_API_KEY=sk-sua-chave-aqui
```

💡 **Como obter uma chave?**
- Acesse: https://platform.openai.com/api-keys
- Faça login
- Crie uma nova chave
- Copie e cole no arquivo `.env`

### 3️⃣ Inicie a aplicação

```bash
cd ..
./start.sh
```

## 🎯 Teste Manual (se o script não funcionar)

### Passo 1: Inicie o backend

**Terminal 1:**
```bash
cd backend

# Crie o ambiente virtual (primeira vez)
python3 -m venv venv

# Ative o ambiente virtual
source venv/bin/activate  # Linux/Mac
# ou venv\Scripts\activate no Windows

# Instale as dependências
pip install -r requirements.txt

# Inicie o servidor
python app.py
```

**Você deve ver:**
```
🚀 Backend iniciando na porta 5001
📡 API disponível em: http://localhost:5001/api
 * Running on http://127.0.0.1:5001
 * Running on http://localhost:5001
```

**⚠️ Nota:** Usamos a porta **5001** porque a porta 5000 é ocupada pelo AirPlay no macOS.

### Passo 2: Teste o backend

**Terminal 2:**
```bash
curl http://localhost:5001/api/health
```

**Resposta esperada:**
```json
{"status":"ok","message":"Java Legacy Refactor API está funcionando"}
```

### Passo 3: Inicie o frontend

**Terminal 3:**
```bash
cd frontend

# Instale as dependências (primeira vez)
npm install

# Inicie o frontend
npm start
```

O navegador deve abrir automaticamente em http://localhost:3000

## ❓ Ainda com problemas?

### Erro: "ModuleNotFoundError" no backend

```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

### Erro: "ENOENT" no frontend

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Erro: "Port 5001 is already in use"

**Opção 1 - Matar o processo:**

**Linux/Mac:**
```bash
lsof -ti:5001 | xargs kill -9
```

**Windows:**
```bash
netstat -ano | findstr :5001
taskkill /PID <número_do_PID> /F
```

**Opção 2 - Usar outra porta:**

Edite `backend/.env`:
```env
PORT=8000
```

**⚠️ Porta 5000 no macOS:** O AirPlay usa a porta 5000. Por isso usamos 5001 por padrão.
Veja: [FIX_PORTA.md](FIX_PORTA.md)

### Erro: "API key da OpenAI é necessária"

1. Verifique se o arquivo `backend/.env` existe
2. Verifique se tem a linha: `OPENAI_API_KEY=sk-...`
3. Verifique se a chave é válida

## 📖 Mais Ajuda

- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Guia completo de problemas
- [TEST_BACKEND.md](TEST_BACKEND.md) - Como testar o backend
- [QUICKSTART.md](QUICKSTART.md) - Guia de início rápido

## 🆘 Checklist Rápido

- [ ] Python 3.8+ instalado? (`python3 --version`)
- [ ] Node.js 16+ instalado? (`node --version`)
- [ ] Ambiente virtual criado? (`backend/venv/`)
- [ ] Dependências instaladas? (`pip install -r backend/requirements.txt`)
- [ ] Arquivo `.env` criado? (`backend/.env`)
- [ ] API Key configurada? (linha `OPENAI_API_KEY=sk-...`)
- [ ] Backend rodando? (Terminal mostrando "Running on http://localhost:5001")
- [ ] Porta 5001 acessível? (`curl http://localhost:5001/api/health`)

Se todos os itens estiverem ✅, o frontend deve conectar automaticamente!

