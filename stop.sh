#!/bin/bash

# Script para parar o Java Legacy Refactor

echo "🛑 Parando Java Legacy Refactor..."

if [ -f ".backend_pid" ]; then
    BACKEND_PID=$(cat .backend_pid)
    kill $BACKEND_PID 2>/dev/null && echo "✅ Backend parado (PID: $BACKEND_PID)" || echo "⚠️  Backend já estava parado"
    rm -f .backend_pid
fi

if [ -f ".frontend_pid" ]; then
    FRONTEND_PID=$(cat .frontend_pid)
    kill $FRONTEND_PID 2>/dev/null && echo "✅ Frontend parado (PID: $FRONTEND_PID)" || echo "⚠️  Frontend já estava parado"
    rm -f .frontend_pid
fi

echo "✅ Todos os serviços foram parados"

