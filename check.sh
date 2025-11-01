#!/bin/bash

# Script de verificação do Java Legacy Refactor

echo "🔍 Verificando Java Legacy Refactor..."
echo ""

# Cores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verifica Python
echo "1. Verificando Python..."
if command -v python3 &> /dev/null; then
    PYTHON_VERSION=$(python3 --version)
    echo -e "${GREEN}✓ Python instalado: $PYTHON_VERSION${NC}"
else
    echo -e "${RED}✗ Python 3 não encontrado${NC}"
    echo "  Instale: https://www.python.org/downloads/"
fi
echo ""

# Verifica Node.js
echo "2. Verificando Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js instalado: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js não encontrado${NC}"
    echo "  Instale: https://nodejs.org/"
fi
echo ""

# Verifica estrutura do projeto
echo "3. Verificando estrutura do projeto..."
if [ -d "backend" ] && [ -d "frontend" ]; then
    echo -e "${GREEN}✓ Pastas backend/ e frontend/ encontradas${NC}"
else
    echo -e "${RED}✗ Estrutura do projeto incorreta${NC}"
    echo "  Execute este script na pasta raiz do projeto"
    exit 1
fi
echo ""

# Verifica venv do backend
echo "4. Verificando ambiente virtual do backend..."
if [ -d "backend/venv" ]; then
    echo -e "${GREEN}✓ Ambiente virtual encontrado${NC}"
else
    echo -e "${YELLOW}⚠ Ambiente virtual não encontrado${NC}"
    echo "  Criando ambiente virtual..."
    cd backend
    python3 -m venv venv
    echo -e "${GREEN}✓ Ambiente virtual criado${NC}"
    cd ..
fi
echo ""

# Verifica dependências do backend
echo "5. Verificando dependências do backend..."
if [ -f "backend/requirements.txt" ]; then
    echo -e "${GREEN}✓ requirements.txt encontrado${NC}"
    cd backend
    source venv/bin/activate 2>/dev/null || . venv/bin/activate
    echo "  Instalando/verificando dependências..."
    pip install -q -r requirements.txt
    echo -e "${GREEN}✓ Dependências instaladas${NC}"
    deactivate 2>/dev/null
    cd ..
else
    echo -e "${RED}✗ requirements.txt não encontrado${NC}"
fi
echo ""

# Verifica .env
echo "6. Verificando configuração (.env)..."
if [ -f "backend/.env" ]; then
    echo -e "${GREEN}✓ Arquivo .env encontrado${NC}"
    if grep -q "OPENAI_API_KEY=.*[a-zA-Z0-9]" backend/.env; then
        echo -e "${GREEN}✓ API Key configurada${NC}"
    else
        echo -e "${YELLOW}⚠ API Key não configurada ou vazia${NC}"
        echo "  Edite backend/.env e adicione sua OPENAI_API_KEY"
    fi
else
    echo -e "${YELLOW}⚠ Arquivo .env não encontrado${NC}"
    echo "  Copie backend/env.example para backend/.env"
    echo "  E adicione sua OPENAI_API_KEY"
fi
echo ""

# Verifica node_modules
echo "7. Verificando dependências do frontend..."
if [ -d "frontend/node_modules" ]; then
    echo -e "${GREEN}✓ node_modules encontrado${NC}"
else
    echo -e "${YELLOW}⚠ node_modules não encontrado${NC}"
    echo "  Instalando dependências..."
    cd frontend
    npm install
    echo -e "${GREEN}✓ Dependências instaladas${NC}"
    cd ..
fi
echo ""

# Verifica portas
echo "8. Verificando portas..."

# Porta 5000 (backend)
if lsof -Pi :5000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${YELLOW}⚠ Porta 5000 em uso (isso é bom se o backend está rodando)${NC}"
else
    echo -e "${GREEN}✓ Porta 5000 livre${NC}"
fi

# Porta 3000 (frontend)
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${YELLOW}⚠ Porta 3000 em uso (isso é bom se o frontend está rodando)${NC}"
else
    echo -e "${GREEN}✓ Porta 3000 livre${NC}"
fi
echo ""

# Testa backend (se estiver rodando)
echo "9. Testando backend..."
if curl -s http://localhost:5000/api/health > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Backend respondendo em http://localhost:5000${NC}"
    HEALTH=$(curl -s http://localhost:5000/api/health)
    echo "  Resposta: $HEALTH"
else
    echo -e "${YELLOW}⚠ Backend não está respondendo${NC}"
    echo "  Inicie o backend com: cd backend && python app.py"
fi
echo ""

# Resumo
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 RESUMO"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

if [ -f "backend/.env" ] && grep -q "OPENAI_API_KEY=.*[a-zA-Z0-9]" backend/.env; then
    echo -e "${GREEN}✅ Sistema pronto para uso!${NC}"
    echo ""
    echo "Para iniciar:"
    echo "  ./start.sh"
    echo ""
    echo "OU manualmente:"
    echo "  Terminal 1: cd backend && python app.py"
    echo "  Terminal 2: cd frontend && npm start"
else
    echo -e "${YELLOW}⚠️  Configuração incompleta${NC}"
    echo ""
    echo "Próximos passos:"
    echo "  1. Crie o arquivo backend/.env"
    echo "  2. Adicione sua OPENAI_API_KEY"
    echo "  3. Execute: ./start.sh"
fi
echo ""

