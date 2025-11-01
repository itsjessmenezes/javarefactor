#!/bin/bash

# Script para iniciar Backend e Frontend simultaneamente
# Requer que o setup.sh já tenha sido executado

set -e

echo "╔════════════════════════════════════════════════════╗"
echo "║   Java Legacy Refactor - Inicializando...         ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

# Verifica se está no diretório correto
if [ ! -f "start.sh" ]; then
    print_error "Execute este script do diretório raiz do projeto"
    exit 1
fi

# Verifica se o setup foi feito
if [ ! -d "backend/venv" ]; then
    print_error "Ambiente virtual não encontrado. Execute './setup.sh' primeiro"
    exit 1
fi

if [ ! -d "frontend/node_modules" ]; then
    print_error "node_modules não encontrado. Execute './setup.sh' primeiro"
    exit 1
fi

# Verifica se a API key está configurada
if [ ! -f "backend/.env" ]; then
    print_error "Arquivo .env não encontrado. Execute './setup.sh' primeiro"
    exit 1
fi

# Função para cleanup ao sair
cleanup() {
    echo ""
    print_status "Encerrando serviços..."
    kill $BACKEND_PID 2>/dev/null || true
    kill $FRONTEND_PID 2>/dev/null || true
    print_success "Aplicação encerrada"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Inicia Backend
print_status "Iniciando backend na porta 5001..."
cd backend
source venv/bin/activate
python app.py > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Aguarda o backend iniciar
sleep 3

# Verifica se o backend está rodando
if ! kill -0 $BACKEND_PID 2>/dev/null; then
    print_error "Falha ao iniciar backend. Verifique backend.log"
    exit 1
fi

print_success "Backend iniciado (PID: $BACKEND_PID)"

# Inicia Frontend
print_status "Iniciando frontend na porta 3000..."
cd frontend
BROWSER=none npm start > ../frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

# Aguarda o frontend iniciar
sleep 5

# Verifica se o frontend está rodando
if ! kill -0 $FRONTEND_PID 2>/dev/null; then
    print_error "Falha ao iniciar frontend. Verifique frontend.log"
    kill $BACKEND_PID 2>/dev/null || true
    exit 1
fi

print_success "Frontend iniciado (PID: $FRONTEND_PID)"

echo ""
echo "╔════════════════════════════════════════════════════╗"
echo "║         Aplicação Iniciada com Sucesso!           ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""
print_success "Backend rodando em: ${BLUE}http://localhost:5001${NC}"
print_success "Frontend rodando em: ${BLUE}http://localhost:3000${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
print_status "Logs disponíveis em:"
echo "   • backend.log  - Log do servidor Flask"
echo "   • frontend.log - Log do React"
echo ""
print_status "Para encerrar: Pressione ${GREEN}Ctrl+C${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Aguarda indefinidamente
wait
