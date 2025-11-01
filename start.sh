#!/bin/bash

# Script para iniciar o Java Legacy Refactor (Backend + Frontend)

echo "🚀 Iniciando Java Legacy Refactor..."

# Verifica se estamos na pasta raiz
if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ Erro: Execute este script na pasta raiz do projeto"
    exit 1
fi

# Função para iniciar o backend
start_backend() {
    echo "📦 Iniciando backend..."
    cd backend
    
    # Verifica se o venv existe
    if [ ! -d "venv" ]; then
        echo "⚠️  Ambiente virtual não encontrado. Criando..."
        python3 -m venv venv
    fi
    
    # Ativa o venv e inicia o servidor
    source venv/bin/activate
    pip install -q -r requirements.txt 2>/dev/null || pip install -r requirements.txt
    
    echo "✅ Backend iniciando em http://localhost:5000"
    python app.py &
    BACKEND_PID=$!
    cd ..
    
    echo $BACKEND_PID > .backend_pid
}

# Função para iniciar o frontend
start_frontend() {
    echo "📦 Iniciando frontend..."
    cd frontend
    
    # Verifica se node_modules existe
    if [ ! -d "node_modules" ]; then
        echo "⚠️  Dependências não instaladas. Instalando..."
        npm install
    fi
    
    echo "✅ Frontend iniciando em http://localhost:3000"
    npm start &
    FRONTEND_PID=$!
    cd ..
    
    echo $FRONTEND_PID > .frontend_pid
}

# Inicia ambos
start_backend
sleep 3
start_frontend

echo ""
echo "✅ Aplicação iniciada!"
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend: http://localhost:5001"
echo ""
echo "Para parar, pressione Ctrl+C ou execute: ./stop.sh"

# Aguarda sinais de parada
trap 'echo "Parando serviços..."; kill $(cat .backend_pid 2>/dev/null) $(cat .frontend_pid 2>/dev/null) 2>/dev/null; rm -f .backend_pid .frontend_pid; exit' INT TERM

wait

