#!/bin/bash

# Script de Setup Rápido - Java Legacy Refactor
# Este script configura o backend e frontend automaticamente

set -e  # Para em caso de erro

echo "╔════════════════════════════════════════════════════╗"
echo "║   Java Legacy Refactor - Setup Automático         ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para printar com cores
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[!]${NC} $1"
}

# Verifica se está no diretório correto
if [ ! -f "setup.sh" ]; then
    print_error "Execute este script do diretório raiz do projeto"
    exit 1
fi

# 1. Verificar Python
print_status "Verificando Python..."
if ! command -v python3 &> /dev/null; then
    print_error "Python 3 não encontrado. Por favor, instale Python 3.8+"
    exit 1
fi

PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
print_success "Python $PYTHON_VERSION encontrado"

# 2. Verificar Node.js
print_status "Verificando Node.js..."
if ! command -v node &> /dev/null; then
    print_error "Node.js não encontrado. Por favor, instale Node.js 14+"
    exit 1
fi

NODE_VERSION=$(node --version)
print_success "Node.js $NODE_VERSION encontrado"

# 3. Verificar npm
print_status "Verificando npm..."
if ! command -v npm &> /dev/null; then
    print_error "npm não encontrado. Por favor, instale npm"
    exit 1
fi

NPM_VERSION=$(npm --version)
print_success "npm $NPM_VERSION encontrado"

echo ""
echo "════════════════════════════════════════════════════"
echo " Configurando Backend"
echo "════════════════════════════════════════════════════"
echo ""

# 4. Configurar Backend
cd backend

print_status "Criando ambiente virtual Python..."
if [ ! -d "venv" ]; then
    python3 -m venv venv
    print_success "Ambiente virtual criado"
else
    print_warning "Ambiente virtual já existe"
fi

print_status "Ativando ambiente virtual..."
source venv/bin/activate

print_status "Instalando dependências do backend..."
pip install -r requirements.txt --quiet
print_success "Dependências do backend instaladas"

# 5. Configurar .env
print_status "Configurando variáveis de ambiente..."
if [ ! -f ".env" ]; then
    if [ -f "env.example" ]; then
        cp env.example .env
        print_warning "Arquivo .env criado. IMPORTANTE: Configure sua OPENAI_API_KEY!"
        echo ""
        echo "   Edite o arquivo backend/.env e adicione sua API key:"
        echo "   OPENAI_API_KEY=sk-..."
        echo ""
    else
        print_error "Arquivo env.example não encontrado"
        exit 1
    fi
else
    print_success "Arquivo .env já existe"
fi

cd ..

echo ""
echo "════════════════════════════════════════════════════"
echo " Configurando Frontend"
echo "════════════════════════════════════════════════════"
echo ""

# 6. Configurar Frontend
cd frontend

print_status "Instalando dependências do frontend..."
npm install --silent
print_success "Dependências do frontend instaladas"

# 7. Configurar .env do frontend (se necessário)
if [ ! -f ".env" ]; then
    echo "REACT_APP_API_URL=http://localhost:5001/api" > .env
    print_success "Arquivo .env do frontend criado"
fi

cd ..

echo ""
echo "╔════════════════════════════════════════════════════╗"
echo "║            Setup Concluído com Sucesso!            ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""
print_success "Tudo pronto para usar!"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Próximos Passos:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
print_warning "1. Configure sua API key da OpenAI no arquivo backend/.env"
echo "   ${BLUE}nano backend/.env${NC}"
echo ""
print_status "2. Para iniciar o backend (Terminal 1):"
echo "   ${BLUE}cd backend${NC}"
echo "   ${BLUE}source venv/bin/activate${NC}"
echo "   ${BLUE}python app.py${NC}"
echo ""
print_status "3. Para iniciar o frontend (Terminal 2):"
echo "   ${BLUE}cd frontend${NC}"
echo "   ${BLUE}npm start${NC}"
echo ""
print_status "4. Acesse no navegador:"
echo "   ${BLUE}http://localhost:3000${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
print_status "Documentação:"
echo "   • Guia Rápido: ${BLUE}QUICK_START.md${NC}"
echo "   • Funcionalidades: ${BLUE}FEATURES.md${NC}"
echo "   • Changelog: ${BLUE}CHANGELOG.md${NC}"
echo ""
print_success "Boa refatoração! 🚀"
echo ""

