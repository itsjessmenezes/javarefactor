# Início Rápido - Java Legacy Refactor

## 🚀 Iniciando a Aplicação

### Opção 1: Script Automático (Recomendado)

```bash
./start.sh
```

Este script irá:
- Iniciar o backend em `http://localhost:5000`
- Iniciar o frontend em `http://localhost:3000`
- Abrir automaticamente no navegador

### Opção 2: Manual

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # Linux/Mac
# ou venv\Scripts\activate no Windows
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install  # Primeira vez
npm start
```

## 💬 Usando o Chat

Após abrir `http://localhost:3000`, você verá uma interface com três painéis:
- **Esquerda**: Código original
- **Centro**: Código refatorado
- **Direita**: Chat com a IA

### Fluxo da Conversa

1. **A IA pergunta o caminho do projeto**
   ```
   Você: /caminho/do/seu/projeto-java
   ```

2. **A IA analisa e pede as versões**
   ```
   Você: de 8 para 11
   ```
   ou
   ```
   Você: 8 para 17
   ```

3. **A IA confirma e pede confirmação**
   ```
   Você: sim
   ```

4. **A refatoração inicia automaticamente**
   - Acompanhe o progresso no chat
   - Veja o código sendo refatorado nos painéis

## 📝 Exemplo Completo

```
IA: Olá, será um prazer ajudar você! Me informe o caminho do projeto que precisa ser refatorado

Você: /Users/seu-usuario/projetos/meu-projeto-java

IA: Analisando projeto...
IA: ✓ Encontrados 45 arquivos Java
IA: Agora me informe as versões de Java para a refatoração.
    
    Formato: "de X para Y"
    Versões disponíveis: 6, 7, 8, 11, 17, 21
    
    Exemplo: "de 8 para 11"

Você: de 8 para 17

IA: Validando versões...
IA: ✓ Versões validadas: Java 8 → Java 17
IA: Features que serão aplicadas: sealed-classes, pattern-matching, records, text-blocks
IA: Deseja iniciar a refatoração? (sim/não)

Você: sim

IA: Iniciando Java Legacy Refactor...
IA: Processando: src/main/java/com/exemplo/Main.java (20%)
IA: Processando: src/main/java/com/exemplo/Service.java (40%)
...
IA: ✅ Refatoração concluída! 45 arquivos processados com sucesso.
```

## ⚙️ Configurações Opcionais

### API Key Personalizada

Se você não configurou a API key no arquivo `.env` do backend, a IA não funcionará. Configure em `backend/.env`:

```env
OPENAI_API_KEY=sk-sua-chave-aqui
```

### Caminho de Saída Personalizado

Por padrão, os arquivos refatorados são salvos em uma pasta `<projeto>_refactored` ao lado do projeto original.

## 🛑 Parando a Aplicação

```bash
./stop.sh
```

ou pressione `Ctrl+C` nos terminais.

## 🐛 Problemas Comuns

### Backend não inicia
- Verifique se o Python 3.8+ está instalado
- Verifique se as dependências foram instaladas: `pip install -r backend/requirements.txt`
- Verifique se a porta 5000 está livre

### Frontend não inicia
- Verifique se o Node.js 16+ está instalado
- Execute `npm install` dentro de `frontend/`
- Verifique se a porta 3000 está livre

### IA não responde
- Verifique se o backend está rodando
- Verifique se a API key está configurada no `backend/.env`
- Verifique os logs no terminal do backend

## 📚 Mais Informações

Consulte o [README.md](README.md) principal para documentação completa.

