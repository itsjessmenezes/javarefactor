# Troubleshooting - Java Legacy Refactor

## ❌ Erro: "Erro ao conectar com a API. Verifique se o backend está rodando"

Este erro significa que o frontend não consegue se conectar ao backend. Siga os passos abaixo:

### 1. Verifique se o backend está rodando

Abra um novo terminal e execute:

```bash
cd backend
source venv/bin/activate  # Linux/Mac
# ou venv\Scripts\activate no Windows
python app.py
```

**Você deve ver:**
```
 * Running on http://127.0.0.1:5000
 * Running on http://localhost:5000
```

Se aparecer um erro, vá para o passo 2.

### 2. Instale as dependências do backend

```bash
cd backend

# Crie o ambiente virtual (se não existir)
python3 -m venv venv

# Ative o ambiente virtual
source venv/bin/activate  # Linux/Mac
# ou venv\Scripts\activate no Windows

# Instale as dependências
pip install -r requirements.txt
```

### 3. Configure a API Key

O backend precisa de uma chave da OpenAI para funcionar. Crie o arquivo `.env` dentro da pasta `backend/`:

```bash
cd backend
cp env.example .env
```

Edite o arquivo `.env` e adicione sua chave:

```env
OPENAI_API_KEY=sua_chave_api_aqui
```

**Como obter uma chave da OpenAI:**
1. Acesse https://platform.openai.com/
2. Faça login ou crie uma conta
3. Vá em "API Keys"
4. Crie uma nova chave

### 4. Verifique se a porta 5000 está livre

**Linux/Mac:**
```bash
lsof -i :5000
```

Se houver algo rodando, mate o processo:
```bash
kill -9 <PID>
```

**Windows:**
```bash
netstat -ano | findstr :5000
```

### 5. Teste o backend diretamente

Com o backend rodando, abra outro terminal e execute:

```bash
curl http://localhost:5000/api/health
```

**Resposta esperada:**
```json
{
  "status": "ok",
  "message": "Java Legacy Refactor API está funcionando"
}
```

### 6. Verifique o firewall

Certifique-se de que seu firewall não está bloqueando a porta 5000.

---

## ❌ Frontend não inicia

### 1. Instale as dependências do frontend

```bash
cd frontend
npm install
```

### 2. Verifique a versão do Node.js

```bash
node --version
```

**Versão mínima:** 16.x

Se sua versão for menor, atualize o Node.js:
- https://nodejs.org/

### 3. Limpe o cache do npm

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### 4. Verifique se a porta 3000 está livre

**Linux/Mac:**
```bash
lsof -i :3000
```

**Windows:**
```bash
netstat -ano | findstr :3000
```

---

## ❌ Erro: "Module not found"

### No Backend

```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

### No Frontend

```bash
cd frontend
npm install
```

---

## ❌ Backend retorna erro 500

### Verifique os logs

Os logs estão em `backend/refactoring.log`. Abra e veja o erro:

```bash
tail -f backend/refactoring.log
```

### Erro comum: API Key inválida

Se você ver "API key da OpenAI é necessária":
1. Verifique se o arquivo `backend/.env` existe
2. Verifique se a chave está correta
3. Verifique se a chave tem créditos disponíveis

---

## ❌ Chat não responde

### 1. Abra o console do navegador

- **Chrome/Edge:** F12 ou Ctrl+Shift+I
- **Firefox:** F12
- **Safari:** Cmd+Option+I

Veja se há erros na aba "Console".

### 2. Verifique a aba "Network"

- Abra o console (F12)
- Vá na aba "Network"
- Digite uma mensagem no chat
- Veja se aparece uma requisição para `http://localhost:5000/api/`
- Clique na requisição e veja a resposta

### 3. Teste manualmente

Abra o terminal e teste:

```bash
# Teste health check
curl http://localhost:5000/api/health

# Teste análise de projeto
curl -X POST http://localhost:5000/api/project/analyze \
  -H "Content-Type: application/json" \
  -d '{"project_path": "/caminho/do/projeto"}'
```

---

## ✅ Verificação Rápida

Execute estes comandos para verificar se tudo está funcionando:

```bash
# 1. Backend está rodando?
curl http://localhost:5000/api/health

# 2. Frontend está acessível?
curl http://localhost:3000

# 3. Portas livres?
lsof -i :3000  # Deve estar em uso pelo frontend
lsof -i :5000  # Deve estar em uso pelo backend
```

---

## 🆘 Ainda com problemas?

### Reinicie tudo do zero

```bash
# Pare tudo
./stop.sh

# OU mate os processos manualmente
pkill -f "python app.py"
pkill -f "react-scripts"

# Limpe e reinstale
cd backend
rm -rf venv __pycache__ */__pycache__
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

cd ../frontend
rm -rf node_modules package-lock.json
npm install

# Inicie novamente
cd ..
./start.sh
```

### Modo Manual

Se o script `start.sh` não funciona, inicie manualmente:

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

---

## 📧 Informações para Suporte

Se ainda tiver problemas, reúna estas informações:

1. Sistema Operacional:
```bash
uname -a  # Linux/Mac
ver       # Windows
```

2. Versão do Python:
```bash
python3 --version
```

3. Versão do Node.js:
```bash
node --version
npm --version
```

4. Logs do backend:
```bash
tail -n 50 backend/refactoring.log
```

5. Erros no console do navegador (F12 > Console)

6. Comando que você executou e o erro completo

