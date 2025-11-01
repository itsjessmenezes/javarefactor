# Teste Rápido do Backend

Execute estes comandos para verificar se o backend está funcionando:

## 1. Inicie o backend

```bash
cd backend
source venv/bin/activate  # Linux/Mac
# ou venv\Scripts\activate no Windows
python app.py
```

## 2. Em outro terminal, teste os endpoints

### Health Check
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

### Versões Suportadas
```bash
curl http://localhost:5000/api/versions
```

**Resposta esperada:**
```json
{
  "success": true,
  "versions": [6, 7, 8, 11, 17, 21]
}
```

### Validar Versões
```bash
curl -X POST http://localhost:5000/api/refactor/validate \
  -H "Content-Type: application/json" \
  -d '{
    "from_version": 8,
    "to_version": 11
  }'
```

**Resposta esperada:**
```json
{
  "success": true,
  "from_version": 8,
  "to_version": 11,
  "features": ["http-client", "local-variable-syntax-lambda", "string-methods"],
  "message": "Versões validadas: Java 8 -> Java 11"
}
```

## ✅ Se todos os testes passarem

O backend está funcionando! Agora você pode iniciar o frontend:

```bash
cd ../frontend
npm start
```

Acesse: http://localhost:3000

## ❌ Se algum teste falhar

Veja o [TROUBLESHOOTING.md](TROUBLESHOOTING.md) para soluções.

