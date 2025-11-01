# 🔧 Corrigir Problema da Porta 5000

## ❌ Problema

```
Port 5000 is in use by another program
```

No macOS, a porta 5000 é usada pelo **AirPlay Receiver** por padrão.

## ✅ Solução 1: Desabilitar AirPlay (Recomendado)

1. Abra **System Settings** (Configurações do Sistema)
2. Vá em **General** > **AirDrop & Handoff**
3. **Desative** "AirPlay Receiver"

Depois execute:
```bash
cd backend
python app.py
```

## ✅ Solução 2: Usar Porta 5001

**Já está configurado!** O projeto agora usa a porta **5001** por padrão.

Apenas execute:
```bash
cd backend
python app.py
```

Você verá:
```
🚀 Backend iniciando na porta 5001
📡 API disponível em: http://localhost:5001/api
 * Running on http://localhost:5001
```

## 🧪 Teste

Abra outro terminal e execute:
```bash
curl http://localhost:5001/api/health
```

Deve retornar:
```json
{"status":"ok","message":"Java Legacy Refactor API está funcionando"}
```

## 🚀 Inicie o Frontend

```bash
cd frontend
npm start
```

O frontend já está configurado para usar a porta 5001 automaticamente!

## 💡 Para Mudar de Porta Manualmente

Se quiser usar outra porta (ex: 8000), edite `backend/.env`:

```env
PORT=8000
```

E no frontend, crie `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:8000/api
```

